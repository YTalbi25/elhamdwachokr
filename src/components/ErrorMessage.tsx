import React from 'react';
import { AlertTriangle, RefreshCw, Youtube } from 'lucide-react';

interface ErrorMessageProps {
  message?: string;
  onRetry?: () => void;
  theme?: 'dark' | 'light';
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message = 'تعذر تحميل الفيديوهات حاليًا. يرجى التحقق من الاتصال بالإنترنت.',
  onRetry,
  theme = 'dark',
}) => {
  const isDark = theme === 'dark';

  return (
    <div
      className={`my-8 p-8 rounded-2xl border text-center max-w-xl mx-auto backdrop-blur-md transition-all ${
        isDark
          ? 'bg-emerald-950/40 border-amber-500/20 text-slate-200'
          : 'bg-white/90 border-emerald-800/10 text-slate-800 shadow-xl'
      }`}
    >
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500">
        <AlertTriangle className="w-8 h-8" />
      </div>

      <h3 className="text-xl font-bold font-quran text-amber-500 mb-2">
        حدث خطأ في تحميل البيانات
      </h3>

      <p className="text-sm opacity-80 mb-6 leading-relaxed">
        {message}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        {onRetry && (
          <button
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium text-sm bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 hover:from-amber-400 hover:to-amber-500 transition-all shadow-md hover:shadow-amber-500/20 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            إعادة المحاولة
          </button>
        )}

        <a
          href="https://www.youtube.com/@elhamdwachokr"
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium text-sm border transition-all ${
            isDark
              ? 'border-emerald-700/50 hover:bg-emerald-900/40 text-slate-200'
              : 'border-slate-300 hover:bg-slate-100 text-slate-800'
          }`}
        >
          <Youtube className="w-4 h-4 text-red-500" />
          زيارة القناة على YouTube
        </a>
      </div>
    </div>
  );
};
