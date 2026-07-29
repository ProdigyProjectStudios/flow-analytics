import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useSearchParams, useNavigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/contexts/MemoryAuthContext';
import { SubscriptionProvider } from '@/contexts/SubscriptionContext';
import Navigation from '@/components/layout/Navigation';
import Checkout from './components/Checkout';

import { ErrorBoundary } from '@/components/ErrorBoundary';
import Home from '@/pages/Home';
import Features from '@/pages/Features';
import PricingPage from '@/pages/PricingPage';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import { usePerformanceMonitor } from './hooks/usePerformanceMonitor';

// Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return null;
  }

  return <>{children}</>;
}

import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import Billing from './pages/Billing';
import About from './pages/About';
import APIMarketplace from './pages/APIMarketplace';
import WhiteLabelSettings from './pages/WhiteLabelSettings';
import AdvancedAnalytics from './pages/AdvancedAnalytics';
import Integrations from './pages/Integrations';
import DemoCredentials from './pages/DemoCredentials';
import RealTimeMonitoring from './pages/RealTimeMonitoring';
import CompetitorAnalysis from './pages/CompetitorAnalysis';
import AIChatPage from './pages/AIChatPage';
import ROICalculator from './pages/ROICalculator';
import Industries from './pages/Industries';
import EcommerceLanding from './pages/industries/EcommerceLanding';
import LiveChatWidget from './components/LiveChatWidget';

// Loading component
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
  </div>
);

// Checkout wrapper component to handle URL parameters
function CheckoutWrapper() {
  const [searchParams] = useSearchParams();
  const plan = searchParams.get('plan') || 'pro';
  const billing = searchParams.get('billing') as 'monthly' | 'yearly' || 'monthly';
  const navigate = useNavigate();

  return (
    <Checkout 
      planName={plan} 
      billingCycle={billing} 
      onBack={() => navigate('/pricing')} 
    />
  );
}

// Component to conditionally render Navigation
function ConditionalNavigation() {
  const location = useLocation();

  // Don't render navigation on AI chat page
  if (location.pathname === '/ai-chat') {
    return null;
  }

  return <Navigation />;
}

// Main App Content Component
function AppContent() {
  const { loading } = useAuth();

  useEffect(() => {
    let scrollTimeout: ReturnType<typeof setTimeout>;
    const handleScroll = () => {
      document.documentElement.classList.add('is-scrolling');
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        document.documentElement.classList.remove('is-scrolling');
      }, 1200);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <ConditionalNavigation />
      <div className="relative">
          <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<Home />} />
                  <Route path="/features" element={<Features />} />
                  <Route path="/pricing" element={<PricingPage />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/demo-credentials" element={<DemoCredentials />} />
                  <Route path="/industries" element={<Industries />} />
        <Route path="/industries/ecommerce" element={<EcommerceLanding />} />
                  <Route path="/checkout" element={<CheckoutWrapper />} />

                  {/* Protected Routes */}
                  <Route path="/dashboard" element={
                    <ProtectedRoute>
                      <ErrorBoundary>
                        <Dashboard />
                      </ErrorBoundary>
                    </ProtectedRoute>
                  } />
                  <Route path="/ai-chat" element={
                    <ProtectedRoute>
                      <AIChatPage />
                    </ProtectedRoute>
                  } />
                  <Route path="/advanced-analytics" element={
                    <ProtectedRoute>
                      <AdvancedAnalytics />
                    </ProtectedRoute>
                  } />
                  <Route path="/roi-calculator" element={
                    <ProtectedRoute>
                      <ROICalculator />
                    </ProtectedRoute>
                  } />
                  <Route path="/real-time-monitoring" element={
                    <ProtectedRoute>
                      <RealTimeMonitoring />
                    </ProtectedRoute>
                  } />
                  <Route path="/marketplace" element={
                    <ProtectedRoute>
                      <APIMarketplace />
                    </ProtectedRoute>
                  } />
                  <Route path="/clients" element={
                    <ProtectedRoute>
                      <Clients />
                    </ProtectedRoute>
                  } />
                  <Route path="/billing" element={
                    <ProtectedRoute>
                      <Billing />
                    </ProtectedRoute>
                  } />
                  <Route path="/integrations" element={
                    <ProtectedRoute>
                      <Integrations />
                    </ProtectedRoute>
                  } />
                  <Route path="/competitor-analysis" element={
                    <ProtectedRoute>
                      <CompetitorAnalysis />
                    </ProtectedRoute>
                  } />
                  <Route path="/white-label" element={
                    <ProtectedRoute>
                      <WhiteLabelSettings />
                    </ProtectedRoute>
                  } />
                  <Route path="/demo" element={
                    <ProtectedRoute>
                      <DemoCredentials />
                    </ProtectedRoute>
                  } />
                </Routes>
            </div>
          </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <SubscriptionProvider>
        <Router>
          <AppContent />
          <LiveChatWidget />
        </Router>
      </SubscriptionProvider>
    </AuthProvider>
  );
}