import React from 'react';

interface LoadingProps {
  count?: number;
  type?: 'grid' | 'shorts' | 'surahs';
  theme?: 'dark' | 'light';
}

export const Loading: React.FC<LoadingProps> = ({ count = 6, type = 'grid', theme = 'dark' }) => {
  const shimmerClass = theme === 'dark' ? 'skeleton-shimmer bg-emerald-950/40' : 'skeleton-shimmer-light bg-slate-200/80';
  const cardBorderClass = theme === 'dark' ? 'border-amber-500/10 bg-slate-900/60' : 'border-emerald-900/10 bg-white/80';

  if (type === 'shorts') {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 my-6">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className={`rounded-2xl border p-2 flex flex-col justify-between aspect-[9/16] ${cardBorderClass}`}
          >
            <div className={`w-full h-full rounded-xl ${shimmerClass}`} />
            <div className="mt-3 space-y-2">
              <div className={`h-4 w-3/4 rounded-md ${shimmerClass}`} />
              <div className={`h-3 w-1/2 rounded-md ${shimmerClass}`} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'surahs') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 my-6">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className={`rounded-2xl border p-4 flex items-center justify-between ${cardBorderClass}`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full ${shimmerClass}`} />
              <div className="space-y-2">
                <div className={`h-5 w-24 rounded-md ${shimmerClass}`} />
                <div className={`h-3 w-16 rounded-md ${shimmerClass}`} />
              </div>
            </div>
            <div className={`w-12 h-6 rounded-full ${shimmerClass}`} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 my-6">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`rounded-2xl border overflow-hidden flex flex-col ${cardBorderClass}`}
        >
          {/* Thumbnail Skeleton */}
          <div className={`w-full aspect-video ${shimmerClass}`} />
          
          {/* Body Skeleton */}
          <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
            <div className="space-y-2">
              <div className={`h-5 w-full rounded-md ${shimmerClass}`} />
              <div className={`h-5 w-3/4 rounded-md ${shimmerClass}`} />
            </div>

            <div className="pt-3 border-t border-amber-500/10 flex items-center justify-between">
              <div className={`h-4 w-20 rounded-md ${shimmerClass}`} />
              <div className={`h-8 w-24 rounded-lg ${shimmerClass}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
