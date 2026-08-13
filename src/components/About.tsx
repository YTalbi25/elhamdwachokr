import React from 'react';
import { Heart, Sparkles, Youtube, CheckCircle2, Share2 } from 'lucide-react';

interface AboutProps {
  theme?: 'dark' | 'light';
}

export const About: React.FC<AboutProps> = ({ theme = 'dark' }) => {
  const isDark = theme === 'dark';

  return (
    <section className="my-10">
      <div
        className={`p-8 sm:p-12 rounded-3xl border shadow-xl relative overflow-hidden ${
          isDark
            ? 'bg-slate-900/90 border-amber-500/20 text-slate-100'
            : 'bg-white border-emerald-900/10 text-slate-800'
        }`}
      >
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold">
            <Sparkles className="w-4 h-4" />
            رسالة القناة
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold font-quran text-amber-500">
            عن قناة الحمد والشكر
          </h2>

          <div className="w-16 h-1 bg-amber-500/40 mx-auto rounded-full" />

          <p className="text-lg sm:text-xl font-quran leading-relaxed opacity-90 text-slate-200">
            قناة الحمد والشكر هي مساحة مخصصة للاستماع إلى القرآن الكريم وتدبر آياته، ونشر التلاوات التي تبعث السكينة والطمأنينة في القلوب.
          </p>

          <p className="text-base sm:text-lg font-quran text-amber-300 font-semibold italic bg-amber-500/10 p-4 rounded-2xl border border-amber-500/20 inline-block">
            نسأل الله أن يجعل القرآن نورًا لقلوبنا وهدىً لنا في حياتنا.
          </p>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://www.youtube.com/@elhamdwachokr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm bg-red-600 hover:bg-red-700 text-white shadow-lg transition-all"
            >
              <Youtube className="w-5 h-5" />
              الذهاب إلى القناة الرسمية
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
