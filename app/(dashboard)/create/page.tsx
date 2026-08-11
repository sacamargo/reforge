import { PlusCircle } from 'lucide-react';

export default function CreateContentPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Reforge New Content</h1>
        <p className="text-slate-400 text-xs mt-1">Combine Reference Creative DNA + Brand Guidelines + Topic Idea.</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300">Topic or Idea</label>
          <input
            type="text"
            placeholder="e.g. 5 system design patterns every senior developer should master"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm focus:border-teal-500 outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300">Target Output Format</label>
          <select className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm focus:border-teal-500 outline-none">
            <option value="reel">Instagram Reel / Short Video (Remotion)</option>
            <option value="carousel">Instagram Carousel</option>
            <option value="single_image">Single Image Post</option>
          </select>
        </div>

        <button className="w-full py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold flex items-center justify-center gap-2 transition text-sm">
          <PlusCircle className="w-4 h-4" /> Generate Original Concept & Storyboard
        </button>
      </div>
    </div>
  );
}
