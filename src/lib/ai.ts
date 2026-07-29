export type AIProvider = 'openai' | 'claude' | 'gemini';

export interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  provider?: AIProvider;
}

export async function sendChatMessage(
  message: string,
  chatHistory: ChatMessage[],
  _provider: AIProvider = 'claude',
  _userId?: string
): Promise<string> {
  const history = chatHistory.slice(-10).map((m) => ({
    role: m.sender === 'user' ? ('user' as const) : ('assistant' as const),
    content: m.content,
  }));

  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history }),
  });

  if (!response.ok) {
    const errBody = await response.json().catch(() => ({}));
    throw new Error(errBody.error || `AI request failed: ${response.status}`);
  }

  const data = await response.json();
  return data.reply || 'No response generated.';
}

export async function saveChatHistory(
  userId: string,
  messages: ChatMessage[]
): Promise<void> {
  console.log('Saving chat history for user:', userId, messages.length, 'messages');
}
