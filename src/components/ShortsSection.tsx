import React from 'react';
import { YouTubeVideo } from '../services/youtubeApi';
import { VideoCard } from './VideoCard';
import { Zap, Play } from 'lucide-react';
import { Loading } from './Loading';

interface ShortsSectionProps {
  shorts: YouTubeVideo[];
  loading?: boolean;
  onPlayShort: (video: YouTubeVideo) => void;
  theme?: 'dark' | 'light';
}

export const ShortsSection: React.FC<ShortsSectionProps> = ({
  shorts,
  loading = false,
  onPlayShort,
  theme = 'dark',
}) => {
  const isDark = theme === 'dark';

  if (loading) {
    return <Loading count={5} type="shorts" theme={theme} />;
  }

  return (
    <section className="my-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-red-600/10 text-red-500 border border-red-500/20">
            <Zap className="w-5 h-5 fill-current" />
          </span>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold font-quran text-amber-500">
              مقاطع شورتس القصيرة (YouTube Shorts)
            </h2>
            <p className="text-xs sm:text-sm opacity-75 font-ui">
              آيات قصيرة وتلاوات سريعة مفعمة بالهدوء والسكينة.
            </p>
          </div>
        </div>
      </div>

      {/* Shorts Grid / Mobile Scroll */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {shorts.map((short) => (
          <VideoCard
            key={short.id}
            video={short}
            onPlay={onPlayShort}
            theme={theme}
            isShort={true}
          />
        ))}
      </div>
    </section>
  );
};
