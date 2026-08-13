import React, { useState, useEffect } from 'react';
import { Search, X, Sparkles } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (query: string) => void;
  placeholder?: string;
  theme?: 'dark' | 'light';
  suggestions?: string[];
}

const DEFAULT_SUGGESTIONS = ['الكهف', 'يس', 'الملك', 'مريم', 'الواقعة', 'الرحمن', 'قرآن'];

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'ابحث عن سورة أو فيديو...',
  theme = 'dark',
  suggestions = DEFAULT_SUGGESTIONS,
}) => {
  const [inputVal, setInputVal] = useState(value);
  const isDark = theme === 'dark';

  useEffect(() => {
    setInputVal(value);
  }, [value]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputVal(val);
    onChange(val);
  };

  const handleClear = () => {
    setInputVal('');
    onChange('');
  };

  const handleSelectSuggestion = (tag: string) => {
    setInputVal(tag);
    onChange(tag);
  };

  return (
    <div className="w-full max-w-3xl mx-auto my-6 space-y-3">
      {/* Input Container */}
      <div
        className={`relative flex items-center rounded-2xl border p-1.5 transition-all shadow-lg ${
          isDark
            ? 'bg-emerald-950/50 border-amber-500/25 focus-within:border-amber-500 focus-within:ring-2 focus-within:ring-amber-500/20'
            : 'bg-white border-emerald-900/15 focus-within:border-emerald-700 focus-within:ring-2 focus-within:ring-emerald-600/20'
        }`}
      >
        <div className="px-3 text-amber-500">
          <Search className="w-5 h-5" />
        </div>

        <input
          type="text"
          value={inputVal}
          onChange={handleInputChange}
          placeholder={placeholder}
          className={`w-full bg-transparent px-2 py-2.5 text-base outline-none font-ui placeholder:text-opacity-60 ${
            isDark
              ? 'text-slate-100 placeholder:text-slate-400'
              : 'text-slate-900 placeholder:text-slate-500'
          }`}
        />

        {inputVal && (
          <button
            onClick={handleClear}
            className="p-2 rounded-xl text-slate-400 hover:text-amber-500 transition-colors cursor-pointer"
            aria-label="مسح البحث"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Suggestion Chips */}
      <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
        <span className="flex items-center gap-1 opacity-75 font-medium ml-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          اقتراحات سريعة:
        </span>
        {suggestions.map((tag) => (
          <button
            key={tag}
            onClick={() => handleSelectSuggestion(tag)}
            className={`px-3 py-1 rounded-full border transition-all cursor-pointer font-quran text-sm ${
              inputVal === tag
                ? 'bg-amber-500 text-slate-950 border-amber-500 font-bold shadow-md'
                : isDark
                ? 'bg-slate-900/60 border-amber-500/15 text-slate-300 hover:border-amber-500/40 hover:text-amber-400'
                : 'bg-slate-100 border-slate-200 text-slate-700 hover:border-emerald-600 hover:text-emerald-800'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};
