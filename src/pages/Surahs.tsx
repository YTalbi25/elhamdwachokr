import React from 'react';
import { SurahGrid } from '../components/SurahGrid';
import { VideoGrid } from '../components/VideoGrid';
import { YouTubeVideo } from '../services/youtubeApi';
import { BookOpen, Sparkles, RefreshCw } from 'lucide-react';

interface SurahsPageProps {
  videos: YouTubeVideo[];
  loading: boolean;
  selectedSurah: string | null;
  onSelectSurah: (surahName: string) => void;
  onClearSurah: () => void;
  onPlayVideo: (video: YouTubeVideo) => void;
  theme: 'dark' | 'light';
}

export const Surahs: React.FC<SurahsPageProps> = ({
  videos,
  loading,
  selectedSurah,
  onSelectSurah,
  onClearSurah,
  onPlayVideo,
  theme,
}) => {
  return (
    <div className="space-y-10">
      {/* Page Header */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border border-amber-500/20 text-center space-y-3 relative overflow-hidden">
        <div className="islamic-pattern absolute inset-0 opacity-20 pointer-events-none" />
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold">
          <BookOpen className="w-4 h-4" />
          المصحف الشريف
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-quran text-amber-400">
          سور القرآن الكريم (114 سورة)
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-ui">
          اختر أي سورة للاستماع إلى تلاواتها المسجلة من قناة الحمد والشكر.
        </p>
      </div>

      {/* Selected Surah Videos Result if selected */}
      {selectedSurah && (
        <div className="p-6 rounded-3xl bg-amber-500/10 border border-amber-500/30 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h2 className="text-xl font-bold font-quran text-amber-400">
                فيديوهات وتلاوات: {selectedSurah}
              </h2>
            </div>

            <button
              onClick={onClearSurah}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              عرض جميع السور
            </button>
          </div>

          <VideoGrid
            videos={videos}
            loading={loading}
            title=""
            selectedFilter={selectedSurah}
            onClearFilter={onClearSurah}
            onPlayVideo={onPlayVideo}
            theme={theme}
          />
        </div>
      )}

      {/* Complete 114 Surahs Grid */}
      <SurahGrid
        onSelectSurah={onSelectSurah}
        selectedSurah={selectedSurah}
        theme={theme}
      />
    </div>
  );
};
