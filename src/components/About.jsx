import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Database, Layers, Smartphone } from 'lucide-react';
import { ABOUT_INTERESTS, EDUCATION, PERSONAL_INFO } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const SYSTEM_LAYERS = [
  {
    icon: Smartphone,
    layer: '01 · Mobile & Web',
    title: 'Flutter, Riverpod & Melos',
    accent: 'text-[#B8502B]',
  },
  {
    icon: Layers,
    layer: '02 · Backend & Auth',
    title: 'Node.js, JWT & RBAC',
    accent: 'text-[#245243]',
  },
  {
    icon: Database,
    layer: '03 · AI & Storage',
    title: 'MongoDB, Redis & Gemini',
    accent: 'text-[#141413]',
  },
];

export default function About() {
  const sectionRef = useRef(null);
  const visualRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (visualRef.current) {
        gsap.fromTo(
          visualRef.current,
          { y: 16 },
          {
            y: -16,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section id="about" ref={sectionRef} className="relative py-14 sm:py-18 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title={
            <>
              Engineering practical software with{' '}
              <span className="font-serif italic font-normal text-[#B8502B]">
                clarity &amp; craft
              </span>
              .
            </>
          }
          description="Computer Science Engineering undergraduate (Batch of 2027) building responsive mobile apps and backend-integrated systems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Compact Editorial Portrait Frame */}
          <div ref={visualRef} className="lg:col-span-4 max-w-xs mx-auto lg:max-w-none w-full">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group relative rounded-2xl border border-[#DCD6C8] bg-[#FFFFFF] p-3.5 shadow-[0_18px_45px_-28px_rgba(20,20,19,0.16)]"
            >
              <div className="relative overflow-hidden rounded-xl bg-[#EDE9DF] aspect-[4/4.3]">
                <img
                  src={PERSONAL_INFO.portrait}
                  alt="Portrait of Arshiya Mohammed"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute top-2.5 left-2.5 rounded-full border border-[#DCD6C8]/80 bg-[#F6F4EF]/92 backdrop-blur-sm px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#141413]">
                  Class of {PERSONAL_INFO.graduationYear}
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 px-0.5">
                <div>
                  <p className="text-sm font-bold tracking-[-0.02em] text-[#141413]">
                    {PERSONAL_INFO.shortName}
                  </p>
                  <p className="font-mono text-[11px] text-[#706E65]">
                    {EDUCATION.institution} · B.Tech CSE
                  </p>
                </div>
                <span className="font-mono text-[11px] font-medium text-[#B8502B]">
                  CGPA {EDUCATION.cgpa}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Narrative Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 space-y-5"
          >
            <p className="text-lg sm:text-xl font-medium text-[#141413] leading-[1.45]">
              Full-Stack &amp; Flutter Developer experienced in building cross-platform mobile and
              web applications using{' '}
              <span className="underline decoration-[#B8502B]/45 decoration-2 underline-offset-4">
                Flutter, Dart, Node.js, Express.js, and MongoDB
              </span>
              .
            </p>

            <p className="text-sm sm:text-base text-[#4E4D47] leading-[1.7]">
              Skilled in{' '}
              <span className="font-medium text-[#141413]">
                Clean Architecture, Riverpod, and RESTful APIs with JWT/RBAC security
              </span>
              , and experienced in delivering{' '}
              <span className="font-medium text-[#141413]">
                AI automation, payment integration, and biometric verification workflows
              </span>{' '}
              backed by automated tests.
            </p>

            {/* Compact System Stack Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {SYSTEM_LAYERS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.layer}
                    className="rounded-xl border border-[#DCD6C8] bg-[#FFFFFF] px-3.5 py-3 transition-colors hover:border-[#141413]/35"
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <Icon className={`h-3.5 w-3.5 ${item.accent}`} aria-hidden="true" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#706E65]">
                        {item.layer}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[#141413]">{item.title}</p>
                  </div>
                );
              })}
            </div>

            {/* Core Areas of Interest */}
            <div className="pt-3 border-t border-[#DCD6C8]">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#706E65] mb-2.5">
                Core Areas of Interest
              </p>
              <div className="flex flex-wrap gap-2">
                {ABOUT_INTERESTS.map((interest) => (
                  <span
                    key={interest}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DCD6C8] bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#141413] transition-colors hover:border-[#B8502B] hover:text-[#B8502B]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#B8502B]" aria-hidden="true" />
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
