import React, { useRef, useState } from 'react';
import { Upload, X, Sparkles, BookOpen } from 'lucide-react';
import { analyzeImageWithGemini } from '../services/gemini';

const UploadFlow = ({ onComplete, onCancel, theme }) => {
  const [image, setImage] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) return alert("Image too large (max 5MB)");
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const startAnalysis = async () => {
    setAnalyzing(true);
    const critique = await analyzeImageWithGemini(image, theme);
    setResult(critique);
    setAnalyzing(false);
  };

  if (result) {
    return (
      <div className="fixed inset-0 z-50 bg-neutral-50 overflow-y-auto animate-in slide-in-from-bottom-20 duration-500">
        <div className="relative h-2/3">
           <img src={image} className="w-full h-full object-cover" />
           <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
           
           <button onClick={onCancel} className="absolute top-6 left-6 p-3 bg-black/20 backdrop-blur-md rounded-full text-white hover:bg-black/40 transition-colors">
             <X size={20} />
           </button>

           <div className="absolute bottom-0 left-0 right-0 p-8 pb-12">
              <div className="text-6xl font-black text-white mb-2 tracking-tighter">{result.totalScore}</div>
              <div className="text-white/80 font-medium text-lg">AI Score</div>
           </div>
        </div>

        <div className="bg-white rounded-t-[2.5rem] -mt-10 relative z-10 px-8 py-10 min-h-[40vh] shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
           <div className="w-12 h-1.5 bg-neutral-200 rounded-full mx-auto mb-8" />
           
           <div className="grid grid-cols-3 gap-4 mb-8">
              {Object.entries(result.scores).map(([key, value]) => (
                <div key={key} className="bg-neutral-50 p-4 rounded-2xl border border-neutral-100 text-center">
                   <div className="text-neutral-400 text-[10px] font-bold uppercase mb-1 tracking-wider">{key}</div>
                   <div className="text-xl font-bold text-neutral-900">{value}</div>
                </div>
              ))}
           </div>

           <div className="space-y-6">
              <div>
                <h4 className="font-bold text-neutral-900 mb-2 flex items-center gap-2">
                  <Sparkles size={16} className="text-yellow-500" /> 点评
                </h4>
                <p className="text-neutral-600 leading-relaxed text-sm">
                  {result.comment}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-neutral-900 mb-2 flex items-center gap-2">
                  <BookOpen size={16} className="text-blue-500" /> 推荐大师
                </h4>
                <div className="bg-blue-50/50 p-4 rounded-2xl text-blue-900 text-sm font-medium border border-blue-100">
                  {result.masterRecommendation}
                </div>
              </div>
           </div>

           <button 
             onClick={() => onComplete(image, result)}
             className="w-full mt-10 py-4 bg-black text-white rounded-2xl font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-black/20"
           >
             保存到记录
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col">
      <div className="flex justify-between items-center p-6 border-b border-neutral-100">
         <button onClick={onCancel} className="text-neutral-500 font-medium hover:text-black transition-colors">取消</button>
         <div className="font-bold text-neutral-900">New Entry</div>
         <div className="w-8"></div>
      </div>
      
      <div className="flex-1 flex flex-col items-center justify-center p-8">
         {!analyzing ? (
           <div className="w-full max-w-sm space-y-8 animate-in zoom-in-95 duration-300">
             <div 
               onClick={() => fileInputRef.current.click()}
               className="aspect-[4/5] w-full bg-neutral-50 border-2 border-dashed border-neutral-200 rounded-[2rem] flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-neutral-100 hover:border-neutral-300 transition-all group overflow-hidden relative"
             >
               {image ? (
                  <img src={image} className="w-full h-full object-cover" />
               ) : (
                 <>
                   <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg shadow-neutral-100 group-hover:scale-110 transition-transform">
                     <Upload size={32} className="text-neutral-400 group-hover:text-black transition-colors" />
                   </div>
                   <p className="text-neutral-400 font-medium">Tap to upload</p>
                 </>
               )}
             </div>
             
             <button 
               onClick={startAnalysis}
               disabled={!image}
               className="w-full py-4 bg-black text-white rounded-2xl font-bold shadow-xl shadow-black/10 disabled:opacity-50 disabled:shadow-none hover:scale-[1.02] transition-all"
             >
               Start Analysis
             </button>
           </div>
         ) : (
           <div className="text-center space-y-6">
             <div className="relative w-24 h-24 mx-auto">
               <div className="absolute inset-0 border-4 border-neutral-100 rounded-full"></div>
               <div className="absolute inset-0 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
             </div>
             <div>
               <h3 className="text-xl font-bold text-neutral-900 mb-2">Analyzing...</h3>
               <p className="text-neutral-400 text-sm">Gemini is studying your photo</p>
             </div>
           </div>
         )}
      </div>
      <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
    </div>
  );
};

export default UploadFlow;
