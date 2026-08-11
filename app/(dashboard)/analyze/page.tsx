import { Upload, Sparkles } from 'lucide-react';

export default function AnalyzePage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Analyze Reference Content</h1>
        <p className="text-slate-400 text-xs mt-1">Upload a Reel, video, or image reference to deconstruct its Creative DNA.</p>
      </div>

      <div className="border-2 border-dashed border-slate-800 hover:border-teal-500/50 rounded-2xl p-12 text-center bg-slate-900/40 transition cursor-pointer space-y-4">
        <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-teal-400 mx-auto">
          <Upload className="w-6 h-6" />
        </div>
        <div>
          <p className="font-semibold text-slate-200 text-sm">Click to upload or drag and drop</p>
          <p className="text-xs text-slate-400 mt-1">MP4, MOV, JPG, PNG, WebP up to 50MB</p>
        </div>
      </div>

      <button className="w-full py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold flex items-center justify-center gap-2 transition text-sm">
        <Sparkles className="w-4 h-4" /> Start Multimodal AI Analysis
      </button>
    </div>
  );
}
