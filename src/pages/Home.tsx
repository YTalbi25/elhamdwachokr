import React, { useRef } from 'react';
import { Hero } from '../components/Hero';
import { SearchBar } from '../components/SearchBar';
import { Stats } from '../components/Stats';
import { VideoGrid } from '../components/VideoGrid';
import { ShortsSection } from '../components/ShortsSection';
import { SurahGrid } from '../components/SurahGrid';
import { About } from '../components/About';
import { ErrorMessage } from '../components/ErrorMessage';
import { YouTubeVideo, ChannelStats } from '../services/youtubeApi';

interface HomeProps {
  videos: YouTubeVideo[];
  shorts: YouTubeVideo[];
  stats: ChannelStats;
  loading: boolean;
  error: string | null;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedSurah: string | null;
  onSelectSurah: (surahName: string) => void;
  onClearSurah: () => void;
  onPlayVideo: (video: YouTubeVideo) => void;
  onRetry: () => void;
  theme: 'dark' | 'light';
}

export const Home: React.FC<HomeProps> = ({
  videos,
  shorts,
  stats,
  loading,
  error,
  searchQuery,
  onSearchChange,
  selectedSurah,
  onSelectSurah,
  onClearSurah,
  onPlayVideo,
  onRetry,
  theme,
}) => {
  const videoSectionRef = useRef<HTMLDivElement>(null);

  const handleWatchClick = () => {
    if (videoSectionRef.current) {
      videoSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-12">
      {/* Hero Header */}
      <Hero onWatchClick={handleWatchClick} theme={theme} />

      {/* Global Search Bar */}
      <SearchBar
        value={searchQuery}
        onChange={onSearchChange}
        theme={theme}
      />

      {/* Channel Stats Overview */}
      <Stats stats={stats} theme={theme} />

      {/* Error state if API fails */}
      {error && <ErrorMessage message={error} onRetry={onRetry} theme={theme} />}

      {/* Videos Section */}
      <div ref={videoSectionRef}>
        <VideoGrid
          videos={videos}
          loading={loading}
          title={searchQuery ? `نتائج البحث عن: "${searchQuery}"` : 'أحدث فيديوهات القناة'}
          subtitle="تلاوات مباركة متجددة من قناة الحمد والشكر."
          selectedFilter={selectedSurah}
          onClearFilter={onClearSurah}
          onPlayVideo={onPlayVideo}
          theme={theme}
        />
      </div>

      {/* Surahs Quick Navigation */}
      <SurahGrid
        onSelectSurah={(surahName) => {
          onSelectSurah(surahName);
          handleWatchClick();
        }}
        selectedSurah={selectedSurah}
        theme={theme}
      />

      {/* Shorts Section */}
      <ShortsSection
        shorts={shorts}
        loading={loading}
        onPlayShort={onPlayVideo}
        theme={theme}
      />

      {/* About Section */}
      <About theme={theme} />
    </div>
  );
};
