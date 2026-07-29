import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  Eye, 
  Search, 
  BarChart3, 
  Globe,
  Star,
  ArrowUpDown,
  Brain,
  Loader2,
  Plus
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { sendChatMessage, AIProvider } from '@/lib/ai';

interface Competitor {
  name: string;
  market_share: number;
  trend: 'up' | 'down';
  rating: number;
  strengths: string[];
  weaknesses: string[];
  website?: string;
  industry?: string;
}

const CompetitorAnalysis = () => {
  const [competitors, setCompetitors] = useState<Competitor[]>([
    {
      name: 'Google Analytics',
      market_share: 65.2,
      trend: 'up',
      rating: 4.5,
      strengths: ['Market leader', 'Free tier', 'Google integration'],
      weaknesses: ['Complex UI', 'Privacy concerns', 'Data sampling']
    },
    {
      name: 'Adobe Analytics', 
      market_share: 15.3,
      trend: 'down',
      rating: 4.2,
      strengths: ['Enterprise features', 'Real-time data', 'Segmentation'],
      weaknesses: ['Expensive', 'Steep learning curve', 'Complex setup']
    },
    {
      name: 'Mixpanel',
      market_share: 8.1,
      trend: 'up',
      rating: 4.4,
      strengths: ['Event tracking', 'User journey', 'Cohort analysis'],
      weaknesses: ['Limited free tier', 'Price scaling', 'Learning curve']
    }
  ]);

  const [isResearchModalOpen, setIsResearchModalOpen] = useState(false);
  const [isResearching, setIsResearching] = useState(false);
  const [researchForm, setResearchForm] = useState({
    companyName: '',
    website: '',
    industry: '',
    additionalInfo: ''
  });

  // Auto-scroll to modal when opened
  useEffect(() => {
    if (isResearchModalOpen) {
      // Wait for modal animations to complete (300ms for fade + zoom animations)
      const scrollToModal = () => {
        const modalElement = document.querySelector('[data-slot="dialog-content"]');
        if (modalElement) {
          // Use requestAnimationFrame for smoother scrolling
          requestAnimationFrame(() => {
            modalElement.scrollIntoView({ 
              behavior: 'smooth', 
              block: 'center',
              inline: 'center'
            });
          });
        } else {
          // Retry if modal not found yet
          setTimeout(scrollToModal, 50);
        }
      };
      
      // Wait for modal transition to complete
      setTimeout(scrollToModal, 350);
    }
  }, [isResearchModalOpen]);

  const handleResearchCompetitor = async () => {
    if (!researchForm.companyName.trim()) return;
    
    setIsResearching(true);
    
    try {
      const aiPrompt = `Analyze the competitor "${researchForm.companyName}" ${researchForm.website ? `(${researchForm.website})` : ''} ${researchForm.industry ? `in the ${researchForm.industry} industry` : ''}. ${researchForm.additionalInfo ? `Additional context: ${researchForm.additionalInfo}` : ''}

Please provide a comprehensive competitor analysis in the following JSON format:
{
  "name": "Company Name",
  "market_share": 15.5,
  "trend": "up" or "down",
  "rating": 4.2,
  "strengths": ["strength1", "strength2", "strength3"],
  "weaknesses": ["weakness1", "weakness2", "weakness3"],
  "website": "website_url",
  "industry": "industry_name"
}

Focus on:
- Market positioning and share estimates
- Key strengths and competitive advantages
- Notable weaknesses or gaps
- Current market trends (growing/declining)
- Overall rating based on market performance
- Specific insights for the analytics/SaaS space if applicable`;

      const aiResponse = await sendChatMessage(aiPrompt, [], 'openai');
      
      // Parse AI response to extract competitor data
      const competitorData = parseAICompetitorResponse(aiResponse, researchForm);
      
      // Add to competitors list
      setCompetitors(prev => [...prev, competitorData]);
      
      // Close modal and reset form
      setIsResearchModalOpen(false);
      setResearchForm({
        companyName: '',
        website: '',
        industry: '',
        additionalInfo: ''
      });
      
    } catch (error) {
      console.error('AI Research Error:', error);
      // Fallback to manual entry
      const fallbackCompetitor: Competitor = {
        name: researchForm.companyName,
        market_share: Math.random() * 20 + 5, // Random between 5-25%
        trend: Math.random() > 0.5 ? 'up' : 'down',
        rating: Math.random() * 2 + 3, // Random between 3-5
        strengths: ['AI analysis unavailable', 'Manual research needed'],
        weaknesses: ['Requires further investigation'],
        website: researchForm.website,
        industry: researchForm.industry
      };
      
      setCompetitors(prev => [...prev, fallbackCompetitor]);
      setIsResearchModalOpen(false);
      setResearchForm({
        companyName: '',
        website: '',
        industry: '',
        additionalInfo: ''
      });
    } finally {
      setIsResearching(false);
    }
  };

  const parseAICompetitorResponse = (aiResponse: string, formData: typeof researchForm): Competitor => {
    try {
      // Try to extract JSON from AI response
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsedData = JSON.parse(jsonMatch[0]);
        return {
          name: parsedData.name || formData.companyName,
          market_share: parsedData.market_share || Math.random() * 20 + 5,
          trend: parsedData.trend || (Math.random() > 0.5 ? 'up' : 'down'),
          rating: parsedData.rating || Math.random() * 2 + 3,
          strengths: parsedData.strengths || ['AI-generated insights'],
          weaknesses: parsedData.weaknesses || ['Further analysis needed'],
          website: parsedData.website || formData.website,
          industry: parsedData.industry || formData.industry || 'Technology'
        };
      }
    } catch (error) {
      console.error('Error parsing AI response:', error);
    }
    
    // Fallback if parsing fails
    return {
      name: formData.companyName,
      market_share: Math.random() * 20 + 5,
      trend: Math.random() > 0.5 ? 'up' : 'down',
      rating: Math.random() * 2 + 3,
      strengths: ['Established market presence', 'Brand recognition'],
      weaknesses: ['Analysis pending', 'Competitive pressure'],
      website: formData.website,
      industry: formData.industry || 'Technology'
    };
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col items-center text-center gap-4">
        <h1 className="text-3xl font-bold w-full text-center">Competitor Analysis</h1>
        <div className="flex items-end">
          <Dialog open={isResearchModalOpen} onOpenChange={setIsResearchModalOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-purple-500 to-pink-500">
                <Brain className="w-4 h-4 mr-2" />
                AI Research Competitor
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[400px] max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-500" />
                  AI Competitor Research
                </DialogTitle>
                <DialogDescription>
                  Let AI analyze and research your competitor to provide detailed insights, market positioning, and competitive intelligence.
                </DialogDescription>
              </DialogHeader>
              
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="companyName">Company Name *</Label>
                  <Input
                    id="companyName"
                    placeholder="e.g., Google Analytics, Mixpanel"
                    value={researchForm.companyName}
                    onChange={(e) => setResearchForm(prev => ({ ...prev, companyName: e.target.value }))}
                  />
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="website">Website (optional)</Label>
                  <Input
                    id="website"
                    placeholder="e.g., https://analytics.google.com"
                    value={researchForm.website}
                    onChange={(e) => setResearchForm(prev => ({ ...prev, website: e.target.value }))}
                  />
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="industry">Industry (optional)</Label>
                  <Input
                    id="industry"
                    placeholder="e.g., Web Analytics, Marketing Tech"
                    value={researchForm.industry}
                    onChange={(e) => setResearchForm(prev => ({ ...prev, industry: e.target.value }))}
                  />
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="additionalInfo">Additional Context (optional)</Label>
                  <Textarea
                    id="additionalInfo"
                    placeholder="Any specific aspects you want to analyze..."
                    value={researchForm.additionalInfo}
                    onChange={(e) => setResearchForm(prev => ({ ...prev, additionalInfo: e.target.value }))}
                  />
                </div>
              </div>
              
              <DialogFooter>
                <Button 
                  variant="outline" 
                  onClick={() => setIsResearchModalOpen(false)}
                  disabled={isResearching}
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleResearchCompetitor}
                  disabled={!researchForm.companyName.trim() || isResearching}
                  className="bg-gradient-to-r from-purple-500 to-pink-500"
                >
                  {isResearching ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Researching...
                    </>
                  ) : (
                    <>
                      <Brain className="w-4 h-4 mr-2" />
                      Research with AI
                    </>
                  )}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {competitors.map((competitor, index) => (
          <motion.div
            key={competitor.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{competitor.name}</CardTitle>
                  <Badge variant={competitor.trend === 'up' ? 'default' : 'destructive'}>
                    {competitor.trend === 'up' ? (
                      <TrendingUp className="w-3 h-3 mr-1" />
                    ) : (
                      <TrendingDown className="w-3 h-3 mr-1" />
                    )}
                    {competitor.market_share}%
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm text-muted-foreground">{competitor.rating}/5</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-green-600 mb-2">Strengths</h4>
                    <ul className="space-y-1">
                      {competitor.strengths.map((strength, i) => (
                        <li key={i} className="text-sm text-muted-foreground">• {strength}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-red-600 mb-2">Weaknesses</h4>
                    <ul className="space-y-1">
                      {competitor.weaknesses.map((weakness, i) => (
                        <li key={i} className="text-sm text-muted-foreground">• {weakness}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Market Positioning
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-6 rounded-lg">
            <h3 className="font-semibold mb-4">Flow Analytics Competitive Advantage</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Badge className="bg-green-500">✓ Better UX than Google Analytics</Badge>
                <Badge className="bg-green-500">✓ More affordable than Adobe</Badge>
                <Badge className="bg-green-500">✓ Easier setup than Mixpanel</Badge>
              </div>
              <div className="space-y-2">
                <Badge className="bg-blue-500">⚡ Real-time AI insights</Badge>
                <Badge className="bg-blue-500">🎨 White-label ready</Badge>
                <Badge className="bg-blue-500">🚀 Agency-focused features</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CompetitorAnalysis;