import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const timelineRef = useRef(null);
  const progressLineRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !timelineRef.current || !progressLineRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 80%',
            end: 'bottom 70%',
            scrub: true,
          },
        },
      );
    }, timelineRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section id="education" className="relative py-14 sm:py-18 lg:py-20 border-t border-[#DCD6C8]/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="05"
          eyebrow="Education"
          title={
            <>
              Academic{' '}
              <span className="font-serif italic font-normal text-[#B8502B]">
                timeline
              </span>
              .
            </>
          }
          description="Academic progression from intermediate science foundations to Computer Science and Engineering."
        />

        <div ref={timelineRef} className="relative w-full pl-7 sm:pl-10">
          {/* Static background track */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-px bg-[#DCD6C8]"
          />
          {/* GSAP Scroll-Driven Progress Line */}
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-[2px] origin-top bg-[#B8502B]"
          />

          <div className="space-y-6">
            {EDUCATION_TIMELINE.map((edu, idx) => (
              <motion.article
                key={edu.id}
                initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-2xl border border-[#DCD6C8] bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_14px_34px_-24px_rgba(20,20,19,0.12)]"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] sm:-left-[34px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#F6F4EF] ${
                    edu.isCurrent ? 'bg-[#245243]' : 'bg-[#B8502B]'
                  }`}
                />

                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div className="min-w-0">
                    {edu.location && (
                      <p className="mb-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#706E65]">
                        <MapPin className="h-3 w-3 text-[#B8502B]" aria-hidden="true" />
                        <span>{edu.location}</span>
                      </p>
                    )}

                    <h3 className="text-xl sm:text-2xl font-extrabold tracking-[-0.03em] text-[#141413]">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm sm:text-[15px] font-medium text-[#4E4D47]">
                      <GraduationCap className="h-4 w-4 shrink-0 text-[#B8502B]" aria-hidden="true" />
                      <span>{edu.program}</span>
                    </p>
                  </div>

                  {/* Plain Editorial Score (No Box) */}
                  <p className="text-base sm:text-lg font-bold tracking-[-0.02em] text-[#141413] shrink-0 sm:pt-1">
                    {edu.scoreText}
                  </p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-[#EDE9DF] flex flex-wrap gap-x-5 gap-y-1.5">
                  {edu.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 text-xs text-[#4E4D47]"
                    >
                      <span className="h-1 w-1 rounded-xs bg-[#B8502B]" aria-hidden="true" />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
