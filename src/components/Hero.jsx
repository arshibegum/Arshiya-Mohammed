import { lazy, Suspense, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDownRight,
  ArrowDownToLine,
  Code2,
  Layers,
  Terminal,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PERSONAL_INFO } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const HeroCanvas = lazy(() => import('./HeroCanvas'));

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onNavigate }) {
  const sectionRef = useRef(null);
  const visualCardRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (visualCardRef.current) {
        gsap.to(visualCardRef.current, {
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const firstNameLetters = 'ARSHIYA'.split('');
  const lastNameLetters = 'MOHAMMED'.split('');

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden editorial-grid-bg"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_28%,rgba(184,80,43,0.06),transparent_48%),radial-gradient(circle_at_20%_80%,rgba(36,82,67,0.05),transparent_45%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Compact Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#DCD6C8] pb-4"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DCD6C8] bg-[#FFFFFF]/90 px-3.5 py-1.5 shadow-2xs">
            <span className="relative flex h-2 w-2">
              {!prefersReducedMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#245243] opacity-60" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#245243]" />
            </span>
            <span className="font-mono text-[11px] font-medium text-[#141413] tracking-wide">
              {PERSONAL_INFO.availability}
            </span>
          </div>
        </motion.div>

        {/* Main 12-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 xl:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="font-mono text-xs tracking-[0.18em] uppercase text-[#B8502B] mb-3"
            >
              {PERSONAL_INFO.title}
            </motion.p>

            {/* Expressive Name Reveal */}
            <h1 className="text-[clamp(2.1rem,5.6vw,4.6rem)] font-extrabold tracking-[-0.04em] leading-[0.95] text-[#141413] select-none">
              <span className="block overflow-hidden pb-0.5">
                {firstNameLetters.map((char, idx) => (
                  <motion.span
                    key={`f-${idx}`}
                    initial={prefersReducedMotion ? false : { y: '108%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.1 + idx * 0.03,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
              <span className="block overflow-hidden pb-1">
                {lastNameLetters.map((char, idx) => (
                  <motion.span
                    key={`l-${idx}`}
                    initial={prefersReducedMotion ? false : { y: '108%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.62,
                      delay: 0.24 + idx * 0.025,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            </h1>

            {/* Editorial Quote */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl font-serif italic text-xl sm:text-2xl lg:text-[1.7rem] leading-[1.3] text-[#2F2E2A]"
            >
              “{PERSONAL_INFO.tagline}”
            </motion.p>

            {/* Primary Actions & Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                data-cursor="VIEW"
                className="group inline-flex items-center gap-2 rounded-full bg-[#141413] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F6F4EF] transition-all duration-300 hover:bg-[#B8502B]"
              >
                <span>View Projects</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <a
                href={PERSONAL_INFO.resumePath}
                download="Arshiya_Mohammed_Resume.pdf"
                data-cursor="PDF"
                className="inline-flex items-center gap-2 rounded-full border border-[#141413]/25 bg-[#FFFFFF] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#141413] transition-all duration-300 hover:border-[#141413] hover:bg-[#EDE9DF]"
              >
                <span>Download Resume</span>
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
              </a>

              <div className="flex items-center gap-2 sm:ml-1">
                <a
                  href={PERSONAL_INFO.socials.github.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  title="GitHub (@arshibegum)"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCD6C8] bg-[#FFFFFF] text-[#141413] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#141413] hover:bg-[#141413] hover:text-[#F6F4EF]"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.linkedin.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn (mohammed-arshiya)"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCD6C8] bg-[#FFFFFF] text-[#141413] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#141413] hover:bg-[#141413] hover:text-[#F6F4EF]"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Compact 3D Kinetic Card */}
          <div ref={visualCardRef} className="lg:col-span-5 xl:col-span-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-2xl border border-[#DCD6C8] bg-[#FFFFFF]/90 p-4 sm:p-5 shadow-[0_20px_48px_-26px_rgba(20,20,19,0.14)]"
            >
              <div className="flex items-center justify-between border-b border-[#EDE9DF] pb-2.5">
                <div className="flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-[#B8502B]" aria-hidden="true" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4E4D47]">
                    Architecture Canvas
                  </span>
                </div>
                <span className="font-mono text-[10px] text-[#706E65]">CSE · 2027</span>
              </div>

              <div className="relative h-48 sm:h-52 w-full my-1">
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center font-mono text-xs text-[#706E65]">
                      Loading 3D canvas...
                    </div>
                  }
                >
                  <HeroCanvas />
                </Suspense>
                <div className="pointer-events-none absolute bottom-1 left-1 rounded-full border border-[#DCD6C8] bg-[#F6F4EF]/90 px-2.5 py-0.5 font-mono text-[9px] text-[#4E4D47]">
                  Interactive 3D Geometry
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2.5 border-t border-[#EDE9DF]">
                <div className="rounded-xl bg-[#F6F4EF] px-3 py-2 border border-[#EDE9DF]">
                  <div className="flex items-center gap-1.5 text-[#B8502B] mb-0.5">
                    <Layers className="h-3 w-3" aria-hidden="true" />
                    <span className="font-mono text-[9px] uppercase tracking-wider">Mobile &amp; Web</span>
                  </div>
                  <p className="text-xs font-semibold text-[#141413]">Flutter &amp; Dart</p>
                </div>
                <div className="rounded-xl bg-[#F6F4EF] px-3 py-2 border border-[#EDE9DF]">
                  <div className="flex items-center gap-1.5 text-[#245243] mb-0.5">
                    <Code2 className="h-3 w-3" aria-hidden="true" />
                    <span className="font-mono text-[9px] uppercase tracking-wider">Backend</span>
                  </div>
                  <p className="text-xs font-semibold text-[#141413]">Node.js &amp; MongoDB</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
