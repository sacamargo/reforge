export default function BrandPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Brand Context & DNA</h1>
        <p className="text-slate-400 text-xs mt-1">Configure your brand voice, color palette, and target audience guidelines.</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300">Brand Name</label>
          <input type="text" defaultValue="Argo Devs" className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm" />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300">Niche</label>
          <input type="text" defaultValue="Software Engineering & AI Architecture" className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm" />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300">Tone of Voice</label>
          <input type="text" defaultValue="Authoritative, Educational, Direct, Minimal" className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm" />
        </div>
      </div>
    </div>
  );
}
