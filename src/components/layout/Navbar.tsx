import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { SunIcon, MoonIcon, MenuIcon, CloseIcon } from '../ui/Icons';
import { hasPosts } from '@/data/blog';

const navItems = [
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Tech Stack', to: '/tech' },
  { label: 'Achievements', to: '/achievements' },
  // The Blog link appears once at least one post is published (drafts count in dev only).
  ...(hasPosts ? [{ label: 'Blog', to: '/blog' }] : []),
  { label: 'Contact', to: '/contact' },
];

const MotionLink = motion.create(Link);

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { toggleTheme } = useTheme();
  const location = useLocation();
  const currentPath = location.pathname;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`
        fixed top-0 left-0 right-0 z-50 px-4 py-3
        transition-all duration-300
        ${isScrolled
          ? 'bg-retro-cream/90 dark:bg-retro-black/90 backdrop-blur-md border-b border-retro-black/5 dark:border-retro-gray/20'
          : 'bg-transparent'
        }
      `}
      role="navigation"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <MotionLink
          to="/"
          whileHover={{ scale: 1.02 }}
          className="font-semibold text-lg text-retro-black dark:text-white"
        >
          Pratham Shah
        </MotionLink>

        <div className="flex items-center gap-6">
          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const isActive = currentPath === item.to || currentPath.startsWith(`${item.to}/`);
              return (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${isActive
                        ? 'text-retro-orange bg-retro-orange/10 dark:bg-retro-orange/20 dark:text-retro-orange'
                        : 'text-retro-gray dark:text-white/70 hover:text-retro-orange hover:bg-retro-offWhite dark:hover:bg-retro-gray/20'
                      }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="activeSection"
                        className="absolute inset-0 rounded-lg bg-retro-orange/10 border border-retro-orange/20"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-retro-gray dark:text-white/70 hover:text-retro-orange hover:bg-retro-paper dark:hover:bg-retro-gray/30 transition-all"
              aria-label="Toggle dark mode"
            >
              {/* Both icons render and CSS picks one, so pre-rendered HTML matches either theme. */}
              <MoonIcon className="w-5 h-5 dark:hidden" />
              <SunIcon className="w-5 h-5 hidden dark:block" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-retro-gray dark:text-white/70 hover:text-retro-orange hover:bg-retro-paper dark:hover:bg-retro-gray/30 transition-all"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <CloseIcon className="w-6 h-6" />
              ) : (
                <MenuIcon className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="md:hidden absolute top-[calc(100%+0.5rem)] left-4 right-4 bg-retro-paper dark:bg-retro-dark border border-retro-black/10 dark:border-retro-gray/20 rounded-lg shadow-xl overflow-hidden"
            >
              <ul className="flex flex-col py-2">
                {navItems.map((item) => {
                  const isActive = currentPath === item.to || currentPath.startsWith(`${item.to}/`);
                  return (
                    <li key={item.label}>
                      <Link
                        to={item.to}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`block px-4 py-3 text-sm font-medium transition-all duration-200 ${isActive
                            ? 'text-retro-orange bg-retro-orange/10 dark:bg-retro-orange/20'
                            : 'text-retro-gray dark:text-white/70 hover:text-retro-orange hover:bg-retro-offWhite dark:hover:bg-retro-gray/20'
                          }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};
