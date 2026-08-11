import Link from 'next/link';
import { ArrowRight, Sparkles, Dna, Video } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-8 text-center bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <div className="max-w-3xl space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-teal-500/30 bg-teal-950/40 text-teal-400 text-xs font-semibold tracking-wide uppercase">
          <Sparkles className="w-3.5 h-3.5" /> Creative Reverse Engineering Engine
        </div>

        <h1 className="text-5xl sm:text-6xl font-black tracking-tight text-slate-50 leading-tight">
          Analyze. Deconstruct. <span className="text-teal-400">Reforge.</span>
        </h1>

        <p className="text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">
          Extract structural Creative DNA from viral social media posts and reforge original, brand-aligned videos and carousels automatically.
        </p>

        <div className="flex items-center justify-center gap-4 pt-4">
          <Link
            href="/dashboard"
            className="px-6 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold flex items-center gap-2 transition shadow-lg shadow-teal-500/20"
          >
            Open Reforge Dashboard <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 text-left border-t border-slate-800">
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <Sparkles className="w-5 h-5 text-teal-400" />
            <h3 className="font-bold text-slate-200">Multimodal AI</h3>
            <p className="text-xs text-slate-400">Powered by Gemini 2.5 Flash for rapid frame & text analysis.</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <Dna className="w-5 h-5 text-teal-400" />
            <h3 className="font-bold text-slate-200">Creative DNA</h3>
            <p className="text-xs text-slate-400">Extract visual, narrative, and editing patterns cleanly.</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <Video className="w-5 h-5 text-teal-400" />
            <h3 className="font-bold text-slate-200">Remotion Rendering</h3>
            <p className="text-xs text-slate-400">Deterministic Video Specification DSL to MP4 video exports.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
