import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Menu, 
  X, 
  Sun, 
  Moon, 
  Search, 
  Youtube, 
  BookOpen, 
  Home as HomeIcon, 
  Film, 
  Zap, 
  Info 
} from 'lucide-react';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenSearch?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onOpenSearch,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isDark = theme === 'dark';

  const navLinks = [
    { path: '/', label: 'الرئيسية', icon: HomeIcon },
    { path: '/videos', label: 'الفيديوهات', icon: Film },
    { path: '/surahs', label: 'السور', icon: BookOpen },
    { path: '/shorts', label: 'Shorts', icon: Zap },
    { path: '/about', label: 'عن القناة', icon: Info },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full backdrop-blur-md transition-all duration-300 border-b ${
        isDark
          ? 'bg-slate-950/80 border-amber-500/15 text-slate-100 shadow-lg'
          : 'bg-white/90 border-emerald-900/10 text-slate-900 shadow-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Right Logo (Arabic RTL) */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 p-0.5 shadow-md group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-amber-400 font-bold font-quran text-xl">
                ح
              </div>
            </div>

            <div>
              <span className="text-xl sm:text-2xl font-bold font-quran tracking-tight text-amber-500 group-hover:text-amber-400 transition-colors">
                الحمد والشكر
              </span>
              <span className="block text-[10px] opacity-75 font-ui font-medium text-slate-300">
                قناة القرآن الكريم
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-900/40 p-1.5 rounded-2xl border border-amber-500/10">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all font-ui ${
                    active
                      ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : isDark
                      ? 'text-slate-300 hover:text-amber-400 hover:bg-slate-800/60'
                      : 'text-slate-700 hover:text-emerald-800 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Left Actions (RTL) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick Search */}
            {onOpenSearch && (
              <button
                onClick={onOpenSearch}
                className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                  isDark
                    ? 'border-amber-500/20 bg-slate-900/60 hover:bg-slate-800 text-amber-400'
                    : 'border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
                title="بحث"
              >
                <Search className="w-5 h-5" />
              </button>
            )}

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={onToggleTheme}
              className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                isDark
                  ? 'border-amber-500/20 bg-slate-900/60 hover:bg-slate-800 text-amber-400'
                  : 'border-slate-200 bg-slate-100 hover:bg-slate-200 text-emerald-800'
              }`}
              title={isDark ? 'الوضع المضيء' : 'الوضع الداكن'}
              aria-label="تبديل المظهر"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* YouTube Direct Button */}
            <a
              href="https://www.youtube.com/@elhamdwachokr"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-red-600 hover:bg-red-700 text-white shadow-md transition-all"
            >
              <Youtube className="w-4 h-4" />
              <span>يوتيوب</span>
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl border border-amber-500/20 bg-slate-900/60 text-amber-400 cursor-pointer"
              aria-label="القائمة"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden border-b px-4 py-6 space-y-3 transition-all ${
            isDark ? 'bg-slate-950 border-amber-500/20 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-bold transition-all font-ui ${
                  active
                    ? 'bg-amber-500 text-slate-950'
                    : isDark
                    ? 'text-slate-300 hover:bg-slate-900'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{link.label}</span>
              </Link>
            );
          })}

          <div className="pt-2">
            <a
              href="https://www.youtube.com/@elhamdwachokr"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold bg-red-600 text-white text-center shadow-md"
            >
              <Youtube className="w-5 h-5" />
              زيارة القناة على YouTube
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
