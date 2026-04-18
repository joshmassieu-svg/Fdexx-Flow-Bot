import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Bot, FileText, LayoutDashboard } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-600/20 rounded-full blur-[150px] pointer-events-none" />

      <main className="max-w-4xl w-full flex flex-col items-center text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900/50 border border-neutral-800 text-sm text-neutral-300 mb-8 backdrop-blur-sm">
          <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
          AI Powered Recruitment Engine
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
          The future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">screening</span> is here.
        </h1>
        
        <p className="text-lg md:text-xl text-neutral-400 mb-12 max-w-2xl leading-relaxed">
          Automate your hiring process with our intelligent AI recruiter. Parse resumes, check qualifications, and conduct initial screening interviews autonomously.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-3xl mb-12 text-left">
          <div className="p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center mb-4">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-white mb-2">Resume Parsing</h3>
            <p className="text-sm text-neutral-400">Extracts structured data from any resume format instantly.</p>
          </div>
          
          <div className="p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center mb-4">
              <LayoutDashboard className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-white mb-2">Smart Scoring</h3>
            <p className="text-sm text-neutral-400">Evaluates candidates against your specific job requirements.</p>
          </div>
          
          <div className="p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-lg bg-pink-500/20 text-pink-400 flex items-center justify-center mb-4">
              <Bot className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-white mb-2">AI Screening Chat</h3>
            <p className="text-sm text-neutral-400">Conducts dynamic behavioral and technical interviews.</p>
          </div>
        </div>

        <Link href="/chat">
          <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-white text-black hover:bg-neutral-200 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] transition-all hover:scale-105 group">
            Try AI Screening Chat
            <Bot className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
          </Button>
        </Link>
      </main>
    </div>
  );
}
