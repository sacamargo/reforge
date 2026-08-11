export default function CreativeDnaPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Creative DNA Explorer</h1>
        <p className="text-slate-400 text-xs mt-1">Deconstructed visual, narrative, and editing patterns.</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-teal-400">Sample Creative DNA — Minimal Tech Reel</h2>
        <pre className="bg-slate-950 p-4 rounded-xl text-xs font-mono text-slate-300 overflow-x-auto border border-slate-800">
{JSON.stringify(
  {
    content: { hookType: "contrarian", narrativeStructure: ["hook", "problem", "insight", "solution", "cta"], ctaType: "save" },
    visual: { style: "dark_mode_tech", colorPalette: { primary: "#0F172A", accent: "#38BDF8" } },
    editing: { averageCutDurationSeconds: 1.8, captionStyle: { animation: "pop_in" } }
  },
  null,
  2
)}
        </pre>
      </div>
    </div>
  );
}
