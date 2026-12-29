import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDownToLine, Menu, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-3 pointer-events-none">
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between rounded-full border transition-all duration-300 px-3 py-1.5 ${
            scrolled
              ? 'bg-[#F6F4EF]/90 backdrop-blur-md border-[#DCD6C8] shadow-[0_10px_28px_-14px_rgba(20,20,19,0.16)]'
              : 'bg-[#F6F4EF]/78 backdrop-blur-sm border-[#DCD6C8]/80'
          }`}
        >
          {/* Brand Monogram */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3 text-left group"
            aria-label="Go to Home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#141413] text-[#F6F4EF] font-serif italic text-base tracking-tight transition-transform duration-300 group-hover:scale-105">
              {PERSONAL_INFO.monogram}
            </span>
            <span className="hidden sm:inline-block font-semibold text-sm tracking-[-0.02em] text-[#141413]">
              {PERSONAL_INFO.shortName}
            </span>
          </button>

          {/* Desktop Section Pills */}
          <ul className="hidden lg:flex items-center gap-1 rounded-full bg-[#EDE9DF]/70 p-1 border border-[#DCD6C8]/60">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className={`relative px-3 xl:px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors duration-200 ${
                      isActive ? 'text-[#F6F4EF]' : 'text-[#4E4D47] hover:text-[#141413]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#141413] z-0"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <a
              href={PERSONAL_INFO.resumePath}
              download="Arshiya_Mohammed_Resume.pdf"
              data-cursor="PDF"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#141413] px-4 py-2 text-xs font-semibold tracking-wide text-[#F6F4EF] transition-all duration-200 hover:bg-[#B8502B]"
            >
              <span>Download Resume</span>
              <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCD6C8] bg-[#FFFFFF] text-[#141413] transition-colors hover:border-[#141413]"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden mt-3 rounded-3xl border border-[#DCD6C8] bg-[#F6F4EF]/96 backdrop-blur-lg p-4 shadow-xl"
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.03 }}
                    >
                      <button
                        type="button"
                        onClick={() => handleLinkClick(item.id)}
                        className={`w-full flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#141413] text-[#F6F4EF]'
                            : 'text-[#141413] hover:bg-[#EDE9DF]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-[11px] opacity-65">
                          0{idx + 1}
                        </span>
                      </button>
                    </motion.li>
                  );
                })}
              </ul>
              <div className="mt-4 pt-3 border-t border-[#DCD6C8]">
                <a
                  href={PERSONAL_INFO.resumePath}
                  download="Arshiya_Mohammed_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#B8502B] px-5 py-3 text-sm font-semibold text-[#F6F4EF] transition-colors hover:bg-[#141413]"
                >
                  <span>Download Resume</span>
                  <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
