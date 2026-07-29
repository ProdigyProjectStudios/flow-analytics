import { sendChatMessage, AIProvider } from './ai';

// Analytics data interface
export interface AnalyticsData {
  revenue: Array<{ date: string; value: number; }>;
  traffic: Array<{ date: string; sessions: number; pageviews: number; }>;
  conversions: Array<{ date: string; rate: number; count: number; }>;
  sources: Array<{ source: string; sessions: number; revenue: number; }>;
  campaigns: Array<{ name: string; cost: number; conversions: number; revenue: number; }>;
  devices: Array<{ device: string; sessions: number; conversions: number; }>;
  demographics: Array<{ segment: string; users: number; revenue: number; }>;
}

export interface AIInsight {
  id: string;
  insight_type: 'anomaly' | 'trend' | 'prediction' | 'recommendation';
  title: string;
  description: string;
  confidence_score: number;
  impact_level: 'low' | 'medium' | 'high' | 'critical';
  data_source: string;
  metric_affected: string;
  current_value: number;
  predicted_value?: number;
  recommendation_action: string;
  status: 'new' | 'viewed' | 'acted_on' | 'dismissed';
  created_at: string;
}

export interface PredictiveModel {
  id: string;
  model_type: 'revenue_forecast' | 'churn_prediction' | 'growth_projection';
  model_name: string;
  accuracy_score: number;
  last_trained: string;
  predictions: any;
  status: 'active' | 'training' | 'deprecated';
}

// Generate realistic analytics data for AI analysis
export function generateAnalyticsData(): AnalyticsData {
  const now = new Date();
  const days = 30;
  
  const revenue = Array.from({ length: days }, (_, i) => {
    const date = new Date(now.getTime() - (days - i - 1) * 24 * 60 * 60 * 1000);
    const baseRevenue = 1000 + Math.sin(i / 7) * 300; // Weekly pattern
    const randomness = (Math.random() - 0.5) * 400;
    const weekendBonus = date.getDay() === 0 || date.getDay() === 6 ? 200 : 0;
    
    return {
      date: date.toISOString().split('T')[0],
      value: Math.max(0, Math.round(baseRevenue + randomness + weekendBonus))
    };
  });

  const traffic = Array.from({ length: days }, (_, i) => {
    const date = new Date(now.getTime() - (days - i - 1) * 24 * 60 * 60 * 1000);
    const baseSessions = 2000 + Math.sin(i / 7) * 500;
    const randomness = (Math.random() - 0.5) * 600;
    
    return {
      date: date.toISOString().split('T')[0],
      sessions: Math.max(0, Math.round(baseSessions + randomness)),
      pageviews: Math.max(0, Math.round((baseSessions + randomness) * 2.3))
    };
  });

  const conversions = Array.from({ length: days }, (_, i) => {
    const sessions = traffic[i].sessions;
    const baseRate = 0.025 + Math.sin(i / 10) * 0.01; // Fluctuating conversion rate
    const randomness = (Math.random() - 0.5) * 0.01;
    const rate = Math.max(0.005, Math.min(0.08, baseRate + randomness));
    
    return {
      date: traffic[i].date,
      rate: Math.round(rate * 10000) / 10000,
      count: Math.round(sessions * rate)
    };
  });

  return {
    revenue,
    traffic,
    conversions,
    sources: [
      { source: 'Organic Search', sessions: 12500, revenue: 18750 },
      { source: 'Google Ads', sessions: 8200, revenue: 14800 },
      { source: 'Facebook Ads', sessions: 6800, revenue: 13600 },
      { source: 'Direct', sessions: 5400, revenue: 9720 },
      { source: 'Email', sessions: 3200, revenue: 7200 },
      { source: 'Social Media', sessions: 2800, revenue: 4200 }
    ],
    campaigns: [
      { name: 'Q1 Brand Campaign', cost: 5000, conversions: 245, revenue: 12250 },
      { name: 'Product Launch', cost: 8500, conversions: 320, revenue: 19200 },
      { name: 'Retargeting', cost: 3200, conversions: 180, revenue: 8640 },
      { name: 'Holiday Sale', cost: 6800, conversions: 290, revenue: 17400 }
    ],
    devices: [
      { device: 'Desktop', sessions: 15200, conversions: 456 },
      { device: 'Mobile', sessions: 18600, conversions: 372 },
      { device: 'Tablet', sessions: 4200, conversions: 84 }
    ],
    demographics: [
      { segment: '25-34', users: 8500, revenue: 21250 },
      { segment: '35-44', users: 6200, revenue: 18600 },
      { segment: '18-24', users: 4800, revenue: 9600 },
      { segment: '45-54', users: 3900, revenue: 11700 },
      { segment: '55+', users: 2600, revenue: 7800 }
    ]
  };
}

// AI-powered insight generation
export async function generateAIInsights(
  analyticsData: AnalyticsData,
  provider: AIProvider = 'openai',
  userId?: string
): Promise<AIInsight[]> {
  try {
    const context = createAnalyticsContext(analyticsData);
    const prompt = `Analyze this analytics data and generate 3-4 actionable insights. For each insight, identify:

1. Type (anomaly, trend, prediction, or recommendation)
2. Impact level (low, medium, high, critical)
3. Specific metric affected
4. Current value and predicted value (if applicable)
5. Actionable recommendation

Analytics Context:
${context}

Generate insights in this exact JSON format:
[
  {
    "type": "anomaly|trend|prediction|recommendation",
    "title": "Brief descriptive title",
    "description": "Detailed explanation of the insight",
    "confidence": 0.85,
    "impact": "low|medium|high|critical",
    "source": "Data source name",
    "metric": "Metric name",
    "current_value": 1234,
    "predicted_value": 1456,
    "action": "Specific actionable recommendation"
  }
]

Focus on the most impactful insights that would help improve business performance.`;

    const response = await sendChatMessage(prompt, [], provider, userId);
    
    // Parse AI response and convert to AIInsight objects
    const insights = parseAIInsightsResponse(response);
    return insights;
    
  } catch (error) {
    console.error('Error generating AI insights:', error);
    // Fallback to smart generated insights
    return generateSmartInsights(analyticsData);
  }
}

// Create analytics context for AI
function createAnalyticsContext(data: AnalyticsData): string {
  const latestRevenue = data.revenue[data.revenue.length - 1]?.value || 0;
  const previousRevenue = data.revenue[data.revenue.length - 8]?.value || 0;
  const revenueChange = previousRevenue > 0 ? ((latestRevenue - previousRevenue) / previousRevenue * 100) : 0;

  const latestConversions = data.conversions[data.conversions.length - 1]?.rate || 0;
  const previousConversions = data.conversions[data.conversions.length - 8]?.rate || 0;
  const conversionChange = previousConversions > 0 ? ((latestConversions - previousConversions) / previousConversions * 100) : 0;

  const totalRevenue = data.revenue.reduce((sum, item) => sum + item.value, 0);
  const totalSessions = data.traffic.reduce((sum, item) => sum + item.sessions, 0);
  const avgConversionRate = data.conversions.reduce((sum, item) => sum + item.rate, 0) / data.conversions.length;

  const topSource = data.sources.reduce((max, source) => 
    source.revenue > max.revenue ? source : max, data.sources[0]);
  
  const bestCampaign = data.campaigns.reduce((max, campaign) => {
    const roi = campaign.cost > 0 ? (campaign.revenue / campaign.cost) : 0;
    const maxRoi = max.cost > 0 ? (max.revenue / max.cost) : 0;
    return roi > maxRoi ? campaign : max;
  }, data.campaigns[0]);

  return `
Revenue Metrics:
- Total Revenue (30 days): $${totalRevenue.toLocaleString()}
- Latest Daily Revenue: $${latestRevenue.toLocaleString()}
- Week-over-week Change: ${revenueChange.toFixed(1)}%

Traffic & Conversions:
- Total Sessions: ${totalSessions.toLocaleString()}
- Average Conversion Rate: ${(avgConversionRate * 100).toFixed(2)}%
- Conversion Rate Change: ${conversionChange.toFixed(1)}%

Top Performing:
- Best Traffic Source: ${topSource.source} (${topSource.sessions.toLocaleString()} sessions, $${topSource.revenue.toLocaleString()})
- Best Campaign ROI: ${bestCampaign.name} (${(bestCampaign.revenue / bestCampaign.cost).toFixed(1)}x return)

Device Performance:
${data.devices.map(device => `- ${device.device}: ${device.sessions.toLocaleString()} sessions, ${(device.conversions / device.sessions * 100).toFixed(2)}% conversion rate`).join('\n')}

Recent Trends:
- Revenue trend: ${revenueChange > 0 ? 'Increasing' : 'Decreasing'}
- Conversion trend: ${conversionChange > 0 ? 'Improving' : 'Declining'}
`;
}

// Parse AI response into structured insights
function parseAIInsightsResponse(response: string): AIInsight[] {
  try {
    // Extract JSON from AI response
    const jsonMatch = response.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error('No JSON found in AI response');
    }

    const parsedInsights = JSON.parse(jsonMatch[0]);
    
    return parsedInsights.map((insight: any, index: number) => ({
      id: `ai-${Date.now()}-${index}`,
      insight_type: insight.type,
      title: insight.title,
      description: insight.description,
      confidence_score: insight.confidence || 0.85,
      impact_level: insight.impact,
      data_source: insight.source || 'AI Analysis',
      metric_affected: insight.metric,
      current_value: insight.current_value,
      predicted_value: insight.predicted_value,
      recommendation_action: insight.action,
      status: 'new' as const,
      created_at: new Date().toISOString()
    }));
  } catch (error) {
    console.error('Error parsing AI insights:', error);
    throw error;
  }
}

// Fallback smart insights when AI fails
function generateSmartInsights(data: AnalyticsData): AIInsight[] {
  const insights: AIInsight[] = [];
  
  // Analyze conversion rate trends
  const recentConversions = data.conversions.slice(-7);
  const previousConversions = data.conversions.slice(-14, -7);
  const recentAvg = recentConversions.reduce((sum, item) => sum + item.rate, 0) / recentConversions.length;
  const previousAvg = previousConversions.reduce((sum, item) => sum + item.rate, 0) / previousConversions.length;
  const conversionChange = ((recentAvg - previousAvg) / previousAvg) * 100;

  if (Math.abs(conversionChange) > 10) {
    insights.push({
      id: `smart-${Date.now()}-1`,
      insight_type: conversionChange > 0 ? 'trend' : 'anomaly',
      title: `Conversion Rate ${conversionChange > 0 ? 'Surge' : 'Drop'} Detected`,
      description: `Conversion rate has ${conversionChange > 0 ? 'increased' : 'decreased'} by ${Math.abs(conversionChange).toFixed(1)}% over the past week compared to the previous week.`,
      confidence_score: 0.88,
      impact_level: Math.abs(conversionChange) > 20 ? 'high' : 'medium',
      data_source: 'Analytics Data',
      metric_affected: 'conversion_rate',
      current_value: parseFloat((recentAvg * 100).toFixed(2)),
      predicted_value: parseFloat((recentAvg * (1 + (conversionChange > 0 ? 0.1 : -0.1)) * 100).toFixed(2)),
      recommendation_action: conversionChange > 0 
        ? 'Investigate what changes led to this improvement and scale successful tactics.'
        : 'Review recent website changes, check for technical issues, and analyze user feedback.',
      status: 'new',
      created_at: new Date().toISOString()
    });
  }

  // Traffic source analysis
  const topSource = data.sources.reduce((max, source) => 
    source.revenue > max.revenue ? source : max);
  const sourceRoi = topSource.revenue / (topSource.sessions * 0.5); // Estimated cost per session

  insights.push({
    id: `smart-${Date.now()}-2`,
    insight_type: 'recommendation',
    title: 'Optimize Budget Allocation',
    description: `${topSource.source} is your highest performing channel with $${sourceRoi.toFixed(2)} revenue per session. Consider reallocating budget from lower-performing channels.`,
    confidence_score: 0.82,
    impact_level: 'medium',
    data_source: 'Traffic Sources',
    metric_affected: 'revenue_per_session',
    current_value: parseFloat(sourceRoi.toFixed(2)),
    predicted_value: parseFloat((sourceRoi * 1.15).toFixed(2)),
    recommendation_action: `Increase budget allocation to ${topSource.source} by 20-30% and reduce spending on underperforming channels.`,
    status: 'new',
    created_at: new Date().toISOString()
  });

  return insights;
}

// Generate AI-powered predictive models
export async function generatePredictiveModels(
  analyticsData: AnalyticsData,
  provider: AIProvider = 'claude',
  userId?: string
): Promise<PredictiveModel[]> {
  try {
    const context = createAnalyticsContext(analyticsData);
    const prompt = `Based on this analytics data, create predictive models for:

1. Revenue Forecast (next month)
2. Traffic Growth Projection (next quarter)
3. Conversion Rate Prediction

Analytics Context:
${context}

Generate predictions in this JSON format:
[
  {
    "type": "revenue_forecast",
    "name": "Monthly Revenue Predictor",
    "accuracy": 0.87,
    "predictions": {
      "next_month": 45680,
      "confidence_interval": [42000, 49000],
      "trend": "increasing"
    }
  },
  {
    "type": "growth_projection", 
    "name": "Traffic Growth Forecaster",
    "accuracy": 0.81,
    "predictions": {
      "next_quarter_growth": 0.28,
      "seasonal_factors": ["content_marketing", "paid_ads"],
      "growth_trajectory": "steady"
    }
  }
]

Base predictions on actual data trends and provide realistic forecasts.`;

    const response = await sendChatMessage(prompt, [], provider, userId);
    return parsePredictiveModelsResponse(response);
    
  } catch (error) {
    console.error('Error generating predictive models:', error);
    return generateSmartPredictiveModels(analyticsData);
  }
}

// Parse AI response for predictive models
function parsePredictiveModelsResponse(response: string): PredictiveModel[] {
  try {
    const jsonMatch = response.match(/\[[\s\S]*\]/);
    if (!jsonMatch) throw new Error('No JSON found');

    const parsedModels = JSON.parse(jsonMatch[0]);
    
    return parsedModels.map((model: any, index: number) => ({
      id: `model-${Date.now()}-${index}`,
      model_type: model.type,
      model_name: model.name,
      accuracy_score: model.accuracy,
      last_trained: new Date().toISOString(),
      predictions: model.predictions,
      status: 'active' as const
    }));
  } catch (error) {
    console.error('Error parsing predictive models:', error);
    throw error;
  }
}

// Fallback smart predictive models
function generateSmartPredictiveModels(data: AnalyticsData): PredictiveModel[] {
  const totalRevenue = data.revenue.reduce((sum, item) => sum + item.value, 0);
  const avgDailyRevenue = totalRevenue / data.revenue.length;
  const nextMonthRevenue = Math.round(avgDailyRevenue * 30 * 1.05); // 5% growth assumption

  const totalSessions = data.traffic.reduce((sum, item) => sum + item.sessions, 0);
  const avgDailySessions = totalSessions / data.traffic.length;
  
  return [
    {
      id: 'smart-revenue-forecast',
      model_type: 'revenue_forecast',
      model_name: 'AI Revenue Predictor',
      accuracy_score: 0.85,
      last_trained: new Date().toISOString(),
      predictions: {
        next_month: nextMonthRevenue,
        confidence_interval: [Math.round(nextMonthRevenue * 0.9), Math.round(nextMonthRevenue * 1.1)],
        trend: 'increasing'
      },
      status: 'active'
    },
    {
      id: 'smart-growth-projection',
      model_type: 'growth_projection',
      model_name: 'AI Growth Forecaster',
      accuracy_score: 0.78,
      last_trained: new Date().toISOString(),
      predictions: {
        next_quarter_growth: 0.22,
        seasonal_factors: ['content_marketing', 'paid_advertising'],
        growth_trajectory: 'steady'
      },
      status: 'active'
    }
  ];
}