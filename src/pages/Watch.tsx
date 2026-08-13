import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { YouTubeVideo, DEMO_VIDEOS, fetchChannelVideos } from '../services/youtubeApi';
import { VideoCard } from '../components/VideoCard';
import { Youtube, Share2, ArrowRight, Sparkles, ExternalLink } from 'lucide-react';

interface WatchProps {
  onPlayVideo: (video: YouTubeVideo) => void;
  theme: 'dark' | 'light';
}

export const Watch: React.FC<WatchProps> = ({ onPlayVideo, theme }) => {
  const { videoId } = useParams<{ videoId: string }>();
  const [currentVideo, setCurrentVideo] = useState<YouTubeVideo | null>(null);
  const [relatedVideos, setRelatedVideos] = useState<YouTubeVideo[]>([]);
  const isDark = theme === 'dark';

  useEffect(() => {
    if (videoId) {
      // Find in demo or construct basic video record
      const found = DEMO_VIDEOS.find((v) => v.id === videoId);
      if (found) {
        setCurrentVideo(found);
      } else {
        setCurrentVideo({
          id: videoId,
          title: 'تلاوة مباركة من قناة الحمد والشكر',
          description: 'استمع لهذه التلاوة المباركة من القناة الرسمية.',
          thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
          publishedAt: new Date().toISOString(),
          channelTitle: 'الحمد والشكر',
        });
      }

      // Load related
      fetchChannelVideos({ maxResults: 6 }).then((vids) => {
        setRelatedVideos(vids.filter((v) => v.id !== videoId));
      });
    }
  }, [videoId]);

  if (!videoId) return null;

  const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;

  const handleShare = async () => {
    if (navigator.share && currentVideo) {
      try {
        await navigator.share({
          title: currentVideo.title,
          url: window.location.href,
        });
      } catch {}
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('تم نسخ رابط الصفحة بنجاح!');
    }
  };

  return (
    <div className="space-y-8">
      {/* Back Link */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 transition-all"
      >
        <ArrowRight className="w-4 h-4" />
        العودة إلى الصفحة الرئيسية
      </Link>

      {/* Main Player Box */}
      <div
        className={`rounded-3xl overflow-hidden border shadow-2xl ${
          isDark
            ? 'bg-slate-900 border-amber-500/20 text-slate-100'
            : 'bg-white border-slate-200 text-slate-800'
        }`}
      >
        <div className="relative aspect-video w-full bg-black">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
            title={currentVideo?.title || 'YouTube Player'}
            className="absolute inset-0 w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold font-quran text-amber-400">
                {currentVideo?.title}
              </h1>
              <p className="text-xs opacity-75 font-ui mt-1">
                قناة الحمد والشكر (@elhamdwachokr)
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border border-amber-500/30 hover:bg-amber-500/10 text-amber-400 cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                مشاركة
              </button>

              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-red-600 hover:bg-red-700 text-white"
              >
                <Youtube className="w-4 h-4" />
                يوتيوب
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {currentVideo?.description && (
            <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/15 text-sm leading-relaxed font-ui whitespace-pre-line opacity-90">
              {currentVideo.description}
            </div>
          )}
        </div>
      </div>

      {/* Related Videos */}
      {relatedVideos.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-2xl font-bold font-quran text-amber-400 flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            فيديوهات أخرى قد تهمك
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedVideos.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                onPlay={onPlayVideo}
                theme={theme}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
