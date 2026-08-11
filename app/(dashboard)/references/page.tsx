export default function ReferencesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Reference Library</h1>
        <p className="text-slate-400 text-xs mt-1">Browse ingested reference posts and profiles.</p>
      </div>
      <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center text-slate-400 text-sm">
        No references analyzed yet. Go to <a href="/analyze" className="text-teal-400 underline font-semibold">Analyze</a> to upload media.
      </div>
    </div>
  );
}
