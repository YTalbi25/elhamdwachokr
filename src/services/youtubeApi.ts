export interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
  channelTitle: string;
  duration?: string;
  viewCount?: string;
  likeCount?: string;
  isShort?: boolean;
}

export interface ChannelStats {
  id: string;
  title: string;
  handle: string;
  subscriberCount: string;
  videoCount: string;
  viewCount: string;
  avatarUrl: string;
  bannerUrl?: string;
  description: string;
}

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY || '';
const CHANNEL_HANDLE = 'elhamdwachokr';
const CHANNEL_NAME = 'الحمد والشكر';

// Fallback curated videos for @elhamdwachokr when API key is missing or quota exceeded
export const DEMO_VIDEOS: YouTubeVideo[] = [
  {
    id: 'lF426e_G23s',
    title: 'سورة الكهف كاملة - تلاوة خاشعة تريح القلوب | قناة الحمد والشكر',
    description: 'تلاوة عذبة وسرة الكهف كاملة بصوت خاشع ومؤثر. نور ما بين الجمعتين. لا تنسوا الاشتراك في القناة وتفعيل الجرس.',
    thumbnail: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-02-10T10:00:00Z',
    channelTitle: CHANNEL_NAME,
    viewCount: '154,200',
    likeCount: '12,400',
    duration: '28:45',
    isShort: false
  },
  {
    id: 'Y3A08_y-ZgY',
    title: 'سورة يس تلاوة تريح النفس وجلب الرزق والسكينة | الحمد والشكر',
    description: 'سورة يس المباركة كاملة، قلب القرآن الكريم، استمع إليها بنية الفرج ورقاء الروح والتوفيق.',
    thumbnail: 'https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-02-08T14:30:00Z',
    channelTitle: CHANNEL_NAME,
    viewCount: '98,500',
    likeCount: '8,900',
    duration: '22:15',
    isShort: false
  },
  {
    id: 'a9e_v38pUaY',
    title: 'سورة الملك قبل النوم - المنجية من عذاب القبر | الحمد والشكر',
    description: 'استمع لسورة الملك قبل نومك لتعصمك وتكون لك شيعاً ونوراً في القبر. تلاوة هادئة جداً.',
    thumbnail: 'https://images.unsplash.com/photo-1542816417-0983cbe82752?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-02-05T20:00:00Z',
    channelTitle: CHANNEL_NAME,
    viewCount: '210,000',
    likeCount: '18,300',
    duration: '11:40',
    isShort: false
  },
  {
    id: '4W0uX8sD7aQ',
    title: 'سورة الرحمن - فبأي آلاء ربكما تكذبان | القارئ يبكي لجمال الآيات',
    description: 'سورة الرحمن عروس القرآن تلاوة تفوق الوصف بالطمأنينة والخشوع.',
    thumbnail: 'https://images.unsplash.com/photo-1564121211835-e88c852648ab?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-01-28T16:00:00Z',
    channelTitle: CHANNEL_NAME,
    viewCount: '175,000',
    likeCount: '14,200',
    duration: '18:50',
    isShort: false
  },
  {
    id: '7vX3pZ21K0s',
    title: 'سورة مريم كاملة بصوت يبعث الطمأنينة والهدوء | قناة الحمد والشكر',
    description: 'تلاوة مبكية لسورة مريم المباركة. تدبر قصص الأنبياء ورحمة الله الواسعة.',
    thumbnail: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-01-20T12:00:00Z',
    channelTitle: CHANNEL_NAME,
    viewCount: '84,300',
    likeCount: '7,100',
    duration: '24:10',
    isShort: false
  },
  {
    id: '2B1N99_wX1o',
    title: 'سورة الواقعة لجلب الرزق والبركة في البيت | الحمد والشكر',
    description: 'اقرأ واستمع لسورة الواقعة يومياً لفتح أبواب الخير والبركة في حياتك.',
    thumbnail: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-01-15T09:15:00Z',
    channelTitle: CHANNEL_NAME,
    viewCount: '142,600',
    likeCount: '11,800',
    duration: '15:30',
    isShort: false
  },
  {
    id: '8m8f8a8x8q',
    title: 'تلاوة خاشعة من سورة البقرة - أواخر سورة البقرة تريح القلوب',
    description: 'خواتيم سورة البقرة كافية لمن قراهما في ليلة. تلاوة خاشعة من قناة الحمد والشكر.',
    thumbnail: 'https://images.unsplash.com/photo-1584286595398-a59f21d313f5?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-01-10T18:00:00Z',
    channelTitle: CHANNEL_NAME,
    viewCount: '310,000',
    likeCount: '25,000',
    duration: '08:45',
    isShort: false
  },
  {
    id: '9N1mX2zK4p',
    title: 'جزء عم كامل - تلاوة مباركة للأطفال والكبار لتحفيظ وتدبر القرآن الكريم',
    description: 'تلاوة جزء عم كاملاً بصوت واضح ومرتل لسهولة الحفظ والمراجعة.',
    thumbnail: 'https://images.unsplash.com/photo-1564121211835-e88c852648ab?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-01-02T11:00:00Z',
    channelTitle: CHANNEL_NAME,
    viewCount: '420,000',
    likeCount: '34,500',
    duration: '45:00',
    isShort: false
  }
];

export const DEMO_SHORTS: YouTubeVideo[] = [
  {
    id: 's_shorts_01',
    title: '﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾ ✨ #shorts #قرآن #الحمد_والشكر',
    description: 'آية كفيلة بإزالة كل هم وغم من قلبك. الحمد والشكر لله.',
    thumbnail: 'https://images.unsplash.com/photo-1542816417-0983cbe82752?auto=format&fit=crop&w=600&h=1066&q=80',
    publishedAt: '2026-02-12T08:00:00Z',
    channelTitle: CHANNEL_NAME,
    viewCount: '45.2 ألف',
    likeCount: '5.8 ألف',
    duration: '0:45',
    isShort: true
  },
  {
    id: 's_shorts_02',
    title: 'دعاء يوم الجمعة وسورة الكهف 🕌 #shorts #جمعة_مباركة',
    description: 'اللهم في يوم الجمعة اجعل لنا نصيباً من كل خير قسمته.',
    thumbnail: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=600&h=1066&q=80',
    publishedAt: '2026-02-07T07:30:00Z',
    channelTitle: CHANNEL_NAME,
    viewCount: '88.9 ألف',
    likeCount: '9.4 ألف',
    duration: '0:58',
    isShort: true
  },
  {
    id: 's_shorts_03',
    title: 'تلاوة بطلت العجب من سورة الحشر 🌿 #shorts #تلاوات',
    description: '﴿لَوْ أَنزَلْنَا هَٰذَا الْقُرْآنَ عَلَىٰ جَبَلٍ لَّرَأَيْتَهُ خَاشِعًا مُّتَصَدِّعًا مِّنْ خَشْيَةِ اللَّهِ﴾',
    thumbnail: 'https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&w=600&h=1066&q=80',
    publishedAt: '2026-02-01T15:20:00Z',
    channelTitle: CHANNEL_NAME,
    viewCount: '62.1 ألف',
    likeCount: '7.2 ألف',
    duration: '0:35',
    isShort: true
  },
  {
    id: 's_shorts_04',
    title: 'استمع لهذه الآية العظيمة قبل نومك 🌙 #shorts #استغفار',
    description: '﴿وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا﴾',
    thumbnail: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&h=1066&q=80',
    publishedAt: '2026-01-25T21:00:00Z',
    channelTitle: CHANNEL_NAME,
    viewCount: '105.4 ألف',
    likeCount: '14.1 ألف',
    duration: '0:50',
    isShort: true
  },
  {
    id: 's_shorts_05',
    title: 'سورة الفاتحة بدقة عالية وتجويد طيب 📖 #shorts #قرآن_كريم',
    description: 'أم الكتاب والشفاء التام. شارك الفائدة تؤجر.',
    thumbnail: 'https://images.unsplash.com/photo-1564121211835-e88c852648ab?auto=format&fit=crop&w=600&h=1066&q=80',
    publishedAt: '2026-01-18T10:10:00Z',
    channelTitle: CHANNEL_NAME,
    viewCount: '78.0 ألف',
    likeCount: '8.9 ألف',
    duration: '0:40',
    isShort: true
  }
];

export const DEMO_CHANNEL_STATS: ChannelStats = {
  id: 'UC_elhamdwachokr_demo_id',
  title: 'الحمد والشكر',
  handle: '@elhamdwachokr',
  subscriberCount: '48.5 ألف',
  videoCount: '184',
  viewCount: '2.4 مليون',
  avatarUrl: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=300&q=80',
  bannerUrl: 'https://images.unsplash.com/photo-1542816417-0983cbe82752?auto=format&fit=crop&w=1600&q=80',
  description: 'قناة الحمد والشكر هي مساحة مخصصة للاستماع إلى القرآن الكريم وتدبر آياته، ونشر التلاوات الخاشعة التي تبعث السكينة والطمأنينة في القلوب.'
};

/**
 * Fetch Channel Statistics for @elhamdwachokr
 */
export async function fetchChannelStats(): Promise<ChannelStats> {
  if (!API_KEY) {
    console.info('YouTube API key not configured in VITE_YOUTUBE_API_KEY. Using channel stats fallback data.');
    return DEMO_CHANNEL_STATS;
  }

  const cacheKey = `yt_channel_stats_${CHANNEL_HANDLE}`;
  const cached = localStorage.getItem(cacheKey);
  if (cached) {
    try {
      const { data, timestamp } = JSON.parse(cached);
      // 1 hour cache
      if (Date.now() - timestamp < 3600 * 1000) {
        return data;
      }
    } catch {
      // ignore parse error
    }
  }

  try {
    // Try fetching by handle
    const handleUrl = `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics,brandingSettings&forHandle=${CHANNEL_HANDLE}&key=${API_KEY}`;
    let response = await fetch(handleUrl);
    let json = await response.json();

    let channel = json.items?.[0];

    // Fallback search if forHandle returns empty or unsupported
    if (!channel) {
      const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=channel&q=${encodeURIComponent(CHANNEL_HANDLE)}&key=${API_KEY}`;
      const searchRes = await fetch(searchUrl);
      const searchJson = await searchRes.json();
      const channelId = searchJson.items?.[0]?.id?.channelId;

      if (channelId) {
        const idUrl = `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics,brandingSettings&id=${channelId}&key=${API_KEY}`;
        const idRes = await fetch(idUrl);
        const idJson = await idRes.json();
        channel = idJson.items?.[0];
      }
    }

    if (!channel) {
      return DEMO_CHANNEL_STATS;
    }

    const stats = channel.statistics || {};
    const snippet = channel.snippet || {};
    const branding = channel.brandingSettings || {};

    const formattedStats: ChannelStats = {
      id: channel.id,
      title: snippet.title || CHANNEL_NAME,
      handle: `@${CHANNEL_HANDLE}`,
      subscriberCount: formatNumberArabic(stats.subscriberCount) || DEMO_CHANNEL_STATS.subscriberCount,
      videoCount: formatNumberArabic(stats.videoCount) || DEMO_CHANNEL_STATS.videoCount,
      viewCount: formatNumberArabic(stats.viewCount) || DEMO_CHANNEL_STATS.viewCount,
      avatarUrl: snippet.thumbnails?.high?.url || snippet.thumbnails?.medium?.url || DEMO_CHANNEL_STATS.avatarUrl,
      bannerUrl: branding.image?.bannerExternalUrl || DEMO_CHANNEL_STATS.bannerUrl,
      description: snippet.description || DEMO_CHANNEL_STATS.description,
    };

    localStorage.setItem(cacheKey, JSON.stringify({ data: formattedStats, timestamp: Date.now() }));
    return formattedStats;
  } catch (error) {
    console.error('Failed to fetch YouTube channel stats:', error);
    return DEMO_CHANNEL_STATS;
  }
}

/**
 * Fetch Channel Videos
 */
export async function fetchChannelVideos(options?: {
  searchQuery?: string;
  maxResults?: number;
  isShorts?: boolean;
}): Promise<YouTubeVideo[]> {
  const { searchQuery = '', maxResults = 12, isShorts = false } = options || {};

  if (!API_KEY) {
    let list = isShorts ? [...DEMO_SHORTS] : [...DEMO_VIDEOS];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(v => 
        v.title.toLowerCase().includes(q) || 
        v.description.toLowerCase().includes(q)
      );
    }
    return list.slice(0, maxResults);
  }

  const cacheKey = `yt_videos_${isShorts ? 'shorts' : 'regular'}_${searchQuery}_${maxResults}`;
  const cached = localStorage.getItem(cacheKey);
  if (cached) {
    try {
      const { data, timestamp } = JSON.parse(cached);
      if (Date.now() - timestamp < 1800 * 1000) { // 30 min cache
        return data;
      }
    } catch {
      // parse fail
    }
  }

  try {
    // 1. Get channel ID first or use handle search
    let channelStats = await fetchChannelStats();
    let channelId = channelStats.id;

    let queryParam = searchQuery ? `${searchQuery} ${isShorts ? '#shorts' : ''}` : (isShorts ? '#shorts' : '');

    let searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&order=date&type=video&maxResults=${maxResults}&q=${encodeURIComponent(queryParam)}&key=${API_KEY}`;
    
    // If channelId is demo or missing, search globally with channel handle
    if (!channelId || channelId.includes('demo')) {
      searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&order=date&type=video&maxResults=${maxResults}&q=${encodeURIComponent(CHANNEL_HANDLE + ' ' + queryParam)}&key=${API_KEY}`;
    }

    const res = await fetch(searchUrl);
    const json = await res.json();

    if (!json.items || !Array.isArray(json.items) || json.items.length === 0) {
      let list = isShorts ? [...DEMO_SHORTS] : [...DEMO_VIDEOS];
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        list = list.filter(v => v.title.toLowerCase().includes(q) || v.description.toLowerCase().includes(q));
      }
      return list;
    }

    const videos: YouTubeVideo[] = json.items.map((item: any) => ({
      id: item.id?.videoId || item.id,
      title: item.snippet?.title || '',
      description: item.snippet?.description || '',
      thumbnail: item.snippet?.thumbnails?.high?.url || item.snippet?.thumbnails?.medium?.url || '',
      publishedAt: item.snippet?.publishedAt || new Date().toISOString(),
      channelTitle: item.snippet?.channelTitle || CHANNEL_NAME,
      isShort: isShorts || item.snippet?.title?.toLowerCase().includes('#shorts'),
    }));

    localStorage.setItem(cacheKey, JSON.stringify({ data: videos, timestamp: Date.now() }));
    return videos;
  } catch (error) {
    console.error('Error fetching YouTube videos:', error);
    let list = isShorts ? [...DEMO_SHORTS] : [...DEMO_VIDEOS];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(v => v.title.toLowerCase().includes(q) || v.description.toLowerCase().includes(q));
    }
    return list;
  }
}

/**
 * Helper to format raw numbers to readable Arabic strings
 */
export function formatNumberArabic(numStr?: string | number): string {
  if (!numStr) return '0';
  const num = typeof numStr === 'string' ? parseInt(numStr, 10) : numStr;
  if (isNaN(num)) return String(numStr);

  if (num >= 1_000_000) {
    return (num / 1_000_000).toFixed(1) + ' مليون';
  } else if (num >= 1_000) {
    return (num / 1_000).toFixed(1) + ' ألف';
  }
  return num.toLocaleString('ar-EG');
}

/**
 * Relative time in Arabic (e.g., "منذ 3 أيام")
 */
export function formatRelativeDateArabic(dateString: string): string {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) return 'اليوم';
    if (diffDays === 1) return 'أمس';
    if (diffDays === 2) return 'منذ يومين';
    if (diffDays <= 10) return `منذ ${diffDays} أيام`;
    if (diffDays <= 30) return `منذ ${Math.floor(diffDays / 7)} أسابيع`;
    if (diffDays <= 365) return `منذ ${Math.floor(diffDays / 30)} أشهر`;
    return `منذ ${Math.floor(diffDays / 365)} سنة`;
  } catch {
    return 'مؤخراً';
  }
}
