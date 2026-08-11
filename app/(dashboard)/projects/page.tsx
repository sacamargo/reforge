export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Reforged Projects</h1>
        <p className="text-slate-400 text-xs mt-1">Generated concepts, storyboards, and Remotion video renders.</p>
      </div>
      <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center text-slate-400 text-sm">
        No active projects. Go to <a href="/create" className="text-teal-400 underline font-semibold">Create</a> to generate content.
      </div>
    </div>
  );
}
