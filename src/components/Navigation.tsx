'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { ShoppingCart, Menu, X, Search, User, LogOut, Settings, Palette, Moon, Sun } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useTheme, type Theme } from '@/contexts/ThemeContext';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const { totalItems } = useCart();
  const { data: session, status } = useSession();
  const { theme, setTheme, isDark, setIsDark } = useTheme();

  const navigationItems = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products' },
    { name: 'Categories', href: '/categories' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const themeOptions: Array<{ name: string; value: Theme; color: string }> = [
    { name: 'Earth', value: 'earth', color: '#e2bc73' },
    { name: 'Clay', value: 'clay', color: '#d89b73' },
    { name: 'Mehndi', value: 'mehandi', color: '#c2a86a' },
    { name: 'Navy', value: 'navy', color: '#d4b26d' },
  ];

  return (
    <nav className="bg-background/95 backdrop-blur-md border-b border-primary/20 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-600 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-background font-bold text-xl font-display">V</span>
            </div>
            <span className="text-white font-display text-2xl font-medium tracking-tight">Vamboo Woods</span>
          </Link>

          <div className="hidden md:flex items-center space-x-10">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-white/80 hover:text-white transition-all duration-300 font-medium text-sm tracking-wide uppercase relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="text-white/80 hover:text-white transition-colors duration-300 p-2 hover:bg-white/10 rounded-full"
            >
              <Search size={20} />
            </button>

            <div className="relative">
              <button
                onClick={() => setIsThemeOpen(!isThemeOpen)}
                className="text-white/80 hover:text-white transition-colors duration-300 p-2 hover:bg-white/10 rounded-full"
                title="Change theme"
              >
                <Palette size={20} />
              </button>
              {isThemeOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-background-700 rounded-lg shadow-lg border border-primary/20 py-2 z-50">
                  <div className="px-4 py-2 border-b border-primary/20">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <span className="text-sm font-medium text-white">Dark Mode</span>
                        <p className="text-[11px] text-white/60">Switch light and dark appearance</p>
                      </div>
                      <button
                        onClick={() => setIsDark(!isDark)}
                        className={`relative inline-flex h-7 w-14 items-center rounded-full border transition-all duration-200 ${
                          isDark
                            ? 'bg-primary/90 border-primary/70 shadow-[0_6px_16px_rgba(226,188,115,0.35)]'
                            : 'bg-background-600 border-primary/30'
                        }`}
                        aria-label="Toggle dark mode"
                      >
                        <span
                          className={`inline-flex h-5 w-5 transform items-center justify-center rounded-full bg-white text-background transition-transform ${
                            isDark ? 'translate-x-8' : 'translate-x-1'
                          }`}
                        >
                          {isDark ? <Moon size={12} /> : <Sun size={12} />}
                        </span>
                      </button>
                    </div>
                  </div>
                  <div className="py-1">
                    {themeOptions.map((themeOption) => (
                      <button
                        key={themeOption.value}
                        onClick={() => {
                          setTheme(themeOption.value);
                          setIsThemeOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-white/10 flex items-center space-x-3 ${
                          theme === themeOption.value ? 'bg-white/20 text-white' : 'text-white/80'
                        }`}
                      >
                        <div className="w-4 h-4 rounded-full" style={{ backgroundColor: themeOption.color }} />
                        <span>{themeOption.name}</span>
                        {theme === themeOption.value && <span className="ml-auto">✓</span>}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link href="/cart" className="relative text-white/80 hover:text-white transition-colors duration-300 p-2 hover:bg-white/10 rounded-full">
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-primary to-primary-600 text-background text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium shadow-lg animate-pulse">
                  {totalItems}
                </span>
              )}
            </Link>

            {status === 'loading' ? (
              <div className="w-8 h-8 border-4 border-white/20 border-t-primary rounded-full animate-spin"></div>
            ) : session ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <User className="h-5 w-5 text-white/80" />
                  <span className="text-white font-medium">{session.user?.name}</span>
                </div>
                {session.user && 'role' in session.user && session.user.role === 'admin' && (
                  <Link
                    href="/admin"
                    className="text-white/80 hover:text-white transition-colors duration-300 p-2 hover:bg-white/10 rounded-full"
                    title="Admin Panel"
                  >
                    <Settings size={20} />
                  </Link>
                )}
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="text-white/80 hover:text-white transition-colors duration-300 p-2 hover:bg-white/10 rounded-full"
                  title="Sign out"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  href="/login"
                  className="text-white/80 hover:text-white transition-colors duration-300 font-medium text-sm"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="btn-gold px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-300"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center space-x-3">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="text-white/80 hover:text-white transition-colors duration-300 p-2 hover:bg-white/10 rounded-full"
            >
              <Search size={20} />
            </button>

            <Link href="/cart" className="relative text-white/80 hover:text-white transition-colors duration-300 p-2 hover:bg-white/10 rounded-full">
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-primary to-primary-600 text-background text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium shadow-lg">
                  {totalItems}
                </span>
              )}
            </Link>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white/80 hover:text-white transition-colors duration-300 p-2 hover:bg-white/10 rounded-full"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isSearchOpen ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="py-6 border-t border-primary/20">
            <div className="relative">
              <input
                type="text"
                placeholder="Search our luxury collection..."
                className="w-full px-4 py-3 pl-12 bg-white/10 text-white placeholder-white/50 rounded-xl border border-primary/20 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
              />
              <Search className="absolute left-4 top-3.5 text-white/40" size={18} />
            </div>
          </div>
        </div>

        <div className={`overflow-hidden transition-all duration-300 ease-in-out md:hidden ${isMenuOpen ? 'max-h-[34rem] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="py-6 border-t border-primary/20">
            <div className="flex flex-col space-y-4">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-white/80 hover:text-white transition-colors duration-300 font-medium py-2 text-sm tracking-wide uppercase"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              <div className="border-t border-primary/20 pt-4 mt-4">
                <div className="rounded-lg border border-primary/20 p-3 mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-sm font-medium text-white">Dark Mode</span>
                      <p className="text-[11px] text-white/60">Switch light and dark appearance</p>
                    </div>
                    <button
                      onClick={() => setIsDark(!isDark)}
                      className={`relative inline-flex h-7 w-14 items-center rounded-full border transition-all duration-200 ${
                        isDark
                          ? 'bg-primary/90 border-primary/70 shadow-[0_6px_16px_rgba(226,188,115,0.35)]'
                          : 'bg-background-600 border-primary/30'
                      }`}
                      aria-label="Toggle dark mode"
                    >
                      <span
                        className={`inline-flex h-5 w-5 transform items-center justify-center rounded-full bg-white text-background transition-transform ${
                          isDark ? 'translate-x-8' : 'translate-x-1'
                        }`}
                      >
                        {isDark ? <Moon size={12} /> : <Sun size={12} />}
                      </span>
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {themeOptions.map((themeOption) => (
                      <button
                        key={`mobile-${themeOption.value}`}
                        onClick={() => setTheme(themeOption.value)}
                        className={`px-3 py-2 rounded-md text-sm border ${
                          theme === themeOption.value
                            ? 'border-primary bg-primary/15 text-white'
                            : 'border-primary/20 text-white/80'
                        }`}
                      >
                        {themeOption.name}
                      </button>
                    ))}
                  </div>
                </div>

                {status === 'loading' ? (
                  <div className="flex justify-center py-4">
                    <div className="w-6 h-6 border-4 border-white/20 border-t-primary rounded-full animate-spin"></div>
                  </div>
                ) : session ? (
                  <div className="flex flex-col space-y-3">
                    <div className="flex items-center space-x-2 py-2">
                      <User className="h-5 w-5 text-white/80" />
                      <span className="text-white font-medium">{session.user?.name}</span>
                    </div>
                    {session.user && 'role' in session.user && session.user.role === 'admin' && (
                      <Link
                        href="/admin"
                        className="text-white/80 hover:text-white transition-colors duration-300 font-medium py-2 text-sm tracking-wide uppercase flex items-center space-x-2"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <Settings size={16} />
                        <span>Admin Panel</span>
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        signOut({ callbackUrl: '/' });
                        setIsMenuOpen(false);
                      }}
                      className="text-white/80 hover:text-white transition-colors duration-300 font-medium py-2 text-sm tracking-wide uppercase flex items-center space-x-2"
                    >
                      <LogOut size={16} />
                      <span>Sign Out</span>
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col space-y-3">
                    <Link
                      href="/login"
                      className="text-white/80 hover:text-white transition-colors duration-300 font-medium py-2 text-sm tracking-wide uppercase"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/signup"
                      className="btn-gold px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-300 text-center"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
