"use client";

import { useChat } from 'ai/react';
import ReactMarkdown from 'react-markdown';
import { Bot, Send, User } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useEffect, useRef } from 'react';

export default function ChatPage() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: '/api/ai/chat/screening',
    initialMessages: [
      {
        id: '1',
        role: 'assistant',
        content: "Hello! I am the AI Recruiter. I'm here to ask you a few screening questions. Shall we begin?"
      }
    ],
    body: {
      jobDescription: "Senior Frontend Engineer with strong React and Next.js skills.",
      persona: {
        name: "AI Recruiter",
        instructions: "Ask technical and behavioral questions suitable for a Senior Frontend Engineer role."
      }
    }
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-4 sm:p-8 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
      
      <Card className="w-full max-w-4xl h-[85vh] flex flex-col bg-neutral-900/60 backdrop-blur-xl border-neutral-800 shadow-2xl overflow-hidden relative z-10">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-800 bg-neutral-900/50 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center shadow-lg">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-neutral-100 tracking-tight">Screening Interview</h1>
            <p className="text-sm text-neutral-400">AI Recruiter</p>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 scroll-smooth scrollbar-thin scrollbar-thumb-neutral-700">
          <div className="flex flex-col gap-6 max-w-3xl mx-auto">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-4 ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${
                  m.role === 'user' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-neutral-800 border border-neutral-700 text-neutral-300'
                }`}>
                  {m.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                </div>
                
                <div className={`max-w-[80%] rounded-2xl px-5 py-4 ${
                  m.role === 'user'
                    ? 'bg-blue-600 text-white rounded-tr-sm shadow-md'
                    : 'bg-neutral-800/80 text-neutral-200 rounded-tl-sm border border-neutral-700 shadow-sm'
                }`}>
                  <div className="prose prose-invert max-w-none prose-p:leading-relaxed prose-pre:bg-neutral-900/50 prose-pre:border prose-pre:border-neutral-700">
                    <ReactMarkdown>{m.content}</ReactMarkdown>
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-4 flex-row">
                <div className="w-8 h-8 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5 text-neutral-300" />
                </div>
                <div className="bg-neutral-800/80 rounded-2xl px-5 py-4 rounded-tl-sm border border-neutral-700 flex items-center gap-1.5 h-[52px]">
                  <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} className="h-1" />
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 bg-neutral-900/50 border-t border-neutral-800">
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-3 bg-neutral-800/50 border border-neutral-700 p-2 rounded-xl focus-within:ring-2 focus-within:ring-blue-500/50 transition-all max-w-3xl mx-auto"
          >
            <Input
              value={input}
              onChange={handleInputChange}
              placeholder="Type your response..."
              className="flex-1 bg-transparent border-0 focus-visible:ring-0 text-neutral-100 placeholder:text-neutral-500 text-base h-12 shadow-none"
            />
            <Button 
              type="submit" 
              size="icon"
              disabled={isLoading || !input.trim()} 
              className="h-10 w-10 rounded-lg bg-blue-600 hover:bg-blue-700 text-white shrink-0 shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
