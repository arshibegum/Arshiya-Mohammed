import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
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
    <section
      id="experience"
      className="relative py-14 sm:py-18 lg:py-20 border-t border-[#DCD6C8]/70 bg-[#EDE9DF]/35"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="02"
          eyebrow="Experience"
          title={
            <>
              Industry{' '}
              <span className="font-serif italic font-normal text-[#B8502B]">
                experience
              </span>
              .
            </>
          }
          description="Hands-on engineering experience contributing to an active production Flutter HRMS application."
        />

        <div ref={timelineRef} className="relative w-full pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-px bg-[#DCD6C8]"
          />
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-[2px] origin-top bg-[#B8502B]"
          />

          <div className="space-y-6">
            {EXPERIENCE.map((item, idx) => {
              const isOngoing = item.status === 'Ongoing';

              return (
                <motion.article
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="relative rounded-2xl border border-[#DCD6C8] bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_14px_34px_-24px_rgba(20,20,19,0.14)]"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] sm:-left-[34px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#F6F4EF] ${
                      isOngoing ? 'bg-[#245243]' : 'bg-[#B8502B]'
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                            isOngoing
                              ? 'bg-[#245243]/10 text-[#245243] border border-[#245243]/25'
                              : 'bg-[#EDE9DF] text-[#4E4D47] border border-[#DCD6C8]'
                          }`}
                        >
                          {isOngoing && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#245243]" aria-hidden="true" />
                          )}
                          {item.status}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#706E65]">
                          <Calendar className="h-3 w-3" aria-hidden="true" />
                          {item.period}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-extrabold tracking-[-0.03em] text-[#141413]">
                        {item.organization}
                      </h3>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B8502B]">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{item.role}</span>
                      </p>
                    </div>

                    {item.repoUrl && (
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#DCD6C8] bg-[#F6F4EF] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#141413] transition-colors hover:border-[#141413] hover:bg-[#141413] hover:text-[#F6F4EF]"
                      >
                        <span>github.com/arshibegum/TheDayHR</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <p className="mt-3.5 text-sm sm:text-[15px] text-[#141413] leading-relaxed">
                    {item.description}
                  </p>

                  {Array.isArray(item.responsibilities) && item.responsibilities.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-[#EDE9DF]">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#706E65] mb-2.5">
                        Key Responsibilities &amp; Contributions
                      </p>
                      <ul className="space-y-2">
                        {item.responsibilities.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4E4D47] leading-relaxed"
                          >
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-[#245243] mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-4 pt-3.5 border-t border-[#EDE9DF] flex flex-wrap gap-1.5">
                    {item.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-[#DCD6C8] bg-[#F6F4EF] px-2.5 py-0.5 font-mono text-[10px] text-[#141413]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
