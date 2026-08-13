import React from 'react';
import { About } from '../components/About';
import { Stats } from '../components/Stats';
import { ChannelStats } from '../services/youtubeApi';
import { Heart, Sparkles, Youtube, BookOpen, ShieldCheck } from 'lucide-react';

interface AboutPageProps {
  stats: ChannelStats;
  theme: 'dark' | 'light';
}

export const AboutPage: React.FC<AboutPageProps> = ({ stats, theme }) => {
  const isDark = theme === 'dark';

  return (
    <div className="space-y-10">
      {/* Page Banner */}
      <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border border-amber-500/20 text-center space-y-4 relative overflow-hidden">
        <div className="islamic-pattern absolute inset-0 opacity-20 pointer-events-none" />
        <div className="w-20 h-20 mx-auto rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
          <BookOpen className="w-10 h-10" />
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-quran text-amber-400">
          عن قناة الحمد والشكر
        </h1>
        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-ui">
          منصة إيمانية للاستماع والتدبر ونشر كلام الله عز وجل.
        </p>
      </div>

      {/* Main Mission */}
      <About theme={theme} />

      {/* Channel Stats Overview */}
      <Stats stats={stats} theme={theme} />

      {/* Channel Features */}
      <div
        className={`p-8 rounded-3xl border ${
          isDark
            ? 'bg-slate-900/60 border-amber-500/15 text-slate-200'
            : 'bg-white border-slate-200 text-slate-800 shadow-md'
        }`}
      >
        <h3 className="text-2xl font-bold font-quran text-amber-500 mb-6 text-center">
          مميزات المحتوى في القناة
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-amber-500/5 border border-amber-500/15 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="font-bold font-quran text-lg text-amber-300">
              تلاوات خاشعة عالية الجودة
            </h4>
            <p className="text-xs text-slate-300 font-ui leading-relaxed">
              تلاوات صوتية ممتازة بدقة وضوح عالية لراحة الأذن والقلب.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-amber-500/5 border border-amber-500/15 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="font-bold font-quran text-lg text-amber-300">
              تنوع السور والآيات
            </h4>
            <p className="text-xs text-slate-300 font-ui leading-relaxed">
              تغطية واسعة لسور القرآن الكريم الشريف والأدعية والأذكار.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-amber-500/5 border border-amber-500/15 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
              <Heart className="w-5 h-5" />
            </div>
            <h4 className="font-bold font-quran text-lg text-amber-300">
              مقاطع قصيرة وشورتس
            </h4>
            <p className="text-xs text-slate-300 font-ui leading-relaxed">
              تذكرة سريعة يومية بآيات تريح النفس وتبث الأمل في الحياة.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
