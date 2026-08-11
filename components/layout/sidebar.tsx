import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, Sparkles, Dna, PlusCircle, FolderKanban, ShieldCheck, Flame } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'References', href: '/references', icon: Flame },
    { name: 'Analyze', href: '/analyze', icon: Sparkles },
    { name: 'Creative DNA', href: '/dna', icon: Dna },
    { name: 'Create Content', href: '/create', icon: PlusCircle },
    { name: 'Projects', href: '/projects', icon: FolderKanban },
    { name: 'Brand Setup', href: '/brand', icon: ShieldCheck },
  ];

  return (
    <aside className="w-64 bg-slate-900/80 border-r border-slate-800 p-6 flex flex-col justify-between h-screen sticky top-0">
      <div className="space-y-8">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-teal-500 flex items-center justify-center text-slate-950 font-black text-xl shadow-lg shadow-teal-500/20">
            R
          </div>
          <div>
            <span className="font-extrabold text-lg tracking-tight text-slate-100 block">Reforge</span>
            <span className="text-[10px] text-teal-400 font-mono uppercase tracking-wider font-semibold block">Intelligence</span>
          </div>
        </Link>

        <nav className="space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:text-teal-300 hover:bg-slate-800/60 transition-all group"
            >
              <item.icon className="w-4 h-4 text-slate-400 group-hover:text-teal-400 transition-colors" />
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>
      </div>

      <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-xs text-slate-400">
        <p className="font-semibold text-slate-200">Reforge Engine v0.1</p>
        <p className="mt-0.5 text-[11px] text-slate-500">Gemini 2.5 + Remotion</p>
      </div>
    </aside>
  );
};
