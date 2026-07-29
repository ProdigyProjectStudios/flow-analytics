import React, { useState } from 'react';
import { Calculator, TrendingUp, Clock, DollarSign, Users, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Link } from 'react-router-dom';

export default function ROICalculator() {
  const [inputs, setInputs] = useState({
    monthlyRevenue: 50000,
    clientCount: 10,
    hoursPerReport: 8,
    reportFrequency: 4, // per month
    hourlyRate: 75,
    teamMembers: 3
  });

  const monthlyToolCost = 199; // Pro plan monthly
  const calculations = {
    currentMonthlyCost: inputs.clientCount * inputs.hoursPerReport * inputs.reportFrequency * inputs.hourlyRate,
    currentYearlyCost: inputs.clientCount * inputs.hoursPerReport * inputs.reportFrequency * inputs.hourlyRate * 12,
    flowAnalyticsCost: monthlyToolCost * 12, // Pro plan yearly
    timeSaved: inputs.clientCount * inputs.hoursPerReport * inputs.reportFrequency * 0.8,
    moneySaved: Math.round(inputs.clientCount * inputs.hoursPerReport * inputs.reportFrequency * inputs.hourlyRate * 0.8),
    yearlyTimeSaved: inputs.clientCount * inputs.hoursPerReport * inputs.reportFrequency * 0.8 * 12,
    yearlyMoneySaved: Math.round(inputs.clientCount * inputs.hoursPerReport * inputs.reportFrequency * inputs.hourlyRate * 0.8 * 12),
  };

  const roi = calculations.yearlyMoneySaved > 0
    ? ((calculations.yearlyMoneySaved - calculations.flowAnalyticsCost) / calculations.flowAnalyticsCost) * 100
    : 0;

  // payback = monthly tool cost / monthly savings (both in same unit)
  const paybackMonths = calculations.moneySaved > 0
    ? monthlyToolCost / calculations.moneySaved
    : 0;

  const formatPayback = (months: number) => {
    if (months <= 0) return '—';
    if (months < 1) return `${Math.round(months * 30)} days`;
    return `${months.toFixed(1)} mo`;
  };

  const formatROI = (pct: number) => {
    if (!isFinite(pct) || pct <= 0) return '0%';
    if (pct > 99999) return '>99,999%';
    return `${Math.round(pct).toLocaleString()}%`;
  };

  return (
    <div className="min-h-screen particle-bg pt-8 pb-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-sm text-muted-foreground">
            <Calculator className="w-4 h-4 text-accent" />
            <span>ROI Calculator</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient">
            Calculate Your
            <br />
            <span className="text-foreground">ROI with Flow Analytics</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            See exactly how much time and money you'll save by automating your analytics reporting
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Input Panel */}
          <div
            className="glass-strong rounded-3xl p-8"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-primary" />
              Your Current Situation
            </h2>

            <div className="space-y-6">
              <div>
                <Label htmlFor="revenue">Monthly Revenue ($)</Label>
                <Input
                  id="revenue"
                  type="number"
                  value={inputs.monthlyRevenue}
                  onChange={(e) => setInputs({...inputs, monthlyRevenue: parseInt(e.target.value) || 0})}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="clients">Number of Clients</Label>
                <div className="mt-2">
                  <Slider
                    value={[inputs.clientCount]}
                    onValueChange={(value) => setInputs({...inputs, clientCount: value[0]})}
                    max={100}
                    min={1}
                    step={1}
                    className="mb-2"
                  />
                  <div className="text-sm text-muted-foreground">{inputs.clientCount} clients</div>
                </div>
              </div>

              <div>
                <Label htmlFor="hours">Hours per Report</Label>
                <div className="mt-2">
                  <Slider
                    value={[inputs.hoursPerReport]}
                    onValueChange={(value) => setInputs({...inputs, hoursPerReport: value[0]})}
                    max={40}
                    min={1}
                    step={1}
                    className="mb-2"
                  />
                  <div className="text-sm text-muted-foreground">{inputs.hoursPerReport} hours</div>
                </div>
              </div>

              <div>
                <Label htmlFor="frequency">Reports per Month</Label>
                <div className="mt-2">
                  <Slider
                    value={[inputs.reportFrequency]}
                    onValueChange={(value) => setInputs({...inputs, reportFrequency: value[0]})}
                    max={20}
                    min={1}
                    step={1}
                    className="mb-2"
                  />
                  <div className="text-sm text-muted-foreground">{inputs.reportFrequency} reports</div>
                </div>
              </div>

              <div>
                <Label htmlFor="rate">Hourly Rate ($)</Label>
                <Input
                  id="rate"
                  type="number"
                  value={inputs.hourlyRate}
                  onChange={(e) => setInputs({...inputs, hourlyRate: parseInt(e.target.value) || 0})}
                  className="mt-2"
                />
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div
            className="space-y-6"
          >
            {/* ROI Summary */}
            <div className="glass-strong rounded-3xl p-8 text-center">
              <h2 className="text-2xl font-bold mb-6 text-gradient">Your ROI Results</h2>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="glass rounded-xl p-4">
                  <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <div className="text-3xl font-bold text-green-400">{formatROI(roi)}</div>
                  <div className="text-sm text-muted-foreground">Annual ROI</div>
                </div>

                <div className="glass rounded-xl p-4">
                  <Clock className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <div className="text-3xl font-bold text-blue-400">{formatPayback(paybackMonths)}</div>
                  <div className="text-sm text-muted-foreground">Payback Period</div>
                </div>
              </div>

              <Button size="lg" className="w-full glow" asChild>
                <Link to="/register">
                  Start Saving Today
                </Link>
              </Button>
            </div>

            {/* Detailed Savings */}
            <div className="glass-strong rounded-3xl p-8">
              <h3 className="text-xl font-bold mb-6">Detailed Savings</h3>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Monthly time saved:</span>
                  <span className="font-semibold">{calculations.timeSaved.toFixed(0)} hours</span>
                </div>

                <div className="flex justify-between items-center">
                  <span>Monthly cost savings:</span>
                  <span className="font-semibold text-green-400">${calculations.moneySaved.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span>Annual time saved:</span>
                  <span className="font-semibold">{calculations.yearlyTimeSaved.toFixed(0)} hours</span>
                </div>

                <div className="flex justify-between items-center border-t border-border pt-4">
                  <span className="font-semibold">Annual savings:</span>
                  <span className="font-bold text-green-400 text-xl">${calculations.yearlyMoneySaved.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span>Flow Analytics cost:</span>
                  <span className="text-muted-foreground">${calculations.flowAnalyticsCost.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center border-t border-border pt-4">
                  <span className="font-semibold">Net annual benefit:</span>
                  <span className="font-bold text-primary text-xl">${(calculations.yearlyMoneySaved - calculations.flowAnalyticsCost).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}