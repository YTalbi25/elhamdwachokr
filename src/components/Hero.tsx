import React from 'react';
import { Play, Bell, BookOpen, Sparkles, Heart } from 'lucide-react';

interface HeroProps {
  onWatchClick?: () => void;
  theme?: 'dark' | 'light';
}

export const Hero: React.FC<HeroProps> = ({ onWatchClick, theme = 'dark' }) => {
  const isDark = theme === 'dark';

  return (
    <section className="relative my-6 rounded-3xl overflow-hidden border shadow-2xl transition-all">
      {/* Background Graphic & Pattern */}
      <div
        className={`absolute inset-0 islamic-pattern ${
          isDark
            ? 'bg-gradient-to-br from-emerald-950 via-slate-900 to-emerald-950/80'
            : 'bg-gradient-to-br from-emerald-900 via-emerald-800 to-slate-900'
        }`}
      />

      {/* Decorative Golden Glow Orbs */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 sm:py-16 lg:py-20 flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* Text Area */}
        <div className="flex-1 text-center md:text-right space-y-6">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-semibold backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>الموقع الرسمي لقناة @elhamdwachokr</span>
          </div>

          {/* Main Titles */}
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold font-quran tracking-wide text-amber-400 drop-shadow-md">
              الحمد والشكر
            </h1>
            <h2 className="text-xl sm:text-3xl font-bold font-quran text-slate-200 opacity-90">
              قناة القرآن الكريم
            </h2>
          </div>

          {/* Description */}
          <p className="text-base sm:text-lg text-slate-200/90 leading-relaxed font-ui max-w-2xl mx-auto md:mx-0">
            استمع إلى القرآن الكريم، وتدبر آياته، واجعل كتاب الله رفيقك في كل وقت.
          </p>

          {/* Buttons */}
          <div className="pt-4 flex flex-wrap items-center justify-center md:justify-start gap-4">
            <button
              onClick={onWatchClick}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-bold text-base bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all cursor-pointer transform hover:-translate-y-0.5"
            >
              <Play className="w-5 h-5 fill-current" />
              شاهد الفيديوهات
            </button>

            <a
              href="https://www.youtube.com/@elhamdwachokr?sub_confirmation=1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-bold text-base bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/25 hover:shadow-red-600/40 transition-all transform hover:-translate-y-0.5"
            >
              <Bell className="w-5 h-5" />
              اشترك في القناة
            </a>
          </div>
        </div>

        {/* Rehal Quran Visual Illustration */}
        <div className="relative shrink-0 flex items-center justify-center w-64 h-64 sm:w-80 sm:h-80">
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-amber-500/30 animate-spin-slow" />
          <div className="absolute inset-4 rounded-full bg-amber-500/10 blur-xl" />

          {/* Frame & Quran Book Illustration Card */}
          <div className="relative z-10 w-full h-full rounded-3xl bg-gradient-to-tr from-slate-900/90 via-emerald-950/80 to-slate-900/90 border border-amber-500/40 p-6 flex flex-col items-center justify-center text-center shadow-2xl backdrop-blur-md">
            <div className="w-20 h-20 rounded-2xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400 mb-4 shadow-inner">
              <BookOpen className="w-10 h-10" />
            </div>

            <div className="font-quran text-amber-300 font-bold text-xl mb-1">
              القرآن الكريم
            </div>
            <div className="text-xs text-slate-300 font-ui opacity-80">
              ﴿إِنَّ هَٰذَا الْقُرْآنَ يَهْدِي لِلَّتِي هِيَ أَقْوَمُ﴾
            </div>

            <div className="mt-4 flex items-center gap-1 text-[11px] text-amber-400/90 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              <Heart className="w-3 h-3 fill-current" />
              تلاوات خاشعة
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
