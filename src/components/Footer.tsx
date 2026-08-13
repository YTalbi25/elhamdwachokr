import React from 'react';
import { Link } from 'react-router-dom';
import { Youtube, Heart, BookOpen, Sparkles, ArrowUp } from 'lucide-react';

interface FooterProps {
  theme?: 'dark' | 'light';
}

export const Footer: React.FC<FooterProps> = ({ theme = 'dark' }) => {
  const isDark = theme === 'dark';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className={`relative mt-20 border-t transition-colors ${
        isDark
          ? 'bg-slate-950 border-amber-500/15 text-slate-300'
          : 'bg-emerald-950 border-emerald-900 text-slate-200'
      }`}
    >
      <div className="islamic-pattern absolute inset-0 opacity-20 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500 flex items-center justify-center text-slate-950 font-bold font-quran text-xl shadow-lg">
                ح
              </div>
              <div>
                <h3 className="text-2xl font-bold font-quran text-amber-500">
                  الحمد والشكر
                </h3>
                <p className="text-xs text-slate-300 font-ui">
                  قناة القرآن الكريم
                </p>
              </div>
            </div>

            <p className="text-sm opacity-80 font-ui max-w-md leading-relaxed">
              تطبيق قناة الحمد والشكر مخصص للاستماع إلى تلاوات القرآن الكريم، وتدبر الآيات، ونشر الطمأنينة والسكينة في قلوب المومنين.
            </p>

            <div className="pt-2">
              <a
                href="https://www.youtube.com/@elhamdwachokr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-700 text-white shadow-md transition-all"
              >
                <Youtube className="w-4 h-4" />
                متابعة القناة على يوتيوب (@elhamdwachokr)
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold font-quran text-amber-400 uppercase tracking-wider">
              روابط سريعة
            </h4>
            <ul className="space-y-2 text-sm font-ui opacity-85">
              <li>
                <Link to="/" className="hover:text-amber-400 transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link to="/videos" className="hover:text-amber-400 transition-colors">
                  الفيديوهات
                </Link>
              </li>
              <li>
                <Link to="/surahs" className="hover:text-amber-400 transition-colors">
                  السور
                </Link>
              </li>
              <li>
                <Link to="/shorts" className="hover:text-amber-400 transition-colors">
                  Shorts
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-400 transition-colors">
                  عن القناة
                </Link>
              </li>
            </ul>
          </div>

          {/* Du'a & Verse */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold font-quran text-amber-400 uppercase tracking-wider">
              دعاء القناة
            </h4>
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm font-quran leading-relaxed text-amber-200">
              ﴿رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ﴾
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-amber-500/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs opacity-75 font-ui">
          <p>© 2026 الحمد والشكر — جميع الحقوق محفوظة</p>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500 text-amber-400 hover:text-slate-950 border border-amber-500/20 transition-all cursor-pointer flex items-center gap-1.5 text-xs"
          >
            <span>أعلى الصفحة</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
