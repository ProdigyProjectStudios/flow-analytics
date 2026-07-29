import React, { useState, useEffect } from 'react';
import { Brain, TrendingUp, AlertTriangle, Target, Sparkles, Clock, ArrowUp, ArrowDown, Eye, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { enhancedAIService, type AIInsight, type PredictiveModel, type SmartAlert } from '../lib/aiEnhanced';

interface AIInsightsPanelProps {
  className?: string;
}

export function AIInsightsPanel({ className }: AIInsightsPanelProps) {
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [predictiveModels, setPredictiveModels] = useState<PredictiveModel[]>([]);
  const [smartAlerts, setSmartAlerts] = useState<SmartAlert[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'insights' | 'predictions' | 'alerts'>('insights');

  useEffect(() => {
    loadAIData();
  }, []);

  const loadAIData = async () => {
    setIsLoading(true);
    try {
      const [insightsData, modelsData, alertsData] = await Promise.all([
        enhancedAIService.generateInsights({}),
        enhancedAIService.generatePredictiveModels({}),
        enhancedAIService.generateSmartAlerts({})
      ]);
      
      setInsights(insightsData);
      setPredictiveModels(modelsData);
      setSmartAlerts(alertsData);
    } catch (error) {
      console.error('Failed to load AI data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-red-400 bg-red-500/20 border-red-500/30';
      case 'medium': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'low': return 'text-green-400 bg-green-500/20 border-green-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-400 bg-red-500/20 border-red-500/30';
      case 'warning': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'info': return 'text-blue-400 bg-blue-500/20 border-blue-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    return `${(value * 100).toFixed(1)}%`;
  };

  if (isLoading) {
    return (
      <div className={`bg-gradient-to-br from-black/95 via-gray-900/95 to-black/95 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl p-8 ${className}`}>
        <div className="flex items-center justify-center h-64">
          <div className="flex items-center gap-3">
            <Brain className="h-8 w-8 text-purple-500 animate-pulse" />
            <span className="text-xl font-semibold text-white">AI is analyzing your data...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-gradient-to-br from-black/95 via-gray-900/95 to-black/95 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl ${className}`}>
      {/* Header */}
      <div className="p-8 border-b border-white/10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 rounded-2xl shadow-lg">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                AI Analytics Intelligence
              </h2>
              <p className="text-gray-400 mt-1">Advanced insights powered by machine learning</p>
            </div>
          </div>
          
          <Button
            onClick={loadAIData}
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
          >
            <Sparkles className="h-4 w-4 mr-2" />
            Refresh AI Analysis
          </Button>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-1">
          {[
            { id: 'insights', label: 'Smart Insights', icon: <Target className="h-4 w-4" />, count: insights.length },
            { id: 'predictions', label: 'Predictions', icon: <TrendingUp className="h-4 w-4" />, count: predictiveModels.length },
            { id: 'alerts', label: 'Smart Alerts', icon: <AlertTriangle className="h-4 w-4" />, count: smartAlerts.length }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              <span className={`px-2 py-1 rounded-full text-xs ${
                activeTab === tab.id ? 'bg-white/20' : 'bg-white/10'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        {activeTab === 'insights' && (
          <div className="space-y-6">
            {insights.map((insight) => (
              <div key={insight.id} className="group bg-gradient-to-r from-white/5 to-white/10 border border-white/20 rounded-2xl p-6 hover:from-white/10 hover:to-white/15 transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl border ${
                      insight.type === 'opportunity' ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400' :
                      insight.type === 'alert' ? 'bg-red-500/20 border-red-500/30 text-red-400' :
                      insight.type === 'trend' ? 'bg-blue-500/20 border-blue-500/30 text-blue-400' :
                      insight.type === 'optimization' ? 'bg-purple-500/20 border-purple-500/30 text-purple-400' :
                      'bg-cyan-500/20 border-cyan-500/30 text-cyan-400'
                    }`}>
                      {insight.type === 'opportunity' ? <Target className="h-6 w-6" /> :
                       insight.type === 'alert' ? <AlertTriangle className="h-6 w-6" /> :
                       insight.type === 'trend' ? <TrendingUp className="h-6 w-6" /> :
                       insight.type === 'optimization' ? <Zap className="h-6 w-6" /> :
                       <Brain className="h-6 w-6" />}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white mb-2">{insight.title}</h3>
                      <p className="text-gray-300 leading-relaxed">{insight.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getImpactColor(insight.impact)}`}>
                      {insight.impact.toUpperCase()}
                    </div>
                    {insight.estimatedValue && (
                      <div className="px-3 py-1 rounded-full text-sm font-medium bg-green-500/20 border border-green-500/30 text-green-400">
                        {formatCurrency(insight.estimatedValue)}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-6 mb-4 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4" />
                    <span>Confidence: {formatPercentage(insight.confidence)}</span>
                  </div>
                  {insight.timeframe && (
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>{insight.timeframe}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Eye className="h-4 w-4" />
                    <span>{insight.category}</span>
                  </div>
                </div>

                {insight.recommendations.length > 0 && (
                  <div className="bg-black/20 rounded-xl p-4 border border-white/10">
                    <h4 className="text-sm font-medium text-gray-300 mb-3">AI Recommendations:</h4>
                    <ul className="space-y-2">
                      {insight.recommendations.map((recommendation, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-gray-400">
                          <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span>{recommendation}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'predictions' && (
          <div className="space-y-6">
            {predictiveModels.map((model) => (
              <div key={model.id} className="bg-gradient-to-r from-white/5 to-white/10 border border-white/20 rounded-2xl p-6">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{model.name}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <div className="flex items-center gap-2">
                        <Brain className="h-4 w-4" />
                        <span>Accuracy: {formatPercentage(model.accuracy)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>Last trained: {model.lastTrained.toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="px-3 py-1 rounded-full text-sm font-medium bg-blue-500/20 border border-blue-500/30 text-blue-400">
                    {model.type.replace('_', ' ').toUpperCase()}
                  </div>
                </div>

                <div className="grid gap-4">
                  {model.predictions.map((prediction, idx) => (
                    <div key={idx} className="bg-black/20 rounded-xl p-4 border border-white/10">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium text-white">{prediction.metric}</h4>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                          <Clock className="h-4 w-4" />
                          <span>{prediction.timeframe}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-6 mb-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-gray-400">
                            {typeof prediction.currentValue === 'number' && prediction.currentValue > 1000 
                              ? formatCurrency(prediction.currentValue)
                              : formatPercentage(prediction.currentValue)}
                          </div>
                          <div className="text-xs text-gray-500">Current</div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {prediction.predictedValue > prediction.currentValue ? (
                            <ArrowUp className="h-5 w-5 text-emerald-400" />
                          ) : (
                            <ArrowDown className="h-5 w-5 text-red-400" />
                          )}
                        </div>
                        
                        <div className="text-center">
                          <div className={`text-2xl font-bold ${
                            prediction.predictedValue > prediction.currentValue ? 'text-emerald-400' : 'text-red-400'
                          }`}>
                            {typeof prediction.predictedValue === 'number' && prediction.predictedValue > 1000 
                              ? formatCurrency(prediction.predictedValue)
                              : formatPercentage(prediction.predictedValue)}
                          </div>
                          <div className="text-xs text-gray-500">Predicted</div>
                        </div>
                        
                        <div className="text-center ml-auto">
                          <div className="text-lg font-semibold text-white">
                            {formatPercentage(prediction.confidence)}
                          </div>
                          <div className="text-xs text-gray-500">Confidence</div>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        {prediction.factors.map((factor, factorIdx) => (
                          <span key={factorIdx} className="px-3 py-1 bg-white/10 rounded-full text-xs text-gray-400">
                            {factor}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'alerts' && (
          <div className="space-y-4">
            {smartAlerts.map((alert) => (
              <div key={alert.id} className={`bg-gradient-to-r from-white/5 to-white/10 border rounded-2xl p-6 ${
                alert.severity === 'critical' ? 'border-red-500/30' :
                alert.severity === 'warning' ? 'border-yellow-500/30' :
                'border-blue-500/30'
              }`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl border ${getSeverityColor(alert.severity)}`}>
                      <AlertTriangle className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white mb-2">{alert.title}</h3>
                      <p className="text-gray-300">{alert.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getSeverityColor(alert.severity)}`}>
                      {alert.severity.toUpperCase()}
                    </div>
                    <div className="text-sm text-gray-400">
                      {alert.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                </div>

                {alert.suggestedActions.length > 0 && (
                  <div className="bg-black/20 rounded-xl p-4 border border-white/10">
                    <h4 className="text-sm font-medium text-gray-300 mb-3">Suggested Actions:</h4>
                    <ul className="space-y-2">
                      {alert.suggestedActions.map((action, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-gray-400">
                          <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 mt-4">
                  {alert.affectedMetrics.map((metric, idx) => (
                    <span key={idx} className="px-3 py-1 bg-white/10 rounded-full text-xs text-gray-400">
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}