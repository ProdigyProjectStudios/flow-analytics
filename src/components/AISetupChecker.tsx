import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle, Settings, Sparkles } from 'lucide-react';

interface ServiceStatus {
  ok: boolean;
  provider?: string;
  model?: string;
  configured?: boolean;
  error?: string;
}

export const AISetupChecker: React.FC = () => {
  const [status, setStatus] = useState<ServiceStatus | null>(null);
  const [loading, setLoading] = useState(true);

  const check = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/status');
      const data = await res.json();
      setStatus(data);
    } catch (err: any) {
      setStatus({ ok: false, error: err?.message || 'Network error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    check();
  }, []);

  const isLive = status?.ok && status?.configured;

  return (
    <Card className="w-full bg-black/50 border-white/20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-white">
            <Sparkles className="w-5 h-5" />
            AI Service Status
          </CardTitle>
          {!loading && (
            <Badge
              className={
                isLive
                  ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                  : 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
              }
            >
              {isLive ? 'LIVE' : 'OFFLINE'}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
          <div className="flex items-center gap-3">
            {isLive ? (
              <CheckCircle className="w-4 h-4 text-green-500" />
            ) : (
              <XCircle className="w-4 h-4 text-red-500" />
            )}
            <div>
              <div className="font-medium text-white">
                {status?.provider === 'anthropic'
                  ? 'Anthropic Claude'
                  : 'AI Provider'}
              </div>
              <div className="text-sm text-gray-400">
                {status?.model || (loading ? 'Checking…' : 'Unavailable')}
              </div>
            </div>
          </div>
          <Badge
            className={
              isLive
                ? 'bg-green-500/20 text-green-300'
                : 'bg-red-500/20 text-red-300'
            }
          >
            {loading ? '…' : isLive ? 'Connected' : 'Not Connected'}
          </Badge>
        </div>

        <div className="mt-2 p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
          <h4 className="font-medium text-blue-300 mb-1">About</h4>
          <p className="text-sm text-gray-300">
            AI requests are routed through a secure backend endpoint
            (<code className="text-blue-300">/api/chat</code>) so credentials
            never reach the browser. Powered by Claude Sonnet 4.
          </p>
        </div>

        <Button
          onClick={check}
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
        >
          <Settings className="w-4 h-4 mr-2" />
          {loading ? 'Checking…' : 'Refresh Status'}
        </Button>
      </CardContent>
    </Card>
  );
};
