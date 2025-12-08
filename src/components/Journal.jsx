import React from 'react';
import { Camera } from 'lucide-react';

const Journal = ({ posts = [] }) => {
  const formatDate = (value) => {
    if (!value) return '';
    try {
      return new Date(value).toLocaleDateString();
    } catch {
      return '';
    }
  };

  return (
    <div className="px-6 pt-4 pb-32 animate-in fade-in duration-500">
      <h2 className="text-3xl font-bold text-neutral-900 mb-6">Journal</h2>
      
      {posts.length === 0 ? (
        <div className="text-center py-20 bg-neutral-50 rounded-[2rem] border border-neutral-100 border-dashed">
          <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4 text-neutral-400">
            <Camera size={24} />
          </div>
          <p className="text-neutral-500 font-medium">还没有拍摄记录</p>
          <p className="text-neutral-400 text-sm mt-1">去完成今天的第一个挑战吧！</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-[2rem] overflow-hidden shadow-lg shadow-neutral-100 border border-neutral-100 group">
              <div className="aspect-video relative overflow-hidden">
                 <img src={post.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                 <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-black text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                   {post.aiScore} 分
                 </div>
              </div>
              <div className="p-5">
               <div className="flex justify-between items-center mb-3">
                   <div className="text-xs font-bold text-neutral-400 uppercase">{post.themeTitle || "Daily Challenge"}</div>
                   <div className="text-xs text-neutral-400">{formatDate(post.createdAt)}</div>
                </div>
                <p className="text-neutral-700 text-sm leading-relaxed">
                   "{post.aiComment}"
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Journal;
