import React, { useEffect } from 'react';
import { X, ExternalLink, Share2, Youtube, Sparkles } from 'lucide-react';
import { YouTubeVideo } from '../services/youtubeApi';

interface VideoPlayerProps {
  video: YouTubeVideo | null;
  onClose: () => void;
  theme?: 'dark' | 'light';
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ video, onClose, theme = 'dark' }) => {
  const isDark = theme === 'dark';

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!video) return null;

  const youtubeUrl = `https://www.youtube.com/watch?v=${video.id}`;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: video.title,
          text: `شاهد تلاوة القرآن الكريم من قناة الحمد والشكر: ${video.title}`,
          url: youtubeUrl,
        });
      } catch {
        // User cancelled share
      }
    } else {
      navigator.clipboard.writeText(youtubeUrl);
      alert('تم نسخ رابط الفيديو بنجاح!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in">
      <div
        className={`relative w-full max-w-4xl rounded-3xl overflow-hidden border shadow-2xl transition-all ${
          isDark
            ? 'bg-slate-900 border-amber-500/30 text-slate-100'
            : 'bg-white border-emerald-900/10 text-slate-800'
        }`}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-amber-500/10 bg-emerald-950/20">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-500 animate-pulse" />
            <span className="font-quran text-lg text-amber-500 font-bold">
              مشغل القناة | الحمد والشكر
            </span>
          </div>

          <button
            onClick={onClose}
            className={`p-2 rounded-full transition-colors cursor-pointer ${
              isDark ? 'hover:bg-slate-800 text-slate-400 hover:text-white' : 'hover:bg-slate-100 text-slate-600'
            }`}
            aria-label="إغلاق المشغل"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* 16:9 Iframe Container */}
        <div className="relative w-full aspect-video bg-black">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
            title={video.title}
            className="absolute inset-0 w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Video Info Footer */}
        <div className="p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold font-quran text-amber-500 leading-snug">
                {video.title}
              </h2>
              <div className="flex items-center gap-4 text-xs opacity-75 mt-1">
                <span>قناة الحمد والشكر</span>
                {video.viewCount && <span>• {video.viewCount} مشاهدة</span>}
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border border-amber-500/30 hover:bg-amber-500/10 transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4 text-amber-500" />
                مشاركة
              </button>

              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-red-600 hover:bg-red-700 text-white transition-colors"
              >
                <Youtube className="w-4 h-4" />
                فتح في YouTube
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {video.description && (
            <div className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed max-h-32 overflow-y-auto ${
              isDark ? 'bg-emerald-950/30 border border-emerald-900/40 text-slate-300' : 'bg-slate-50 border border-slate-200 text-slate-700'
            }`}>
              <p className="whitespace-pre-line">{video.description}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
