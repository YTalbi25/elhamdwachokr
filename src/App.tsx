import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { VideoPlayer } from './components/VideoPlayer';
import { Home } from './pages/Home';
import { Videos } from './pages/Videos';
import { Surahs } from './pages/Surahs';
import { Shorts } from './pages/Shorts';
import { AboutPage } from './pages/AboutPage';
import { Watch } from './pages/Watch';
import { useYouTube } from './hooks/useYouTube';
import { YouTubeVideo } from './services/youtubeApi';

function AppContent() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('app_theme');
    return (saved as 'dark' | 'light') || 'dark';
  });

  const [activeVideo, setActiveVideo] = useState<YouTubeVideo | null>(null);

  const {
    stats,
    videos,
    shorts,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    selectedSurah,
    searchBySurah,
    clearSurahFilter,
    refetch,
  } = useYouTube();

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('app_theme', next);
  };

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handlePlayVideo = (video: YouTubeVideo) => {
    setActiveVideo(video);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 font-ui flex flex-col justify-between ${
        theme === 'dark'
          ? 'bg-slate-950 text-slate-100'
          : 'bg-emerald-50/30 text-slate-900'
      }`}
    >
      {/* Sticky Navbar */}
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenSearch={() => {
          window.scrollTo({ top: 400, behavior: 'smooth' });
        }}
      />

      {/* Main Page Routes */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                videos={videos}
                shorts={shorts}
                stats={stats}
                loading={loading}
                error={error}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedSurah={selectedSurah}
                onSelectSurah={searchBySurah}
                onClearSurah={clearSurahFilter}
                onPlayVideo={handlePlayVideo}
                onRetry={refetch}
                theme={theme}
              />
            }
          />

          <Route
            path="/videos"
            element={
              <Videos
                videos={videos}
                loading={loading}
                error={error}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedSurah={selectedSurah}
                onClearSurah={clearSurahFilter}
                onPlayVideo={handlePlayVideo}
                onRetry={refetch}
                theme={theme}
              />
            }
          />

          <Route
            path="/surahs"
            element={
              <Surahs
                videos={videos}
                loading={loading}
                selectedSurah={selectedSurah}
                onSelectSurah={searchBySurah}
                onClearSurah={clearSurahFilter}
                onPlayVideo={handlePlayVideo}
                theme={theme}
              />
            }
          />

          <Route
            path="/shorts"
            element={
              <Shorts
                shorts={shorts}
                loading={loading}
                onPlayShort={handlePlayVideo}
                theme={theme}
              />
            }
          />

          <Route
            path="/about"
            element={<AboutPage stats={stats} theme={theme} />}
          />

          <Route
            path="/watch/:videoId"
            element={
              <Watch onPlayVideo={handlePlayVideo} theme={theme} />
            }
          />
        </Routes>
      </main>

      {/* Video Modal Player */}
      <VideoPlayer
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
        theme={theme}
      />

      {/* Footer */}
      <Footer theme={theme} />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
