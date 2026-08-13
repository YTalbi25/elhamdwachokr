import React, { useState } from 'react';
import { SearchBar } from '../components/SearchBar';
import { VideoGrid } from '../components/VideoGrid';
import { ErrorMessage } from '../components/ErrorMessage';
import { YouTubeVideo } from '../services/youtubeApi';
import { Film, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

interface VideosPageProps {
  videos: YouTubeVideo[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedSurah: string | null;
  onClearSurah: () => void;
  onPlayVideo: (video: YouTubeVideo) => void;
  onRetry: () => void;
  theme: 'dark' | 'light';
}

export const Videos: React.FC<VideosPageProps> = ({
  videos,
  loading,
  error,
  searchQuery,
  onSearchChange,
  selectedSurah,
  onClearSurah,
  onPlayVideo,
  onRetry,
  theme,
}) => {
  const [sortBy, setSortBy] = useState<'date' | 'title'>('date');

  const sortedVideos = [...videos].sort((a, b) => {
    if (sortBy === 'title') {
      return a.title.localeCompare(b.title, 'ar');
    }
    // Default by date
    return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
  });

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border border-amber-500/20 text-center space-y-3 relative overflow-hidden">
        <div className="islamic-pattern absolute inset-0 opacity-20 pointer-events-none" />
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold">
          <Film className="w-4 h-4" />
          مكتبة القناة
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-quran text-amber-400">
          فيديوهات وتلاوات القناة
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-ui">
          استمع وتصفح جميع التلاوات والمقاطع المسجلة لقناة الحمد والشكر.
        </p>
      </div>

      {/* Search Bar */}
      <SearchBar value={searchQuery} onChange={onSearchChange} theme={theme} />

      {/* Sort Controls */}
      <div className="flex items-center justify-between px-2">
        <div className="text-sm opacity-80 font-ui">
          إجمالي الفيديوهات المعروضة: <span className="font-bold text-amber-400 font-mono">{videos.length}</span>
        </div>

        <div className="flex items-center gap-2 text-xs sm:text-sm font-ui">
          <ArrowUpDown className="w-4 h-4 text-amber-500" />
          <span className="opacity-75 hidden sm:inline">ترتيب حسب:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'date' | 'title')}
            className="bg-slate-900 border border-amber-500/30 text-amber-300 rounded-xl px-3 py-1.5 outline-none cursor-pointer"
          >
            <option value="date">الأحدث أولاً</option>
            <option value="title">الاسم أبحديًا</option>
          </select>
        </div>
      </div>

      {error && <ErrorMessage message={error} onRetry={onRetry} theme={theme} />}

      {/* Video Grid */}
      <VideoGrid
        videos={sortedVideos}
        loading={loading}
        title={searchQuery ? `نتائج البحث عن: "${searchQuery}"` : 'جميع الفيديوهات'}
        selectedFilter={selectedSurah}
        onClearFilter={onClearSurah}
        onPlayVideo={onPlayVideo}
        theme={theme}
      />
    </div>
  );
};
