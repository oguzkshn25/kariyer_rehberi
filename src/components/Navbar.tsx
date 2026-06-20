import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Plus, ChevronDown, User, GraduationCap, BookOpen, Briefcase, LogOut, Shield, UserCircle } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useLocale } from '@/context/LocaleContext';

export default function Navbar({ scrolled: propScrolled }: { scrolled?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { locale, setLocale, t } = useLocale();
  const profileRef = useRef<HTMLDivElement>(null);

  const userTypes = [
    { value: 'lise', icon: GraduationCap, path: '/universite-bolum' },
    { value: 'uni', icon: BookOpen, path: '/universite-hayati' },
    { value: 'mezun', icon: Briefcase, path: '/kariyer-is' },
  ].map((item) => ({
    ...item,
    label: t.userTypes.find((option) => option.value === item.value)?.label ?? '',
  }));

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const showScrolled = propScrolled !== undefined ? propScrolled : scrolled;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center transition-all duration-200 ${
        showScrolled || !isHome
          ? 'bg-white/92 backdrop-blur-xl shadow-nav'
          : 'bg-transparent'
      }`}
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm transition-transform group-hover:scale-105">
            K
          </div>
          <span className="font-semibold text-gray-900 text-base">{t.appName}</span>
        </Link>

        {/* Center controls */}
        <div className="hidden md:flex items-center gap-3">
          <div className="flex items-center gap-1 rounded-full border border-gray-200 bg-white/90 px-3 py-1.5 text-xs">
            <button
              type="button"
              onClick={() => setLocale('tr')}
              className={`rounded-full px-2 py-1 transition-colors ${locale === 'tr' ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-700'}`}
            >
              TR
            </button>
            <span className="text-gray-400">/</span>
            <button
              type="button"
              onClick={() => setLocale('en')}
              className={`rounded-full px-2 py-1 transition-colors ${locale === 'en' ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-700'}`}
            >
              EN
            </button>
          </div>

          {/* User type dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 text-xs text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <span>{t.userType}</span>
              <ChevronDown size={12} className={`transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            {dropdownOpen && (
              <div className="absolute top-full mt-2 right-0 bg-white rounded-xl shadow-dropdown border border-gray-100 py-2 w-56 z-50">
                {userTypes.map((ut) => (
                  <button
                    key={ut.value}
                    onClick={() => { navigate(ut.path); setDropdownOpen(false); }}
                    className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors text-left"
                  >
                    <ut.icon size={16} />
                    {ut.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Share experience button */}
          <Link
            to={isAuthenticated ? '/paylas' : '/login?redirect=/paylas'}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 transition-colors"
          >
            <Plus size={14} />
            {t.shareExperience}
          </Link>
        </div>

        {/* User Profile */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 hover:bg-gray-50 rounded-full px-2 py-1 transition-colors"
          >
            {isAuthenticated && user?.avatar ? (
              <img src={user.avatar} alt="" className="w-7 h-7 rounded-full object-cover" />
            ) : (
              <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center">
                <User size={14} className="text-blue-600" />
              </div>
            )}
            <span className="text-sm text-gray-700 hidden sm:block">
              {isAuthenticated ? (user?.name || (locale === 'tr' ? 'Kullanıcı' : 'Guest')) : t.guest}
            </span>
            <ChevronDown size={12} className={`text-gray-400 transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
          </button>

          {profileOpen && (
            <div className="absolute top-full right-0 mt-2 bg-white rounded-xl shadow-dropdown border border-gray-100 py-2 w-56 z-50">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/profil"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                  >
                    <UserCircle size={16} />
                    {t.profileLink}
                  </Link>
                  {user?.role === 'admin' && (
                    <Link
                      to="/admin"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                    >
                      <Shield size={16} />
                      {t.adminLink}
                    </Link>
                  )}
                  <div className="border-t border-gray-100 my-1" />
                  <button
                    onClick={() => { logout(); setProfileOpen(false); }}
                    className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors text-left"
                  >
                    <LogOut size={16} />
                    {t.logoutLink}
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                  >
                    <User size={16} />
                    {t.loginLink}
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
