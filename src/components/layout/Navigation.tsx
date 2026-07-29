import { Link, useLocation } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Menu, X, User, LogOut, BarChart3 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/MemoryAuthContext';

// Public navigation items (for logged-out users)
const publicNavItems = [
  { name: 'Home', path: '/' },
  { name: 'Features', path: '/features' },
  { name: 'Industries', path: '/industries' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'About', path: '/about' },
];

// Authenticated navigation items (for logged-in users)
const authNavItems = [
  { name: 'Dashboard', path: '/dashboard', roles: ['admin', 'manager', 'user'] },
  { name: 'Ask AI', path: '/ai-chat', roles: ['admin', 'manager', 'user'] },
  { name: 'AI Analytics', path: '/advanced-analytics', roles: ['admin', 'manager', 'user'] },
  { name: 'ROI Calculator', path: '/roi-calculator', roles: ['admin', 'manager', 'user'] },
  { name: 'Competitor Analysis', path: '/competitor-analysis', roles: ['admin'] },
  { name: 'Real-Time Monitoring', path: '/real-time-monitoring', roles: ['admin', 'manager', 'user'] },
  { name: 'Integrations', path: '/integrations', roles: ['admin'] },
  { name: 'Marketplace', path: '/marketplace', roles: ['admin', 'manager', 'user'] },
  { name: 'Clients', path: '/clients', roles: ['admin', 'manager'] },
  { name: 'White Label', path: '/white-label', roles: ['admin'] },
  { name: 'Billing', path: '/billing', roles: ['admin', 'manager'] },
];

export default function Navigation() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, profile, signOut } = useAuth();

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu when location changes and scroll to top
  useEffect(() => {
    setIsMobileMenuOpen(false);

    // Always scroll to top for all pages
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  // Filter navigation items based on authentication and role
  const getVisibleNavItems = () => {
    if (!user) {
      return publicNavItems;
    }

    const userRole = profile?.role || 'user';
    return authNavItems.filter(item => item.roles.includes(userRole));
  };

  const handleSignOut = async () => {
    await signOut();
    setIsMobileMenuOpen(false);
    // Redirect to home page after sign out
    window.location.href = '/';
  };

  const visibleNavItems = getVisibleNavItems();

  const handleNavigation = (path: string) => {
    // Always scroll to top for all pages
    if (location.pathname !== path) {
      // Small delay to ensure navigation completes first
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 50);
    }
  };

  return (
    <>
      {/* Spacer for fixed nav */}
      <div className="h-[57px]" />
      <nav className="fixed top-0 left-0 right-0 z-[100] w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 overflow-visible pt-1">
        <div className="w-full px-4 md:px-6 flex h-14 items-center overflow-visible">
          {/* Mobile Logo - Only visible on mobile */}
          <Link to="/" className="md:hidden flex items-center space-x-2 z-50">
            <div className="relative h-8 w-8 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/30">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
          </Link>

          {/* Desktop Role Badge - Far left */}
          {user && (
            <Badge 
              variant="outline" 
              className="hidden md:inline-flex text-xs px-3 py-1.5 bg-background/95 backdrop-blur border-border/40 shadow-lg capitalize shrink-0"
            >
              {profile?.role || 'user'}
            </Badge>
          )}

          {/* Desktop Navigation Items - absolutely centered */}
          <div className="hidden md:flex items-center justify-center absolute left-1/2 -translate-x-1/2 space-x-1 max-w-[calc(100%-320px)]">
              {visibleNavItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "text-sm font-medium transition-all duration-300 hover:text-primary px-3 py-2 rounded-lg hover:bg-muted/20 whitespace-nowrap",
                    location.pathname === item.path
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground"
                  )}
                >
                  {item.name}
                </Link>
              ))}
          </div>

          {/* Desktop Auth Buttons - Positioned at far right */}
          <div className="hidden md:flex items-center gap-4 shrink-0 ml-auto z-10">
            {user ? (
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={handleSignOut}
                className="hover:bg-red-500/10 hover:text-red-400 h-9 w-9 bg-background/95 backdrop-blur border border-border/40 shadow-lg relative group"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded text-xs bg-popover border border-border shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                  Sign Out
                </span>
              </Button>
            ) : (
              <>
                <Button className="px-4 py-2 h-9 bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg hover:shadow-blue-500/25 transition-all duration-300 text-sm" asChild>
                  <Link to="/register">Get Started</Link>
                </Button>
                <Button 
                  variant="ghost" 
                  className="px-4 py-2 h-9 bg-gradient-to-r from-purple-500/20 to-cyan-400/20 backdrop-blur border border-cyan-400/30 shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 text-sm" 
                  asChild
                >
                  <Link to="/login" className="text-cyan-300 hover:text-cyan-200">Sign in</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-background/80 border border-border/40 hover:bg-muted/50 transition-all duration-300 z-[110] relative ml-auto"
            style={{ pointerEvents: 'auto' }}
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden fixed top-[57px] left-0 right-0 z-[100] border-t border-border/40 bg-background/95 backdrop-blur"
          >
            <ScrollArea className="h-[75vh]">
              <div className="container py-4 pb-8 space-y-2">
              {visibleNavItems.map((item, index) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Link
                    to={item.path}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      handleNavigation(item.path);
                    }}
                    className={cn(
                      "block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-muted/20",
                      location.pathname === item.path
                        ? "text-primary bg-primary/10"
                        : "text-muted-foreground"
                    )}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: visibleNavItems.length * 0.05 }}
                className="pt-4 border-t border-border/20 space-y-2"
              >
                {user ? (
                  // Logged in state
                  <>
                    <div className="px-4 py-2 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4" />
                        <span>{profile?.first_name || profile?.email || 'User'}</span>
                        <Badge variant="outline" className="text-xs">
                          {profile?.role || 'user'}
                        </Badge>
                      </div>
                    </div>
                    <Button 
                      variant="ghost" 
                      className="w-full glass justify-start hover:bg-red-500/10 hover:text-red-400" 
                      onClick={handleSignOut}
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </Button>
                  </>
                ) : (
                  // Logged out state
                  <>
                    <Button 
                      variant="ghost" 
                      className="w-full glass justify-start" 
                      asChild
                    >
                      <Link 
                        to="/login" 
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Sign in
                      </Link>
                    </Button>
                    <Button 
                      className="w-full glow justify-start" 
                      asChild
                    >
                      <Link 
                        to="/register" 
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Get Started
                      </Link>
                    </Button>
                  </>
                )}
              </motion.div>

              {/* Flow Analytics Branding - Always at bottom */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: (visibleNavItems.length + 1) * 0.05 }}
                className="pt-6 mt-6 border-t border-border/20"
              >
                <div className="flex items-center justify-center space-x-3">
                  <div className="relative h-8 w-8 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center glow shadow-lg shadow-blue-500/30">
                    <BarChart3 className="w-5 h-5 text-white drop-shadow-lg" />
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-300 rounded-lg opacity-60 animate-pulse"></div>
                    <div className="absolute -inset-1 bg-gradient-to-br from-blue-500/20 to-cyan-400/20 rounded-lg blur-sm"></div>
                  </div>
                  <span className="font-bold text-lg glow text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 drop-shadow-lg">Flow Analytics</span>
                </div>
              </motion.div>
            </div>
            </ScrollArea>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}