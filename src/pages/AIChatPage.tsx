import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, Bot, User, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

// Isolated Message Component with CSS-in-JS
const MessageBubble = ({ message }: { message: Message }) => {
  const bubbleStyle: React.CSSProperties = {
    maxWidth: '280px',
    borderRadius: '16px',
    padding: '12px',
    backgroundColor: message.sender === 'user' ? '#1e40af' : '#2563eb',
    border: message.sender === 'ai' ? '1px solid #3b82f6' : '1px solid #3b82f6',
    boxShadow: message.sender === 'user' 
      ? '0 8px 20px rgba(30, 64, 175, 0.25)' 
      : '0 8px 20px rgba(37, 99, 235, 0.25)',
    position: 'relative' as const,
    zIndex: 10
  };

  const textStyle: React.CSSProperties = {
    whiteSpace: 'pre-wrap' as const,
    lineHeight: '1.6',
    fontSize: '14px',
    fontWeight: '500',
    color: '#ffffff',
    opacity: 1,
    filter: 'none',
    textShadow: '0 0 8px rgba(255, 255, 255, 0.6), 0 0 16px rgba(59, 130, 246, 0.4)',
    visibility: 'visible' as const,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    letterSpacing: '0.025em',
    margin: 0,
    padding: 0
  };

  const timestampStyle: React.CSSProperties = {
    fontSize: '12px',
    opacity: 0.7,
    marginTop: '8px',
    textAlign: 'right' as const,
    color: '#ffffff',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  };

  return (
    <div style={bubbleStyle}>
      <div style={textStyle}>
        {message.content}
      </div>
      <div style={timestampStyle}>
        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </div>
    </div>
  );
};

export default function AIChatPage() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Welcome to Flow Analytics AI Assistant.\n\nI'm here to help you analyze your data and provide actionable insights. What would you like to explore today?",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputValue;
    setInputValue('');
    setIsLoading(true);

    let response: string;
    try {
      const { sendChatMessage } = await import('../lib/ai');
      const chatHistory = messages.map((m) => ({
        id: m.id,
        content: m.content,
        sender: m.sender,
        timestamp: m.timestamp,
      }));
      response = await sendChatMessage(currentInput, chatHistory);
    } catch (err: any) {
      console.error('AI request failed:', err);
      response = `I'm having trouble reaching the AI service right now (${err?.message || 'unknown error'}). Please try again in a moment.`;
    }

    try {

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: response,
        sender: 'ai',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('AI Chat Error:', error);
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "Sorry, I encountered an error while processing your request. Please try again.",
        sender: 'ai',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 via-gray-950 to-gray-950 pointer-events-none" />

      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative border-b border-gray-800/50 bg-gray-950/80 backdrop-blur-xl"
      >
        <div className="flex items-center justify-between px-4 py-1">
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                navigate(-1);
                // Ensure the page scrolls to top after navigation
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
              }}
              className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-gray-800/50"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-600/20">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-gray-950" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-white">AI Assistant</h1>
                <p className="text-sm text-blue-400">Flow Analytics</p>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 pt-12 pb-6 space-y-4 min-h-0">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              className={`flex gap-4 ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              {/* Avatar */}
              <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
                message.sender === 'user' 
                  ? 'bg-blue-600' 
                  : 'bg-gray-800 border border-gray-700'
              }`}>
                {message.sender === 'user' ? (
                  <User className="h-4 w-4 text-white" />
                ) : (
                  <Bot className="h-4 w-4 text-blue-400" />
                )}
              </div>

              {/* Message */}
              <MessageBubble message={message} />
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-4"
          >
            <div className="w-8 h-8 rounded-lg bg-gray-800 border border-gray-700 flex items-center justify-center">
              <Bot className="h-4 w-4 text-blue-400" />
            </div>
            <div className="bg-gray-700 border border-gray-500 rounded-2xl px-4 py-3 shadow-lg">
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-200 font-medium">Thinking</span>
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
              </div>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative border-t border-gray-800/50 bg-gray-950/80 backdrop-blur-xl p-4"
      >
        <div className="flex gap-3 items-end w-full">
          <div className="flex-1 relative">
            <input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me about your analytics..."
              className="w-full bg-gray-900/50 border border-gray-800 focus:border-blue-500 text-white placeholder-gray-500 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all"
              disabled={isLoading}
            />
          </div>
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isLoading}
            className="p-3 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:cursor-not-allowed text-white rounded-xl transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}