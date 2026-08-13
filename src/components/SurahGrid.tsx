import React, { useState } from 'react';
import { SURAHS, Surah } from '../data/surahs';
import { BookOpen, Search, Sparkles, CheckCircle2 } from 'lucide-react';

interface SurahGridProps {
  onSelectSurah: (surahNameAr: string) => void;
  selectedSurah?: string | null;
  theme?: 'dark' | 'light';
}

export const SurahGrid: React.FC<SurahGridProps> = ({
  onSelectSurah,
  selectedSurah,
  theme = 'dark',
}) => {
  const [filterQuery, setFilterQuery] = useState('');
  const isDark = theme === 'dark';

  const filteredSurahs = SURAHS.filter((surah) => {
    const q = filterQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      surah.nameAr.includes(q) ||
      surah.nameEn.toLowerCase().includes(q) ||
      surah.number.toString() === q
    );
  });

  return (
    <section className="my-8">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
              <BookOpen className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-quran text-amber-500">
              سور القرآن الكريم (114 سورة)
            </h2>
          </div>
          <p className="text-sm opacity-75 mt-1 font-ui mr-9">
            اضغط على اسم السورة لعرض جميع تلاوات وفيديوهات القناة المتعلقة بها.
          </p>
        </div>

        {/* Local Surah Search */}
        <div
          className={`relative flex items-center rounded-xl border px-3 py-1.5 min-w-[240px] ${
            isDark ? 'bg-slate-900/80 border-amber-500/20 text-slate-100' : 'bg-white border-emerald-900/15 text-slate-900'
          }`}
        >
          <Search className="w-4 h-4 text-amber-500 ml-2" />
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="تصفية السور..."
            className="bg-transparent text-sm outline-none w-full font-ui"
          />
        </div>
      </div>

      {/* Grid of Surahs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredSurahs.map((surah) => {
          const isSelected = selectedSurah === `سورة ${surah.nameAr}` || selectedSurah === surah.nameAr;

          return (
            <div
              key={surah.number}
              onClick={() => onSelectSurah(surah.nameAr)}
              className={`group relative p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between overflow-hidden ${
                isSelected
                  ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-xl shadow-amber-500/20 scale-[1.02]'
                  : isDark
                  ? 'bg-slate-900/60 border-amber-500/15 hover:border-amber-500/40 hover:bg-emerald-950/40 hover:shadow-lg'
                  : 'bg-white border-emerald-900/10 hover:border-emerald-700/30 hover:bg-emerald-50/50 hover:shadow-md'
              }`}
            >
              {/* Surah Number Icon */}
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl font-bold font-mono text-sm flex items-center justify-center shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-slate-950 text-amber-400'
                      : 'bg-amber-500/10 text-amber-500 border border-amber-500/20 group-hover:bg-amber-500 group-hover:text-slate-950'
                  }`}
                >
                  {surah.number}
                </div>

                <div>
                  <h3
                    className={`font-quran font-bold text-lg leading-tight transition-colors ${
                      isSelected
                        ? 'text-slate-950'
                        : isDark
                        ? 'text-slate-100 group-hover:text-amber-400'
                        : 'text-slate-900 group-hover:text-emerald-800'
                    }`}
                  >
                    سورة {surah.nameAr}
                  </h3>
                  <div className="flex items-center gap-2 text-xs opacity-75 mt-1 font-ui">
                    <span>{surah.type}</span>
                    <span>•</span>
                    <span>{surah.versesCount} آية</span>
                  </div>
                </div>
              </div>

              {/* Status / Check */}
              {isSelected ? (
                <CheckCircle2 className="w-5 h-5 text-slate-950 shrink-0" />
              ) : surah.popular ? (
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20">
                  مميزة
                </span>
              ) : null}
            </div>
          );
        })}
      </div>

      {filteredSurahs.length === 0 && (
        <div className="p-8 text-center text-sm opacity-75">
          لم يتم العثور على سورة بهذا الاسم "{filterQuery}".
        </div>
      )}
    </section>
  );
};
