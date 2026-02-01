import React, { useRef, useState } from 'react';
import { Camera, Sparkles, RefreshCw, ImagePlus, X, Check, Loader2 } from 'lucide-react';
import { getTodayTheme, LIFE_THEMES } from '../constants/themes';

const TodayView = ({ onPhotoSaved, todayEntry }) => {
  const [theme] = useState(() => getTodayTheme());
  const [image, setImage] = useState(null);
  const [caption, setCaption] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [showPromptHelper, setShowPromptHelper] = useState(false);
  const fileInputRef = useRef(null);

  const today = new Date();
  const dateStr = today.toLocaleDateString('zh-CN', { 
    month: 'long', 
    day: 'numeric',
    weekday: 'long'
  });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert("图片太大了，请选择10MB以内的图片");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    if (!image) return;
    setIsUploading(true);
    
    // 模拟保存延迟
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const entry = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      image,
      caption,
      theme: theme.title,
      category: theme.category,
      createdAt: new Date().toISOString(),
      date: today.toISOString().split('T')[0],
    };
    
    onPhotoSaved(entry);
    setImage(null);
    setCaption('');
    setIsUploading(false);
  };

  const handleCancel = () => {
    setImage(null);
    setCaption('');
  };

  // 如果今天已经打卡
  if (todayEntry) {
    return (
      <div className="px-5 pb-32 pt-6">
        <div className="mb-6">
          <p className="text-sm text-neutral-400 font-medium">{dateStr}</p>
          <h1 className="text-2xl font-bold text-neutral-900 mt-1">今日已打卡</h1>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-neutral-100">
          <div className="aspect-square relative">
            <img 
              src={todayEntry.image} 
              alt="今日照片"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-neutral-700">
              {todayEntry.category}
            </div>
          </div>
          <div className="p-5">
            <h3 className="font-semibold text-neutral-900 mb-2">{todayEntry.theme}</h3>
            {todayEntry.caption && (
              <p className="text-neutral-600 text-sm">{todayEntry.caption}</p>
            )}
          </div>
        </div>

        <div className="mt-6 p-5 bg-amber-50 rounded-2xl border border-amber-100">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h4 className="font-semibold text-amber-900 text-sm">明日预告</h4>
              <p className="text-amber-700 text-sm mt-1">
                {LIFE_THEMES[(LIFE_THEMES.indexOf(theme) + 1) % LIFE_THEMES.length].title}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 上传照片界面
  if (image) {
    return (
      <div className="fixed inset-0 z-50 bg-neutral-50 flex flex-col">
        <div className="flex justify-between items-center p-4 border-b border-neutral-100 bg-white">
          <button 
            onClick={handleCancel} 
            className="p-2 text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <span className="font-semibold text-neutral-900">新记录</span>
          <button 
            onClick={handleSave}
            disabled={isUploading}
            className="p-2 text-amber-600 hover:text-amber-700 transition-colors disabled:opacity-50"
          >
            {isUploading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Check className="w-5 h-5" />
            )}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="aspect-square bg-neutral-100">
            <img src={image} alt="预览" className="w-full h-full object-cover" />
          </div>
          
          <div className="p-5 space-y-4">
            <div className="flex items-center gap-2 text-sm text-neutral-500">
              <span className="px-2 py-1 bg-neutral-100 rounded-full">{theme.category}</span>
              <span>{theme.title}</span>
            </div>
            
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="写点什么... (可选)"
              className="w-full p-4 bg-white border border-neutral-200 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
              rows={3}
            />
          </div>
        </div>
      </div>
    );
  }

  // 今日主题界面
  return (
    <div className="px-5 pb-32 pt-6">
      {/* 日期和问候 */}
      <div className="mb-6">
        <p className="text-sm text-neutral-400 font-medium">{dateStr}</p>
        <h1 className="text-2xl font-bold text-neutral-900 mt-1">今日主题</h1>
      </div>

      {/* 主题卡片 */}
      <div className="bg-white rounded-3xl p-6 shadow-lg border border-neutral-100 mb-6">
        <div className="flex items-start justify-between mb-4">
          <span className="px-3 py-1 bg-amber-50 text-amber-700 text-xs font-semibold rounded-full">
            {theme.category}
          </span>
        </div>
        
        <h2 className="text-xl font-bold text-neutral-900 mb-3">{theme.title}</h2>
        <p className="text-neutral-600 text-sm leading-relaxed mb-4">{theme.description}</p>
        
        <div className="p-4 bg-neutral-50 rounded-xl">
          <p className="text-neutral-500 text-sm italic">"{theme.prompt}"</p>
        </div>
      </div>

      {/* 拍摄建议 */}
      <button
        onClick={() => setShowPromptHelper(!showPromptHelper)}
        className="w-full mb-6 p-4 bg-white rounded-2xl border border-neutral-100 flex items-center justify-between group hover:border-neutral-200 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-blue-500" />
          </div>
          <span className="font-medium text-neutral-700">拍摄小建议</span>
        </div>
        <RefreshCw className={`w-4 h-4 text-neutral-400 transition-transform ${showPromptHelper ? 'rotate-180' : ''}`} />
      </button>

      {showPromptHelper && (
        <div className="mb-6 p-5 bg-blue-50 rounded-2xl border border-blue-100 animate-in slide-in-from-top-2 duration-300">
          <ul className="space-y-3 text-sm text-blue-800">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 shrink-0" />
              不需要完美构图，真实最重要
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 shrink-0" />
              尝试不同角度，蹲下或抬头看看
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 shrink-0" />
              自然光通常是最好的光线
            </li>
          </ul>
        </div>
      )}

      {/* 上传按钮 */}
      <button
        onClick={() => fileInputRef.current?.click()}
        className="w-full py-4 bg-neutral-900 text-white rounded-2xl font-semibold flex items-center justify-center gap-2 hover:bg-neutral-800 active:scale-[0.98] transition-all shadow-lg"
      >
        <Camera className="w-5 h-5" />
        开始记录
      </button>

      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
      />

      {/* 底部提示 */}
      <p className="text-center text-neutral-400 text-xs mt-4">
        点击上方按钮拍照或从相册选择
      </p>
    </div>
  );
};

export default TodayView;
