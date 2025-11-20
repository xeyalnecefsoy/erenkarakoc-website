'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { FaUniversity, FaMoon, FaSun, FaDesktop } from 'react-icons/fa';
import { HiMenu, HiX } from 'react-icons/hi';
import { useTheme } from '@/contexts/ThemeContext';

const navItems = [
  { name: 'Ana Sayfa', href: '/' },
  { name: 'Biyografi', href: '/biography' },
  { name: 'Yayınlar', href: '/publications' },
  { name: 'Medya', href: '/media' },
  { name: 'İletişim', href: '/contact' },
];

const Header = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isThemeDropdownOpen, setIsThemeDropdownOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);

  const isActive = (path: string) => pathname === path;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Close theme dropdown if clicked outside
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsThemeDropdownOpen(false);
      }
      
      // Close mobile menu if clicked outside
      if (
        isOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node) &&
        mobileMenuButtonRef.current &&
        !mobileMenuButtonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const handleThemeChange = (newTheme: 'light' | 'dark' | 'system') => {
    setTheme(newTheme);
    setIsThemeDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border-b border-gray-100 dark:border-neutral-800 shadow-sm transition-all duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 group flex-shrink-0">
            <div className="w-10 h-10 bg-gradient-to-br from-academic-blue to-blue-800 rounded-lg flex items-center justify-center text-white shadow-lg group-hover:shadow-blue-500/30 transition-all duration-300">
              <FaUniversity className="text-xl" />
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-serif font-bold text-gray-900 dark:text-white leading-none group-hover:text-academic-blue transition-colors whitespace-nowrap">
                Doç. Dr. Eren Karakoç
              </span>
              <span className="hidden sm:block text-xs text-gray-500 dark:text-gray-400 font-medium tracking-wider uppercase mt-1">
                Tarihçi & Akademisyen
              </span>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                href={item.href}
                className={`px-3 xl:px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                  isActive(item.href) 
                    ? 'text-academic-blue font-bold' 
                    : 'text-gray-600 dark:text-gray-300 hover:text-academic-blue'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Theme Toggle */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsThemeDropdownOpen(!isThemeDropdownOpen)}
                className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors focus:outline-none"
                aria-label="Tema Değiştir"
              >
                {theme === 'dark' ? <FaMoon className="w-5 h-5" /> : <FaSun className="w-5 h-5" />}
              </button>

              {isThemeDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-neutral-900 rounded-xl shadow-xl border border-gray-100 dark:border-neutral-800 py-1 animate-in fade-in zoom-in-95 duration-200">
                  <button
                    onClick={() => handleThemeChange('light')}
                    className={`w-full px-4 py-2 text-left text-sm flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors ${
                      theme === 'light' ? 'text-academic-blue font-medium' : 'text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <FaSun className="w-4 h-4" />
                    <span>Aydınlık</span>
                    {theme === 'light' && <span className="ml-auto text-academic-blue">✓</span>}
                  </button>
                  <button
                    onClick={() => handleThemeChange('dark')}
                    className={`w-full px-4 py-2 text-left text-sm flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors ${
                      theme === 'dark' ? 'text-academic-blue font-medium' : 'text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <FaMoon className="w-4 h-4" />
                    <span>Koyu</span>
                    {theme === 'dark' && <span className="ml-auto text-academic-blue">✓</span>}
                  </button>
                  <button
                    onClick={() => handleThemeChange('system')}
                    className={`w-full px-4 py-2 text-left text-sm flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors ${
                      theme === 'system' ? 'text-academic-blue font-medium' : 'text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <FaDesktop className="w-4 h-4" />
                    <span>Sistem</span>
                    {theme === 'system' && <span className="ml-auto text-academic-blue">✓</span>}
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button 
              ref={mobileMenuButtonRef}
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors focus:outline-none"
            >
              {isOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div ref={mobileMenuRef} className="lg:hidden bg-white dark:bg-neutral-900 border-t border-gray-100 dark:border-neutral-800 absolute w-full shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-lg text-base font-medium ${
                  isActive(item.href)
                    ? 'bg-academic-blue/10 text-academic-blue'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-neutral-800 hover:text-academic-blue'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
