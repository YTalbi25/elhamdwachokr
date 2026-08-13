import React from 'react';
import { VideoCard } from './VideoCard';
import { YouTubeVideo } from '../services/youtubeApi';
import { Loading } from './Loading';
import { Film, Filter, X } from 'lucide-react';

interface VideoGridProps {
  videos: YouTubeVideo[];
  loading?: boolean;
  title?: string;
  subtitle?: string;
  selectedFilter?: string | null;
  onClearFilter?: () => void;
  onPlayVideo: (video: YouTubeVideo) => void;
  theme?: 'dark' | 'light';
  isShorts?: boolean;
}

export const VideoGrid: React.FC<VideoGridProps> = ({
  videos,
  loading = false,
  title = 'أحدث الفيديوهات',
  subtitle,
  selectedFilter,
  onClearFilter,
  onPlayVideo,
  theme = 'dark',
  isShorts = false,
}) => {
  const isDark = theme === 'dark';

  if (loading) {
    return <Loading count={isShorts ? 10 : 8} type={isShorts ? 'shorts' : 'grid'} theme={theme} />;
  }

  return (
    <section className="my-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
              <Film className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-quran text-amber-500">
              {title}
            </h2>
          </div>
          {subtitle && (
            <p className="text-sm opacity-75 mt-1 font-ui mr-9">{subtitle}</p>
          )}
        </div>

        {/* Active Filter Badge */}
        {selectedFilter && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-sm font-medium self-start sm:self-auto">
            <Filter className="w-4 h-4" />
            <span>تصفية: {selectedFilter}</span>
            {onClearFilter && (
              <button
                onClick={onClearFilter}
                className="p-1 hover:bg-amber-500/20 rounded-full transition-colors cursor-pointer"
                title="إزالة التصفية"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Videos List */}
      {videos.length === 0 ? (
        <div
          className={`p-12 text-center rounded-3xl border ${
            isDark ? 'bg-slate-900/40 border-amber-500/10 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
          }`}
        >
          <p className="text-lg font-quran mb-2">لم يتم العثور على فيديوهات مطابقة للبحث</p>
          <p className="text-sm opacity-75 mb-4">جرب البحث بكلمة مختلفة أو اختر سورة من قائمة السور.</p>
          {onClearFilter && (
            <button
              onClick={onClearFilter}
              className="px-6 py-2 rounded-xl text-sm font-medium bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors cursor-pointer"
            >
              عرض جميع الفيديوهات
            </button>
          )}
        </div>
      ) : (
        <div
          className={`grid gap-6 ${
            isShorts
              ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
          }`}
        >
          {videos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onPlay={onPlayVideo}
              theme={theme}
              isShort={isShorts}
            />
          ))}
        </div>
      )}
    </section>
  );
};
