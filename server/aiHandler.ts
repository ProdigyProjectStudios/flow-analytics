import Anthropic from '@anthropic-ai/sdk';
import type { IncomingMessage, ServerResponse } from 'http';

const DEFAULT_MODEL_STR = 'claude-sonnet-4-6';

const ANALYTICS_SYSTEM_PROMPT = `You are an expert AI analytics assistant for Flow Analytics, a premium SaaS analytics platform.

Your role:
- Analyze trends, patterns, and KPIs in user data
- Explain metrics in clear, business-friendly language
- Suggest actionable optimization strategies
- Help users interpret dashboards and reports
- Provide industry benchmarks and best practices

Style:
- Be concise and professional
- Lead with the insight, then back it with data
- Use bullet points for multiple recommendations
- Avoid generic advice — be specific and actionable

Current Dashboard Context:
- Total Revenue: $45,230 (+12% MoM)
- Active Clients: 127 (+8 new this month)
- Conversion Rate: 3.2% (-0.3% MoM)
- Average Deal Size: $2,150 (+5% MoM)
- Top Traffic Sources: Organic Search (45%), Direct (23%), Social (18%)
- Mobile usage up 25%, API calls up 40%
- Alerts: 2 underperforming campaigns, 1 integration needs attention`;

interface ChatRequestBody {
  message: string;
  history?: Array<{ role: 'user' | 'assistant'; content: string }>;
  maxTokens?: number;
}

const MAX_BODY_BYTES = 64 * 1024;
const MAX_TOKENS_CAP = 2048;
const MAX_MESSAGE_CHARS = 8000;

class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

async function readJson(req: IncomingMessage): Promise<any> {
  return new Promise((resolve, reject) => {
    let size = 0;
    let data = '';
    req.on('data', (chunk: Buffer) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new HttpError(413, 'Request body too large'));
        req.destroy();
        return;
      }
      data += chunk;
    });
    req.on('end', () => {
      if (!data) return resolve({});
      try {
        resolve(JSON.parse(data));
      } catch {
        reject(new HttpError(400, 'Invalid JSON body'));
      }
    });
    req.on('error', (e) => reject(e));
  });
}

function clampTokens(value: unknown, fallback: number): number {
  const n = typeof value === 'number' && Number.isFinite(value) ? value : fallback;
  return Math.max(64, Math.min(MAX_TOKENS_CAP, Math.floor(n)));
}

function sendJson(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

function getClient(): Anthropic {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error('ANTHROPIC_API_KEY is not set');
  }
  return new Anthropic({ apiKey });
}

export async function handleChat(req: IncomingMessage, res: ServerResponse) {
  try {
    const body = (await readJson(req)) as ChatRequestBody;
    if (!body.message || typeof body.message !== 'string') {
      return sendJson(res, 400, { error: 'message is required' });
    }
    const message = body.message.slice(0, MAX_MESSAGE_CHARS);

    const client = getClient();
    const history = Array.isArray(body.history) ? body.history : [];
    const messages = [
      ...history
        .slice(-10)
        .filter(
          (m) =>
            m &&
            (m.role === 'user' || m.role === 'assistant') &&
            typeof m.content === 'string'
        )
        .map((m) => ({
          role: m.role,
          content: m.content.slice(0, MAX_MESSAGE_CHARS),
        })),
      { role: 'user' as const, content: message },
    ];

    const response = await client.messages.create({
      model: DEFAULT_MODEL_STR,
      max_tokens: clampTokens(body.maxTokens, 1024),
      system: ANALYTICS_SYSTEM_PROMPT,
      messages,
    });

    const text = response.content
      .filter((b: any) => b.type === 'text')
      .map((b: any) => b.text)
      .join('\n');

    return sendJson(res, 200, { reply: text, model: DEFAULT_MODEL_STR });
  } catch (err: any) {
    if (err instanceof HttpError) {
      return sendJson(res, err.status, { error: err.message });
    }
    console.error('[/api/chat] error:', err?.message || err);
    return sendJson(res, 500, { error: 'AI request failed' });
  }
}

export async function handleInsights(req: IncomingMessage, res: ServerResponse) {
  try {
    const body = (await readJson(req)) as { context?: string };
    const client = getClient();

    const prompt = `Analyze the analytics dashboard context below and produce 3 high-quality business insights.

Return ONLY valid JSON in this exact shape (no markdown, no commentary):
{
  "insights": [
    {
      "type": "opportunity" | "alert" | "trend" | "optimization" | "prediction",
      "title": "string",
      "description": "string (1-2 sentences)",
      "impact": "high" | "medium" | "low",
      "confidence": number (0-1),
      "category": "revenue" | "conversion" | "traffic" | "engagement" | "retention",
      "recommendations": ["string", "string", "string"]
    }
  ]
}

Context:
${body.context ?? 'Use the default dashboard context.'}`;

    const response = await client.messages.create({
      model: DEFAULT_MODEL_STR,
      max_tokens: 1500,
      system: ANALYTICS_SYSTEM_PROMPT,
      messages: [{ role: 'user', content: prompt }],
    });

    const text = response.content
      .filter((b: any) => b.type === 'text')
      .map((b: any) => b.text)
      .join('\n')
      .trim();

    const cleaned = text.replace(/^```json\s*/i, '').replace(/```$/, '').trim();
    let parsed: any;
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      return sendJson(res, 200, { insights: [], raw: text });
    }

    return sendJson(res, 200, parsed);
  } catch (err: any) {
    if (err instanceof HttpError) {
      return sendJson(res, err.status, { error: err.message });
    }
    console.error('[/api/insights] error:', err?.message || err);
    return sendJson(res, 500, { error: 'AI request failed' });
  }
}

export async function handleSummary(req: IncomingMessage, res: ServerResponse) {
  try {
    const body = (await readJson(req)) as { reportData?: any };
    const client = getClient();

    const prompt = `Generate a concise executive summary of the analytics report below. Use markdown with these sections:
- **Key Highlights** (3-4 bullets)
- **Critical Insights** (2-3 bullets)
- **Recommended Actions** (numbered, 3 items)
- **Risk Factors** (2-3 bullets)

Report Data:
${JSON.stringify(body.reportData ?? {}, null, 2)}`;

    const response = await client.messages.create({
      model: DEFAULT_MODEL_STR,
      max_tokens: 800,
      system: ANALYTICS_SYSTEM_PROMPT,
      messages: [{ role: 'user', content: prompt }],
    });

    const text = response.content
      .filter((b: any) => b.type === 'text')
      .map((b: any) => b.text)
      .join('\n');

    return sendJson(res, 200, { summary: text });
  } catch (err: any) {
    if (err instanceof HttpError) {
      return sendJson(res, err.status, { error: err.message });
    }
    console.error('[/api/summary] error:', err?.message || err);
    return sendJson(res, 500, { error: 'AI request failed' });
  }
}

export async function handleStatus(_req: IncomingMessage, res: ServerResponse) {
  return sendJson(res, 200, {
    ok: true,
    provider: 'anthropic',
    model: DEFAULT_MODEL_STR,
    configured: !!process.env.ANTHROPIC_API_KEY,
  });
}
