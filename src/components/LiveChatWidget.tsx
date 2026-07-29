
import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useSubscription } from '@/contexts/SubscriptionContext';

export default function LiveChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Array<{id: number, text: string, sender: 'user' | 'support', time: string}>>([
    { id: 1, text: "Hi! How can I help you today?", sender: 'support', time: new Date().toLocaleTimeString() }
  ]);
  const { subscription } = useSubscription();

  const sendMessage = () => {
    if (!message.trim()) return;
    
    const newMessage = {
      id: Date.now(),
      text: message,
      sender: 'user' as const,
      time: new Date().toLocaleTimeString()
    };
    
    setMessages(prev => [...prev, newMessage]);
    setMessage('');
    
    // Simulate support response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: "Thanks for your message! A support agent will respond shortly.",
        sender: 'support',
        time: new Date().toLocaleTimeString()
      }]);
    }, 1000);
  };

  if (!subscription?.plan || subscription.plan === 'free') {
    return null; // Only show for paid plans
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="bg-background border border-border rounded-2xl shadow-2xl w-80 h-96 flex flex-col glass-strong">
          <div className="p-4 border-b border-border bg-gradient-primary rounded-t-2xl">
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                <span className="font-semibold">Live Support</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] p-3 rounded-2xl ${
                  msg.sender === 'user' 
                    ? 'bg-primary text-white' 
                    : 'bg-muted text-foreground'
                }`}>
                  <p className="text-sm">{msg.text}</p>
                  <span className="text-xs opacity-70">{msg.time}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                className="flex-1"
              />
              <Button onClick={sendMessage} size="sm" className="px-3">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <Button
          onClick={() => setIsOpen(true)}
          className="rounded-full w-14 h-14 glow shadow-lg"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      )}
    </div>
  );
}
