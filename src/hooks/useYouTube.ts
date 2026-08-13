import { useState, useEffect, useCallback } from 'react';
import { 
  fetchChannelStats, 
  fetchChannelVideos, 
  ChannelStats, 
  YouTubeVideo, 
  DEMO_CHANNEL_STATS 
} from '../services/youtubeApi';

export function useYouTube() {
  const [stats, setStats] = useState<ChannelStats>(DEMO_CHANNEL_STATS);
  const [videos, setVideos] = useState<YouTubeVideo[]>([]);
  const [shorts, setShorts] = useState<YouTubeVideo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSurah, setSelectedSurah] = useState<string | null>(null);

  const loadChannelData = useCallback(async (query: string = '') => {
    setLoading(true);
    setError(null);
    try {
      const [channelStats, videoList, shortsList] = await Promise.all([
        fetchChannelStats(),
        fetchChannelVideos({ searchQuery: query, maxResults: 16 }),
        fetchChannelVideos({ searchQuery: query, maxResults: 8, isShorts: true }),
      ]);

      setStats(channelStats);
      setVideos(videoList);
      setShorts(shortsList);
    } catch (err: any) {
      console.error('Failed to load YouTube channel data:', err);
      setError('تعذر تحميل الفيديوهات حاليًا. يرجى التحقق من الاتصال وإعادة المحاولة.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadChannelData(searchQuery);
  }, [searchQuery, loadChannelData]);

  const searchBySurah = useCallback((surahNameAr: string) => {
    setSelectedSurah(surahNameAr);
    setSearchQuery(surahNameAr);
  }, []);

  const clearSurahFilter = useCallback(() => {
    setSelectedSurah(null);
    setSearchQuery('');
  }, []);

  return {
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
    refetch: () => loadChannelData(searchQuery),
  };
}
