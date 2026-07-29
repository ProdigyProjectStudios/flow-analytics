import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Eye, EyeOff, Mail, Lock, ArrowRight, Shield, Chrome, Github, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/contexts/MemoryAuthContext';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    const { error } = await signIn(email, password);
    
    if (error) {
      setError(error.message);
    } else {
      navigate('/dashboard');
    }
    
    setIsLoading(false);
  };

  const handleGoogleSignIn = async () => {
    setError('OAuth login is not available in memory mode. Please use email/password login.');
  };

  const handleGithubSignIn = async () => {
    setError('OAuth login is not available in memory mode. Please use email/password login.');
  };

  return (
    <div className="min-h-[calc(100vh-57px)] flex items-center justify-center p-4 particle-bg">
      <div className="w-full max-w-sm">
        <div className="glass-strong rounded-2xl p-6 floating">
          <div className="text-center mb-4">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-primary/20 mb-3 glow">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-xl font-semibold mb-1">Welcome Back</h1>
            <p className="text-sm text-muted-foreground">Sign in to your Flow Analytics account</p>
          </div>

          <div className="mb-4 p-3 glass rounded-lg border border-primary/20">
            <div className="text-xs font-medium text-primary mb-2 flex items-center gap-1.5">
              <Shield className="w-3 h-3" />
              Quick Demo Access
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                type="button"
                onClick={() => { setEmail('admin@flowanalytics.com'); setPassword('demo123'); }}
                className="text-xs glass hover:glow-red transition-all duration-300 flex-1 h-8 px-2"
              >
                🔴 Admin
              </Button>
              <Button
                variant="outline"
                size="sm"
                type="button"
                onClick={() => { setEmail('manager@flowanalytics.com'); setPassword('demo123'); }}
                className="text-xs glass hover:glow-blue transition-all duration-300 flex-1 h-8 px-2"
              >
                🔵 Manager
              </Button>
              <Button
                variant="outline"
                size="sm"
                type="button"
                onClick={() => { setEmail('user@flowanalytics.com'); setPassword('demo123'); }}
                className="text-xs glass hover:glow-green transition-all duration-300 flex-1 h-8 px-2"
              >
                🟢 Client
              </Button>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-destructive shrink-0" />
              <span className="text-xs text-destructive">{error}</span>
            </div>
          )}

          <div className="flex gap-2 mb-4">
            <Button
              variant="outline"
              className="flex-1 glass hover:glow-cyan transition-all duration-300 h-9 text-xs"
              type="button"
              onClick={handleGoogleSignIn}
            >
              <Chrome className="w-3.5 h-3.5 mr-1.5" />
              Google
            </Button>
            <Button
              variant="outline"
              className="flex-1 glass hover:glow-purple transition-all duration-300 h-9 text-xs"
              type="button"
              onClick={handleGithubSignIn}
            >
              <Github className="w-3.5 h-3.5 mr-1.5" />
              GitHub
            </Button>
          </div>

          <div className="relative mb-4">
            <Separator className="my-3" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="bg-background px-3 text-xs text-muted-foreground">
                or continue with email
              </span>
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-1">
              <Label htmlFor="email" className="text-xs font-medium">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-9 glass h-9 text-sm"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="password" className="text-xs font-medium">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-9 pr-9 glass h-9 text-sm"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1.5">
                <input id="remember" type="checkbox" className="rounded border-border w-3.5 h-3.5" />
                <Label htmlFor="remember" className="text-xs text-muted-foreground cursor-pointer">Remember me</Label>
              </div>
              <Link to="#" className="text-xs text-primary hover:text-primary/80 transition-colors">
                Forgot password?
              </Link>
            </div>

            <Button type="submit" className="w-full glow h-9 text-sm" disabled={isLoading}>
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Sign In
                  <ArrowRight className="ml-2 w-4 h-4" />
                </>
              )}
            </Button>
          </form>

          <div className="mt-4 text-center">
            <span className="text-xs text-muted-foreground">
              Don't have an account?{' '}
              <Link to="/register" className="text-primary hover:text-primary/80 transition-colors font-medium">
                Sign up free
              </Link>
            </span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[
            { label: "256-bit SSL", sublabel: "Encryption" },
            { label: "SOC2", sublabel: "Compliant" },
            { label: "99.9%", sublabel: "Uptime" }
          ].map((item, index) => (
            <div key={index} className="glass rounded-lg p-2">
              <div className="text-xs font-medium">{item.label}</div>
              <div className="text-[10px] text-muted-foreground">{item.sublabel}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
