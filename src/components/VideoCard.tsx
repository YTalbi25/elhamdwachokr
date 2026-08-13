import React from 'react';
import { Play, Youtube, Clock, Eye } from 'lucide-react';
import { YouTubeVideo, formatRelativeDateArabic } from '../services/youtubeApi';

interface VideoCardProps {
  video: YouTubeVideo;
  onPlay: (video: YouTubeVideo) => void;
  theme?: 'dark' | 'light';
  isShort?: boolean;
}

export const VideoCard: React.FC<VideoCardProps> = ({ video, onPlay, theme = 'dark', isShort = false }) => {
  const isDark = theme === 'dark';
  const youtubeUrl = `https://www.youtube.com/watch?v=${video.id}`;

  if (isShort) {
    return (
      <div
        className={`group relative rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
          isDark
            ? 'bg-emerald-950/40 border-amber-500/15 hover:border-amber-500/40 hover:shadow-amber-500/10'
            : 'bg-white border-emerald-900/10 hover:border-emerald-700/30 hover:shadow-emerald-900/10'
        }`}
      >
        {/* Short Thumbnail (Vertical 9:16) */}
        <div
          onClick={() => onPlay(video)}
          className="relative aspect-[9/16] w-full overflow-hidden bg-slate-950 cursor-pointer"
        >
          <img
            src={video.thumbnail}
            alt={video.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

          {/* Top Badge */}
          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-red-600/90 text-white backdrop-blur-md flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            Shorts
          </div>

          {/* Center Play Icon Hover */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-[2px]">
            <div className="w-12 h-12 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
              <Play className="w-6 h-6 fill-current ml-0.5" />
            </div>
          </div>

          {/* Bottom Title & Stats */}
          <div className="absolute bottom-0 inset-x-0 p-3 space-y-1 text-white">
            <h4 className="text-xs font-bold line-clamp-2 leading-snug font-quran text-amber-200">
              {video.title}
            </h4>

            <div className="flex items-center justify-between text-[10px] text-slate-300 pt-1">
              {video.viewCount && <span>{video.viewCount} مشاهدة</span>}
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-amber-400 hover:text-amber-300 flex items-center gap-1"
              >
                <Youtube className="w-3 h-3 text-red-500" />
                فتح
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`group relative rounded-2xl overflow-hidden border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${
        isDark
          ? 'bg-slate-900/80 border-amber-500/15 hover:border-amber-500/40 hover:shadow-amber-500/10'
          : 'bg-white border-emerald-900/10 hover:border-emerald-700/30 hover:shadow-emerald-900/10'
      }`}
    >
      {/* Thumbnail Container */}
      <div
        onClick={() => onPlay(video)}
        className="relative aspect-video w-full overflow-hidden bg-slate-950 cursor-pointer"
      >
        <img
          src={video.thumbnail}
          alt={video.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

        {/* Play Icon Badge */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-amber-500/90 text-slate-950 flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:bg-amber-400 transition-all">
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </div>
        </div>

        {video.duration && (
          <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-slate-950/80 text-amber-300 backdrop-blur-sm border border-amber-500/20">
            {video.duration}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <h3
            onClick={() => onPlay(video)}
            className={`font-quran font-bold text-base sm:text-lg line-clamp-2 leading-relaxed cursor-pointer transition-colors ${
              isDark ? 'text-slate-100 group-hover:text-amber-400' : 'text-slate-900 group-hover:text-emerald-800'
            }`}
          >
            {video.title}
          </h3>

          <div className="flex items-center gap-2 text-xs opacity-75 mt-2">
            <Clock className="w-3.5 h-3.5 text-amber-500" />
            <span>{formatRelativeDateArabic(video.publishedAt)}</span>
            {video.viewCount && (
              <>
                <span>•</span>
                <Eye className="w-3.5 h-3.5 text-amber-500" />
                <span>{video.viewCount} مشاهدة</span>
              </>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-3 border-t border-amber-500/10 flex items-center justify-between gap-2">
          <button
            onClick={() => onPlay(video)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-amber-500/10 hover:bg-amber-500 text-amber-500 hover:text-slate-950 border border-amber-500/30 transition-all cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            تشغيل
          </button>

          <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
              isDark
                ? 'border-slate-800 bg-slate-800/50 hover:bg-red-600 hover:border-red-600 text-slate-300 hover:text-white'
                : 'border-slate-200 bg-slate-100 hover:bg-red-600 hover:border-red-600 text-slate-700 hover:text-white'
            }`}
          >
            <Youtube className="w-3.5 h-3.5 text-red-500 group-hover:text-white" />
            YouTube
          </a>
        </div>
      </div>
    </div>
  );
};
