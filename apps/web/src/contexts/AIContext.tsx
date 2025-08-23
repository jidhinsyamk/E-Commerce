"use client";

import { createContext, useContext, useState, ReactNode } from 'react';
import axios from 'axios';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface AIResponse {
  message: string;
  recommendations?: Array<{
    id: number;
    name: string;
    price: number;
    category: string;
  }>;
}

interface AIContextType {
  messages: Message[];
  sendMessage: (text: string) => Promise<void>;
  clearChat: () => void;
  loading: boolean;
  getProductRecommendations: (query: string) => Promise<any[]>;
}

const AIContext = createContext<AIContextType | undefined>(undefined);

export function AIProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (text: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setLoading(true);

    try {
      // Send to AI backend
      const response = await axios.post('http://localhost:3001/ai/chat', {
        message: text,
        context: 'ecommerce'
      });

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.data.message,
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Sorry, I'm having trouble connecting right now. Please try again later.",
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
  };

  const getProductRecommendations = async (query: string) => {
    try {
      const response = await axios.post('http://localhost:3001/ai/recommendations', {
        query,
        limit: 5
      });
      return response.data.recommendations || [];
    } catch (error) {
      console.error('Failed to get AI recommendations:', error);
      return [];
    }
  };

  const value = {
    messages,
    sendMessage,
    clearChat,
    loading,
    getProductRecommendations
  };

  return (
    <AIContext.Provider value={value}>
      {children}
    </AIContext.Provider>
  );
}

export function useAI() {
  const context = useContext(AIContext);
  if (context === undefined) {
    throw new Error('useAI must be used within an AIProvider');
  }
  return context;
}
