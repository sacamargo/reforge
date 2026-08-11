import Link from 'next/link';
import { Sparkles, PlusCircle, Dna, Video, Flame } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-100">Engine Control Center</h1>
        <p className="text-slate-400 text-sm mt-1">Manage content references, extract Creative DNA, and reforge branded assets.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2">
          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">Analyzed References</span>
          <span className="text-3xl font-black text-slate-100 block">12</span>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2">
          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">Creative DNA Library</span>
          <span className="text-3xl font-black text-teal-400 block">8</span>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2">
          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">Reforged Content</span>
          <span className="text-3xl font-black text-slate-100 block">5</span>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2">
          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">Video Renders</span>
          <span className="text-3xl font-black text-teal-400 block">3</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link href="/analyze" className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 hover:border-teal-500/50 transition group space-y-3">
          <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 group-hover:bg-teal-500 group-hover:text-slate-950 transition">
            <Sparkles className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-bold text-slate-100">Analyze New Reference</h2>
          <p className="text-xs text-slate-400">Upload video or image references to extract narrative, visual, and editing DNA.</p>
        </Link>

        <Link href="/create" className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 hover:border-teal-500/50 transition group space-y-3">
          <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 group-hover:bg-teal-500 group-hover:text-slate-950 transition">
            <PlusCircle className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-bold text-slate-100">Reforge Original Content</h2>
          <p className="text-xs text-slate-400">Transform reference Creative DNA into original, brand-aligned videos and scripts.</p>
        </Link>
      </div>
    </div>
  );
}
