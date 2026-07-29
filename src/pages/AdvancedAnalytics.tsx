import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Brain, 
  TrendingUp, 
  AlertTriangle, 
  Target, 
  Lightbulb,
  ArrowUp,
  ArrowDown,
  Clock,
  DollarSign,
  Users,
  BarChart3,
  LineChart,
  PieChart,
  Settings,
  RefreshCw,
  CheckCircle,
  XCircle,
  Eye,
  Filter,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/MemoryAuthContext';

interface AIInsight {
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

interface PredictiveModel {
  id: string;
  model_type: 'revenue_forecast' | 'churn_prediction' | 'growth_projection';
  model_name: string;
  accuracy_score: number;
  last_trained: string;
  predictions: any;
  status: 'active' | 'training' | 'deprecated';
}

// Generate mock insights for demo
const generateMockInsights = (): AIInsight[] => [
  {
    id: 'insight-1',
    insight_type: 'anomaly',
    title: 'Conversion Rate Surge Detected',
    description: 'Conversion rate has increased by 23% over the past week compared to the previous week. This is significantly above the normal range.',
    confidence_score: 0.92,
    impact_level: 'high',
    data_source: 'Google Analytics',
    metric_affected: 'conversion_rate',
    current_value: 3.8,
    predicted_value: 4.2,
    recommendation_action: 'Investigate what changes led to this improvement and scale successful tactics across other campaigns.',
    status: 'new',
    created_at: new Date().toISOString()
  },
  {
    id: 'insight-2',
    insight_type: 'recommendation',
    title: 'Optimize Budget Allocation',
    description: 'Organic Search is your highest performing channel with $1.50 revenue per session. Consider reallocating budget from lower-performing channels.',
    confidence_score: 0.85,
    impact_level: 'medium',
    data_source: 'Marketing Data',
    metric_affected: 'revenue_per_session',
    current_value: 1.50,
    predicted_value: 1.73,
    recommendation_action: 'Increase budget allocation to Organic Search by 25% and reduce spending on underperforming paid channels.',
    status: 'new',
    created_at: new Date().toISOString()
  },
  {
    id: 'insight-3',
    insight_type: 'prediction',
    title: 'Revenue Growth Forecast',
    description: 'Based on current trends and seasonal patterns, revenue is projected to increase by 18% next month.',
    confidence_score: 0.78,
    impact_level: 'high',
    data_source: 'AI Model',
    metric_affected: 'monthly_revenue',
    current_value: 89432,
    predicted_value: 105530,
    recommendation_action: 'Prepare inventory and customer support capacity for increased demand. Consider scaling successful campaigns.',
    status: 'new',
    created_at: new Date().toISOString()
  }
];

// Generate mock predictive models
const generateMockModels = (): PredictiveModel[] => [
  {
    id: 'model-1',
    model_type: 'revenue_forecast',
    model_name: 'AI Revenue Predictor',
    accuracy_score: 0.87,
    last_trained: new Date().toISOString(),
    predictions: {
      next_month: 105530,
      confidence_interval: [98000, 113000],
      trend: 'increasing'
    },
    status: 'active'
  },
  {
    id: 'model-2',
    model_type: 'churn_prediction',
    model_name: 'Customer Retention AI',
    accuracy_score: 0.81,
    last_trained: new Date().toISOString(),
    predictions: {
      at_risk_customers: 23,
      churn_probability: 0.12,
      retention_rate: 0.88
    },
    status: 'active'
  },
  {
    id: 'model-3',
    model_type: 'growth_projection',
    model_name: 'AI Growth Forecaster',
    accuracy_score: 0.75,
    last_trained: new Date().toISOString(),
    predictions: {
      next_quarter_growth: 0.28,
      seasonal_factors: ['content_marketing', 'paid_advertising'],
      growth_trajectory: 'steady'
    },
    status: 'active'
  }
];

const InsightCard = ({ insight, onStatusChange }: { insight: AIInsight; onStatusChange: (id: string, status: string) => void }) => {
  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'anomaly': return AlertTriangle;
      case 'trend': return TrendingUp;
      case 'prediction': return Brain;
      case 'recommendation': return Lightbulb;
      default: return BarChart3;
    }
  };

  const getImpactColor = (level: string) => {
    switch (level) {
      case 'critical': return 'text-red-400';
      case 'high': return 'text-orange-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-green-400';
      default: return 'text-muted-foreground';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'anomaly': return 'from-red-500 to-orange-500';
      case 'trend': return 'from-blue-500 to-cyan-500';
      case 'prediction': return 'from-purple-500 to-pink-500';
      case 'recommendation': return 'from-green-500 to-emerald-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const Icon = getInsightIcon(insight.insight_type);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-xl p-4 sm:p-6 floating hover:scale-[1.02] transition-transform duration-300"
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 gap-3">
        <div className="flex items-start gap-3">
          <div className={`p-2 sm:p-3 rounded-xl bg-gradient-to-r ${getTypeColor(insight.insight_type)} text-white shadow-lg flex-shrink-0`}>
            <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-foreground text-base sm:text-lg leading-tight">{insight.title}</h3>
            <div className="flex flex-wrap items-center gap-1 sm:gap-2 mt-2">
              <Badge 
                variant={insight.insight_type === 'anomaly' ? 'destructive' : 'default'} 
                className={`text-xs bg-gradient-to-r ${getTypeColor(insight.insight_type)} text-white border-0`}
              >
                {insight.insight_type}
              </Badge>
              <Badge variant="outline" className={`text-xs ${getImpactColor(insight.impact_level)} border-current`}>
                {insight.impact_level} impact
              </Badge>
              <Badge variant="outline" className="text-xs border-purple-500/50 text-purple-400">
                <Sparkles className="w-3 h-3 mr-1" />
                AI Generated
              </Badge>
            </div>
          </div>
        </div>

        <div className="text-left sm:text-right flex-shrink-0">
          <div className="text-sm font-medium flex items-center gap-1">
            <Brain className="w-3 h-3 text-purple-400" />
            {Math.round(insight.confidence_score * 100)}% confident
          </div>
          <Progress value={insight.confidence_score * 100} className="w-full sm:w-20 h-2 mt-1" />
        </div>
      </div>

      <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
        {insight.description}
      </p>

      {insight.predicted_value && (
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mb-4 p-3 sm:p-4 glass-strong rounded-lg border border-white/10">
          <div className="text-center sm:text-left">
            <div className="text-lg font-bold text-foreground">{insight.current_value.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground">Current</div>
          </div>
          <ArrowUp className="w-4 h-4 text-green-400 mx-auto sm:mx-0" />
          <div className="text-center sm:text-left">
            <div className="text-lg font-bold text-green-400">{insight.predicted_value.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground">Predicted</div>
          </div>
          <div className="text-center sm:text-left sm:ml-auto">
            <div className="text-sm font-medium text-green-400">
              +{(((insight.predicted_value - insight.current_value) / insight.current_value) * 100).toFixed(1)}%
            </div>
            <div className="text-xs text-muted-foreground">Growth</div>
          </div>
        </div>
      )}

      <div className="mb-4">
        <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-yellow-400" />
          AI Recommendation:
        </h4>
        <p className="text-sm text-muted-foreground bg-gradient-to-r from-purple-500/10 to-blue-500/10 p-3 rounded-lg border border-purple-500/20">
          {insight.recommendation_action}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="text-xs text-muted-foreground flex flex-wrap items-center gap-1 sm:gap-2">
          <span>{insight.data_source}</span>
          <span>•</span>
          <span>{new Date(insight.created_at).toLocaleDateString()}</span>
          <span>•</span>
          <span className="text-purple-400">AI-Powered</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          {insight.status === 'new' && (
            <>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => onStatusChange(insight.id, 'viewed')}
                className="hover:bg-blue-500/20 hover:border-blue-500/50 w-full sm:w-auto"
              >
                <Eye className="w-3 h-3 mr-1" />
                Mark Viewed
              </Button>
              <Button 
                size="sm"
                onClick={() => onStatusChange(insight.id, 'acted_on')}
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 w-full sm:w-auto"
              >
                <CheckCircle className="w-3 h-3 mr-1" />
                Mark Acted
              </Button>
            </>
          )}

          {insight.status === 'viewed' && (
            <Button 
              size="sm"
              onClick={() => onStatusChange(insight.id, 'acted_on')}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 w-full sm:w-auto"
            >
              <CheckCircle className="w-3 h-3 mr-1" />
              Mark Acted
            </Button>
          )}

          {insight.status === 'acted_on' && (
            <Badge variant="secondary" className="text-xs bg-green-500/20 text-green-400 border-green-500/30">
              <CheckCircle className="w-3 h-3 mr-1" />
              Completed
            </Badge>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const ModelCard = ({ model }: { model: PredictiveModel }) => {
  const getModelIcon = (type: string) => {
    switch (type) {
      case 'revenue_forecast': return DollarSign;
      case 'churn_prediction': return Users;
      case 'growth_projection': return TrendingUp;
      default: return BarChart3;
    }
  };

  const Icon = getModelIcon(model.model_type);

  return (
    <Card className="glass">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg glass-strong text-primary">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <CardTitle className="text-lg">{model.model_name}</CardTitle>
              <CardDescription>{model.model_type.replace('_', ' ')}</CardDescription>
            </div>
          </div>

          <Badge variant={model.status === 'active' ? 'default' : 'secondary'}>
            {model.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Accuracy</span>
          <div className="text-right">
            <div className="text-sm font-medium">{Math.round(model.accuracy_score * 100)}%</div>
            <Progress value={model.accuracy_score * 100} className="w-16 h-2" />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Last Trained</span>
          <span className="text-sm">{new Date(model.last_trained).toLocaleDateString()}</span>
        </div>

        {model.model_type === 'revenue_forecast' && (
          <div className="p-3 glass-strong rounded-lg">
            <div className="text-sm text-muted-foreground mb-1">Next Month Prediction</div>
            <div className="text-xl font-bold text-green-400">
              ${model.predictions.next_month.toLocaleString()}
            </div>
            <div className="text-xs text-muted-foreground">
              Range: ${model.predictions.confidence_interval[0].toLocaleString()} - ${model.predictions.confidence_interval[1].toLocaleString()}
            </div>
          </div>
        )}

        {model.model_type === 'churn_prediction' && (
          <div className="p-3 glass-strong rounded-lg">
            <div className="text-sm text-muted-foreground mb-1">At Risk Customers</div>
            <div className="text-xl font-bold text-orange-400">
              {model.predictions.at_risk_customers}
            </div>
            <div className="text-xs text-muted-foreground">
              {Math.round(model.predictions.churn_probability * 100)}% churn probability
            </div>
          </div>
        )}

        {model.model_type === 'growth_projection' && (
          <div className="p-3 glass-strong rounded-lg">
            <div className="text-sm text-muted-foreground mb-1">Next Quarter Growth</div>
            <div className="text-xl font-bold text-blue-400">
              +{Math.round(model.predictions.next_quarter_growth * 100)}%
            </div>
            <div className="text-xs text-muted-foreground">
              {model.predictions.growth_trajectory} trajectory
            </div>
          </div>
        )}

        <div className="flex gap-2">
          <Button size="sm" variant="outline" className="flex-1">
            <Settings className="w-3 h-3 mr-1" />
            Configure
          </Button>
          <Button size="sm" variant="outline">
            <RefreshCw className="w-3 h-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default function AdvancedAnalytics() {
  const { user, profile } = useAuth();

  // Check if user has access to advanced AI analytics (admin and manager only)
  if (profile && !['admin', 'manager'].includes(profile.role)) {
    return (
      <div className="min-h-screen flex items-center justify-center particle-bg">
        <div className="text-center max-w-md mx-auto">
          <div className="w-24 h-24 bg-muted/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Brain className="w-12 h-12 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Premium Feature Access</h3>
          <p className="text-muted-foreground mb-6">
            Advanced AI Analytics is available to Admin and Manager roles only. This includes predictive modeling, AI insights, and advanced segmentation.
          </p>
          <p className="text-sm text-muted-foreground">
            Current access level: <span className="font-medium capitalize">{profile.role}</span>
          </p>
        </div>
      </div>
    );
  }

  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [models, setModels] = useState<PredictiveModel[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [isGenerating, setIsGenerating] = useState(false);
  const [lastGenerated, setLastGenerated] = useState<Date | null>(null);

  // Always allow demo access for testing
  const hasAIAccess = true;
  const hasPredictiveAccess = true;

  // Initialize with real AI services
  useEffect(() => {
    initializeAnalytics();
  }, []);

  const initializeAnalytics = async () => {
    setIsGenerating(true);
    try {
      // Import AI services
      const { enhancedAIService } = await import('../lib/aiEnhanced');
      const { generateAIInsights, generatePredictiveModels, generateAnalyticsData } = await import('../lib/aiInsights');

      // Generate real analytics data
      const analyticsData = generateAnalyticsData();

      // Generate real AI insights and models
      const [aiInsights, predictiveModels] = await Promise.all([
        generateAIInsights(analyticsData),
        generatePredictiveModels(analyticsData)
      ]);

      // Convert to the format expected by this component
      const formattedInsights = aiInsights.map(insight => ({
        id: insight.id,
        insight_type: insight.insight_type,
        title: insight.title,
        description: insight.description,
        confidence_score: insight.confidence_score,
        impact_level: insight.impact_level,
        data_source: insight.data_source,
        metric_affected: insight.metric_affected,
        current_value: insight.current_value,
        predicted_value: insight.predicted_value,
        recommendation_action: insight.recommendation_action,
        status: insight.status,
        created_at: insight.created_at
      }));

      const formattedModels = predictiveModels.map(model => ({
        id: model.id,
        model_type: model.model_type,
        model_name: model.model_name,
        accuracy_score: model.accuracy_score,
        last_trained: model.last_trained,
        predictions: model.predictions,
        status: model.status
      }));

      setInsights(formattedInsights);
      setModels(formattedModels);
      setLastGenerated(new Date());
    } catch (error) {
      console.error('Error initializing analytics:', error);
      // Fallback to mock data if AI fails
      setInsights(generateMockInsights());
      setModels(generateMockModels());
    } finally {
      setIsGenerating(false);
    }
  };

  const refreshInsights = async () => {
    setIsGenerating(true);
    try {
      const { generateAIInsights, generateAnalyticsData } = await import('../lib/aiInsights');
      const analyticsData = generateAnalyticsData();
      const aiInsights = await generateAIInsights(analyticsData);

      const formattedInsights = aiInsights.map(insight => ({
        id: insight.id,
        insight_type: insight.insight_type,
        title: insight.title,
        description: insight.description,
        confidence_score: insight.confidence_score,
        impact_level: insight.impact_level,
        data_source: insight.data_source,
        metric_affected: insight.metric_affected,
        current_value: insight.current_value,
        predicted_value: insight.predicted_value,
        recommendation_action: insight.recommendation_action,
        status: insight.status,
        created_at: insight.created_at
      }));

      setInsights(formattedInsights);
      setLastGenerated(new Date());
    } catch (error) {
      console.error('Error refreshing insights:', error);
      setInsights(generateMockInsights());
    } finally {
      setIsGenerating(false);
    }
  };

  const handleInsightStatusChange = (id: string, newStatus: string) => {
    setInsights(prev => prev.map(insight => 
      insight.id === id ? { ...insight, status: newStatus as any } : insight
    ));
  };

  const filteredInsights = insights.filter(insight => 
    filterStatus === 'all' || insight.status === filterStatus
  );

  // Auto-scroll when processing starts
  useEffect(() => {
    if (isGenerating) {
      // Wait for processing state animations to complete
      const scrollToProcessing = () => {
        const processingElement = document.querySelector('.processing-indicator');
        if (processingElement) {
          // Use requestAnimationFrame for smoother scrolling
          requestAnimationFrame(() => {
            // Get element position and calculate optimal scroll position
            const elementRect = processingElement.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            const optimalScrollTop = window.scrollY + elementRect.top - (viewportHeight * 0.2); // 20% from top

            // Smooth scroll with easing
            window.scrollTo({
              top: Math.max(0, optimalScrollTop),
              behavior: 'smooth'
            });
          });
        } else {
          // Retry if element not found yet
          setTimeout(scrollToProcessing, 50);
        }
      };

      // Wait for processing animations to complete (usually 200-300ms for state transitions)
      setTimeout(scrollToProcessing, 300);
    }
  }, [isGenerating]);

  return (
    <div className="min-h-screen particle-bg p-3 sm:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 sm:mb-8"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="text-center w-full">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gradient mb-2 flex items-center justify-center gap-2 sm:gap-3">
                <Brain className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-purple-500" />
                AI-Powered Analytics
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-muted-foreground">
                Real-time insights and predictive analytics powered by advanced AI
              </p>
              {lastGenerated && (
                <div className="flex items-center justify-center gap-2 mt-2 text-xs sm:text-sm text-muted-foreground">
                  <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-purple-400" />
                  <span>Last updated: {lastGenerated.toLocaleTimeString()}</span>
                </div>
              )}
            </div>

            <div className="flex flex-col items-center gap-3">
              <Button
                onClick={refreshInsights}
                disabled={isGenerating}
                className="glow w-full sm:w-auto"
                size="sm"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${isGenerating ? 'animate-spin' : ''}`} />
                {isGenerating ? 'Generating...' : 'Refresh Insights'}
              </Button>

              <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white justify-center">
                <Sparkles className="w-3 h-3 mr-1" />
                AI Powered
              </Badge>
            </div>
          </div>
        </motion.div>

        <Tabs defaultValue="insights" className="space-y-4 sm:space-y-6">
          <TabsList className="grid w-full grid-cols-3 h-auto">
            <TabsTrigger value="insights" className="text-xs sm:text-sm py-2 sm:py-3">
              <span className="hidden sm:inline">AI Insights</span>
              <span className="sm:hidden">Insights</span>
            </TabsTrigger>
            <TabsTrigger value="models" className="text-xs sm:text-sm py-2 sm:py-3">
              <span className="hidden sm:inline">Predictive Models</span>
              <span className="sm:hidden">Models</span>
            </TabsTrigger>
            <TabsTrigger value="segments" className="text-xs sm:text-sm py-2 sm:py-3">
              <span className="hidden sm:inline">Advanced Segments</span>
              <span className="sm:hidden">Segments</span>
            </TabsTrigger>
          </TabsList>

          {/* AI Insights Tab */}
          <TabsContent value="insights" className="space-y-4 sm:space-y-6">
            {/* Insights Overview */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <Card className="glass">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-foreground">
                        {insights.filter(i => i.status === 'new').length}
                      </div>
                      <div className="text-xs sm:text-sm text-muted-foreground">New Insights</div>
                    </div>
                    <AlertTriangle className="w-6 h-6 sm:w-8 sm:h-8 text-orange-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="glass">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-foreground">
                        {insights.filter(i => i.impact_level === 'high' || i.impact_level === 'critical').length}
                      </div>
                      <div className="text-xs sm:text-sm text-muted-foreground">High Impact</div>
                    </div>
                    <Target className="w-6 h-6 sm:w-8 sm:h-8 text-red-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="glass">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-foreground">
                        {insights.length > 0 ? Math.round(insights.reduce((acc, i) => acc + i.confidence_score, 0) / insights.length * 100) : 0}%
                      </div>
                      <div className="text-xs sm:text-sm text-muted-foreground">Avg Confidence</div>
                    </div>
                    <Brain className="w-6 h-6 sm:w-8 sm:h-8 text-blue-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="glass">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-foreground">
                        {insights.filter(i => i.status === 'acted_on').length}
                      </div>
                      <div className="text-xs sm:text-sm text-muted-foreground">Actions Taken</div>
                    </div>
                    <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-green-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Filter:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {['all', 'new', 'viewed', 'acted_on'].map(status => (
                  <Button
                    key={status}
                    variant={filterStatus === status ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterStatus(status)}
                    className="capitalize text-xs sm:text-sm"
                  >
                    {status === 'all' ? 'All' : status.replace('_', ' ')}
                  </Button>
                ))}
              </div>
            </div>

            {/* Insights List */}
            <div className="space-y-4">
              {isGenerating && insights.length === 0 ? (
                <div className="text-center py-12 processing-indicator">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-16 h-16 mx-auto mb-4"
                  >
                    <Brain className="w-16 h-16 text-purple-500" />
                  </motion.div>
                  <h3 className="text-lg font-semibold mb-2">AI Analyzing Your Data</h3>
                  <p className="text-muted-foreground mb-4">
                    Our AI models are processing your analytics data to generate actionable insights...
                  </p>
                  <div className="flex justify-center gap-1">
                    <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              ) : filteredInsights.length > 0 ? (
                filteredInsights.map(insight => (
                  <InsightCard
                    key={insight.id}
                    insight={insight}
                    onStatusChange={handleInsightStatusChange}
                  />
                ))
              ) : (
                <div className="text-center py-12">
                  <AlertTriangle className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold mb-2">No Insights Available</h3>
                  <p className="text-muted-foreground mb-6">
                    {filterStatus === 'all' 
                      ? 'Click "Refresh Insights" to generate AI-powered analytics insights.'
                      : `No insights with status "${filterStatus}" found.`
                    }
                  </p>
                  {filterStatus === 'all' && (
                    <Button onClick={refreshInsights} disabled={isGenerating}>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate AI Insights
                    </Button>
                  )}
                </div>
              )}
            </div>
          </TabsContent>

          {/* Predictive Models Tab */}
          <TabsContent value="models" className="space-y-6">
            {models.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {models.map(model => (
                    <ModelCard key={model.id} model={model} />
                  ))}
                </div>

                <Card className="glass">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="w-5 h-5 text-purple-500" />
                      AI Model Performance Overview
                    </CardTitle>
                    <CardDescription>
                      Real-time accuracy and performance metrics for your predictive models
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {models.map(model => (
                        <div key={model.id} className="flex items-center justify-between p-3 glass-strong rounded-lg">
                          <div>
                            <div className="font-medium">{model.model_name}</div>
                            <div className="text-sm text-muted-foreground flex items-center gap-2">
                              <Badge variant="outline" className="text-xs">
                                {model.model_type.replace('_', ' ')}
                              </Badge>
                              <span>•</span>
                              <span>AI-Powered</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium">{Math.round(model.accuracy_score * 100)}%</div>
                            <Progress value={model.accuracy_score * 100} className="w-20 h-2" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <div className="text-center py-12">
                <LineChart className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">Training AI Models</h3>
                <p className="text-muted-foreground mb-6">
                  Generate AI insights first to train predictive models on your data.
                </p>
                <Button onClick={initializeAnalytics} disabled={isGenerating}>
                  <Brain className="w-4 h-4 mr-2" />
                  Train AI Models
                </Button>
              </div>
            )}
          </TabsContent>

          {/* Advanced Segments Tab */}
          <TabsContent value="segments" className="space-y-6">
            <div className="text-center py-12">
              <PieChart className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">Advanced Segmentation</h3>
              <p className="text-muted-foreground mb-6">
                Create dynamic customer segments with complex filtering logic
              </p>
              <Button>
                Create New Segment
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}