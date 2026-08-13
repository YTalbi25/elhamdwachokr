import React from 'react';
import { ShortsSection } from '../components/ShortsSection';
import { YouTubeVideo } from '../services/youtubeApi';
import { Zap } from 'lucide-react';

interface ShortsPageProps {
  shorts: YouTubeVideo[];
  loading: boolean;
  onPlayShort: (video: YouTubeVideo) => void;
  theme: 'dark' | 'light';
}

export const Shorts: React.FC<ShortsPageProps> = ({
  shorts,
  loading,
  onPlayShort,
  theme,
}) => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border border-amber-500/20 text-center space-y-3 relative overflow-hidden">
        <div className="islamic-pattern absolute inset-0 opacity-20 pointer-events-none" />
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-600/10 border border-red-500/30 text-red-400 text-xs font-bold">
          <Zap className="w-4 h-4 fill-current" />
          مقاطع قصيرة
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-quran text-amber-400">
          YouTube Shorts - مقاطع عمودية
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-ui">
          مقاطع قصيرة خفيفة من السور والآيات لتغذية روحك بالطمأنينة على مدار اليوم.
        </p>
      </div>

      <ShortsSection
        shorts={shorts}
        loading={loading}
        onPlayShort={onPlayShort}
        theme={theme}
      />
    </div>
  );
};
