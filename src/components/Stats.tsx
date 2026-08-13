import React from 'react';
import { Users, Eye, Video, Award, HeartHandshake } from 'lucide-react';
import { ChannelStats } from '../services/youtubeApi';

interface StatsProps {
  stats: ChannelStats;
  theme?: 'dark' | 'light';
}

export const Stats: React.FC<StatsProps> = ({ stats, theme = 'dark' }) => {
  const isDark = theme === 'dark';

  const statItems = [
    {
      label: 'عدد المشتركين',
      value: stats.subscriberCount,
      icon: Users,
      color: 'from-amber-500 to-amber-600',
      textColor: 'text-amber-500',
    },
    {
      label: 'إجمالي المشاهدات',
      value: stats.viewCount,
      icon: Eye,
      color: 'from-emerald-500 to-emerald-600',
      textColor: 'text-emerald-400',
    },
    {
      label: 'عدد الفيديوهات',
      value: stats.videoCount,
      icon: Video,
      color: 'from-amber-400 to-yellow-600',
      textColor: 'text-amber-400',
    },
  ];

  return (
    <section className="my-10">
      <div
        className={`p-6 sm:p-8 rounded-3xl border shadow-xl relative overflow-hidden backdrop-blur-md ${
          isDark
            ? 'bg-emerald-950/40 border-amber-500/20 text-slate-100'
            : 'bg-white/90 border-emerald-800/10 text-slate-800'
        }`}
      >
        {/* Subtle Background Accent */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-amber-500/10 pb-6">
          <div className="flex items-center gap-4">
            {stats.avatarUrl && (
              <img
                src={stats.avatarUrl}
                alt={stats.title}
                className="w-16 h-16 rounded-full border-2 border-amber-500 shadow-md object-cover"
              />
            )}
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-2xl font-bold font-quran text-amber-500">
                  إحصائيات القناة الرسمية
                </h3>
                <Award className="w-5 h-5 text-amber-500" />
              </div>
              <p className="text-xs sm:text-sm opacity-80 font-ui mt-0.5">
                {stats.handle} — قناة القرآن الكريم والاذكار
              </p>
            </div>
          </div>

          <a
            href="https://www.youtube.com/@elhamdwachokr"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white shadow-lg shadow-red-600/20 transition-all"
          >
            <HeartHandshake className="w-4 h-4" />
            الانضمام لمجتمع القناة
          </a>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {statItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className={`p-5 rounded-2xl border flex items-center gap-4 transition-all hover:scale-[1.02] ${
                  isDark
                    ? 'bg-slate-900/60 border-amber-500/15'
                    : 'bg-slate-50 border-slate-200 shadow-sm'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} text-slate-950 flex items-center justify-center shadow-md shrink-0`}
                >
                  <Icon className="w-6 h-6" />
                </div>

                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold font-mono tracking-tight text-amber-400">
                    {item.value}
                  </div>
                  <div className="text-xs font-medium opacity-75 font-ui mt-0.5">
                    {item.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
