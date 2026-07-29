import React, { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { motion } from 'framer-motion';
import { ArrowLeft, Lock, CreditCard, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { SUBSCRIPTION_PLANS, formatPrice } from '../lib/stripe';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || '');

interface CheckoutFormProps {
  planName: string;
  billingCycle: 'monthly' | 'yearly';
  onBack: () => void;
}

function CheckoutForm({ planName, billingCycle, onBack }: CheckoutFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const plan = SUBSCRIPTION_PLANS[planName as keyof typeof SUBSCRIPTION_PLANS];
  const price = billingCycle === 'yearly' ? plan?.yearlyPrice : plan?.monthlyPrice;

  // Check if we're in demo mode
  const isDemoMode = !import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 
    import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY.includes('pk_test_demo');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (isDemoMode) {
      // Demo mode - simulate successful checkout
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        alert(`✅ Demo checkout successful!\n\nPlan: ${plan?.name}\nPrice: ${formatPrice(price || 0)}\nBilling: ${billingCycle}\n\nIn production, this would process a real payment.`);
        onBack(); // Return to pricing
      }, 2000);
      return;
    }

    if (!stripe || !elements) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // In a real implementation, you would:
      // 1. Create a payment intent on your backend
      // 2. Use the client secret to confirm the payment
      // 3. Handle the result

      // For now, simulate the process
      setTimeout(() => {
        setLoading(false);
        alert('Payment successful!');
        onBack();
      }, 2000);

    } catch (err) {
      setError('An error occurred while processing your payment.');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-strong rounded-3xl p-8 floating"
      >
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            className="p-2 hover:bg-muted/50 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-xl font-bold">Complete Your Subscription</h2>
            <p className="text-sm text-muted-foreground">
              {plan?.name} Plan - {formatPrice(price || 0)}/{billingCycle === 'monthly' ? 'month' : 'year'}
            </p>
          </div>
        </div>

        {/* Plan Summary */}
        <div className="bg-muted/20 rounded-lg p-4 mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="font-medium">{plan?.name} Plan</span>
            <span className="font-bold">{formatPrice(price || 0)}</span>
          </div>
          <div className="text-sm text-muted-foreground">
            Billed {billingCycle}
          </div>
          {billingCycle === 'yearly' && (
            <div className="text-sm text-green-400 mt-1">
              Save {formatPrice((plan?.monthlyPrice || 0) * 12 - (plan?.yearlyPrice || 0))} per year
            </div>
          )}
        </div>

        {/* Payment Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              Payment Information
            </h3>

            {isDemoMode ? (
              <div className="glass rounded-lg p-4 text-center">
                <p className="text-muted-foreground">
                  Demo payment form - click "Complete Purchase" to simulate checkout
                </p>
              </div>
            ) : (
              <PaymentElement />
            )}
          </div>

          {/* Security Notice */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Lock className="w-4 h-4" />
            <span>Your payment information is encrypted and secure</span>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!stripe || loading}
            className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <CreditCard className="w-4 h-4" />
                Subscribe to {plan?.name}
              </>
            )}
          </button>

          {/* Terms */}
          <p className="text-xs text-muted-foreground text-center mt-4">
            By subscribing, you agree to our{' '}
            <a href="#" className="text-primary hover:underline">Terms of Service</a>{' '}
            and{' '}
            <a href="#" className="text-primary hover:underline">Privacy Policy</a>.
            You can cancel anytime.
          </p>
        </form>
      </motion.div>
    </div>
  );
}

interface CheckoutProps {
  planName: string;
  billingCycle: 'monthly' | 'yearly';
  onBack: () => void;
}

export default function Checkout({ planName, billingCycle, onBack }: CheckoutProps) {
  // Check if we're in demo mode
  const isDemoMode = !import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY ||
    import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY.includes('pk_test_demo');

  // In a real implementation, you would get the client secret from your backend
  const options = {
    // clientSecret would come from your backend after creating a payment intent
    appearance: {
      theme: 'night' as const,
      variables: {
        colorPrimary: '#8b5cf6',
        colorBackground: '#1f2937',
        colorText: '#f9fafb',
        colorDanger: '#df1b41',
      },
    },
  };

  return (
    <div className="min-h-screen particle-bg p-6">
      <div className="max-w-2xl mx-auto">
          {/* Demo Mode Banner */}
          {isDemoMode && (
            <div className="glass-strong rounded-xl p-4 mb-6 border border-accent/30">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                <span className="text-accent font-medium">Demo Mode</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                This is a demonstration checkout. No real payment will be processed.
              </p>
            </div>
          )}

          <div className="glass-strong rounded-2xl p-8">
        <Elements stripe={stripePromise} options={options}>
          <CheckoutForm
            planName={planName}
            billingCycle={billingCycle}
            onBack={onBack}
          />
        </Elements>
      </div>
    </div>
    </div>
  );
}