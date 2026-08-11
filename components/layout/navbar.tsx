import React from 'react';
import { User, Bell } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <header className="h-16 border-b border-slate-800 bg-slate-900/40 backdrop-blur px-8 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-2">
        <span className="text-xs font-mono bg-teal-950 text-teal-300 border border-teal-800 px-2.5 py-1 rounded-full font-medium">
          Workspace: Argo Devs
        </span>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-800 transition">
          <Bell className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-3 border-l border-slate-800 pl-4">
          <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 text-xs font-bold">
            <User className="w-4 h-4" />
          </div>
          <div className="text-left text-xs">
            <p className="font-semibold text-slate-200">Santiago C.</p>
            <p className="text-slate-400">Lead Architect</p>
          </div>
        </div>
      </div>
    </header>
  );
};
