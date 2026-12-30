import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2, Layers, Maximize2, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

function MultiScreenDesktopStage({ project, onOpenModal, prefersReducedMotion }) {
  const [featured, ...secondary] = project.screens;

  return (
    <div className="relative rounded-2xl border border-[#DCD6C8] bg-[#EDE9DF]/65 p-3.5 sm:p-4">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#4E4D47]">
          {project.index} · Web Operations Console
        </span>
        <span className="font-mono text-[10px] text-[#706E65]">
          Click to inspect
        </span>
      </div>

      {/* Primary Desktop Screen */}
      <motion.button
        type="button"
        onClick={() => onOpenModal(project, 0)}
        data-cursor="VIEW"
        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        className="group/desk relative block w-full overflow-hidden rounded-xl border border-[#141413]/20 bg-[#0B0B0F] p-1 text-left transition-all duration-300 hover:border-[#B8502B] hover:shadow-[0_14px_28px_-14px_rgba(20,20,19,0.35)]"
        aria-label={`Inspect ${featured.caption} screen`}
      >
        <div className="relative overflow-hidden rounded-lg aspect-[16/10]">
          <img
            src={featured.image}
            alt={featured.alt}
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
          <span className="pointer-events-none absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#141413]/75 text-[#F6F4EF] opacity-0 transition-opacity group-hover/desk:opacity-100">
            <Maximize2 className="h-3 w-3" aria-hidden="true" />
          </span>
        </div>
      </motion.button>

      {/* Secondary Desktop Thumbnails */}
      {secondary.length > 0 && (
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          {secondary.map((scr, idx) => (
            <motion.button
              key={scr.id}
              type="button"
              onClick={() => onOpenModal(project, idx + 1)}
              data-cursor="VIEW"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="group/sub relative overflow-hidden rounded-lg border border-[#141413]/20 bg-[#0B0B0F] p-0.5 text-left transition-all duration-300 hover:border-[#B8502B]"
              aria-label={`Inspect ${scr.caption} screen`}
            >
              <div className="relative overflow-hidden rounded-md aspect-[16/10]">
                <img
                  src={scr.image}
                  alt={scr.alt}
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
                <span className="pointer-events-none absolute top-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#141413]/75 text-[#F6F4EF] opacity-0 transition-opacity group-hover/sub:opacity-100">
                  <Maximize2 className="h-2.5 w-2.5" aria-hidden="true" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
}

function MultiScreenPhoneStage({ project, onOpenModal, prefersReducedMotion }) {
  return (
    <div className="relative rounded-2xl border border-[#DCD6C8] bg-[#EDE9DF]/65 p-3.5 sm:p-4">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#4E4D47]">
          {project.index} · Mobile Interface
        </span>
        <span className="font-mono text-[10px] text-[#706E65]">
          Click to inspect
        </span>
      </div>

      {/* Clean 3-Screen Mobile Showcase without chips */}
      <div className="grid grid-cols-3 gap-2.5 items-end">
        {project.screens.map((scr, i) => (
          <motion.button
            key={scr.id}
            type="button"
            onClick={() => onOpenModal(project, i)}
            data-cursor="VIEW"
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="group/phone relative overflow-hidden rounded-xl border border-[#141413]/20 bg-[#0B1220] p-1 text-left transition-all duration-300 hover:border-[#B8502B] hover:shadow-[0_12px_24px_-12px_rgba(20,20,19,0.35)]"
            aria-label={`Inspect ${scr.caption} screen`}
          >
            <div className="relative overflow-hidden rounded-lg aspect-[9/17.5]">
              <img
                src={scr.image}
                alt={scr.alt}
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
              <span className="pointer-events-none absolute top-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#141413]/65 text-[#F6F4EF] opacity-0 transition-opacity group-hover/phone:opacity-100">
                <Maximize2 className="h-2.5 w-2.5" aria-hidden="true" />
              </span>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedModal, setSelectedModal] = useState(null);
  const sectionRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!selectedModal) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedModal]);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      const images = gsap.utils.toArray('.project-parallax-img');
      images.forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.05, yPercent: -2 },
          {
            scale: 1,
            yPercent: 2,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('.project-showcase-card'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const openProjectModal = (project, screenIndex = 0) => {
    setSelectedModal({ project, screenIndex });
  };

  return (
    <section id="projects" ref={sectionRef} className="relative py-14 sm:py-18 lg:py-20 border-t border-[#DCD6C8]/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="03"
          eyebrow="Featured Projects"
          title={
            <>
              Selected builds &amp;{' '}
              <span className="font-serif italic font-normal text-[#B8502B]">
                production architecture
              </span>
              .
            </>
          }
          description="Enterprise e-commerce, companion administrative dashboards, and production mobile HRMS interfaces."
        />

        <div className="space-y-7 lg:space-y-8">
          {PROJECTS.map((project, idx) => {
            const isEven = idx % 2 === 1;
            const hasMultiScreens = Array.isArray(project.screens) && project.screens.length > 0;

            return (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="project-showcase-card group rounded-2xl border border-[#DCD6C8] bg-[#FFFFFF] p-4 sm:p-6 shadow-[0_16px_42px_-28px_rgba(20,20,19,0.12)] transition-all duration-300 hover:border-[#141413]/35"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                  {/* Showcase Visual */}
                  <div
                    className={`lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    {hasMultiScreens ? (
                      project.screenLayout === 'desktop' ? (
                        <MultiScreenDesktopStage
                          project={project}
                          onOpenModal={openProjectModal}
                          prefersReducedMotion={prefersReducedMotion}
                        />
                      ) : (
                        <MultiScreenPhoneStage
                          project={project}
                          onOpenModal={openProjectModal}
                          prefersReducedMotion={prefersReducedMotion}
                        />
                      )
                    ) : (
                      <button
                        type="button"
                        onClick={() => openProjectModal(project, 0)}
                        data-cursor="EXPLORE"
                        className="relative block w-full overflow-hidden rounded-2xl border border-[#EDE9DF] bg-[#EDE9DF] aspect-[16/10] text-left focus-visible:outline-[#B8502B]"
                        aria-label={`Inspect ${project.title} project details`}
                      >
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          decoding="async"
                          className="project-parallax-img h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="pointer-events-none absolute top-3 left-3 rounded-full bg-[#F6F4EF]/92 backdrop-blur-sm border border-[#DCD6C8] px-3 py-0.5 font-mono text-[10px] font-medium text-[#141413]">
                          {project.index} · {project.category}
                        </div>
                      </button>
                    )}
                  </div>

                  {/* Project Narrative & Stack */}
                  <div
                    className={`lg:col-span-7 flex flex-col justify-between ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className="font-mono text-[11px] tracking-[0.14em] text-[#B8502B] uppercase">
                          Project {project.index}
                        </span>
                        <span className="h-px w-6 bg-[#DCD6C8]" aria-hidden="true" />
                        <span className="font-mono text-[11px] text-[#706E65]">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-extrabold tracking-[-0.03em] text-[#141413]">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 font-serif italic text-lg text-[#4E4D47]">
                        {project.subtitle}
                      </p>

                      <p className="mt-2.5 text-sm text-[#4E4D47] leading-relaxed">
                        {project.description}
                      </p>

                      {/* Key Features */}
                      <ul className="mt-4 space-y-1.5">
                        {project.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-xs text-[#141413] leading-relaxed"
                          >
                            <CheckCircle2
                              className="h-3.5 w-3.5 shrink-0 text-[#245243] mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Technology Badges */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[#DCD6C8] bg-[#F6F4EF] px-2.5 py-0.5 font-mono text-[10px] text-[#141413]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-5 pt-4 border-t border-[#EDE9DF] flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => openProjectModal(project, 0)}
                        data-cursor="OPEN"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-4 py-2 text-xs font-semibold text-[#F6F4EF] transition-colors hover:bg-[#B8502B]"
                      >
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Architecture Details</span>
                      </button>

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-[#DCD6C8] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#141413] transition-colors hover:border-[#141413] hover:bg-[#EDE9DF]"
                      >
                        <span>View Repository</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Case Study / Architecture Modal */}
      <AnimatePresence>
        {selectedModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-lenis-prevent
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/55 backdrop-blur-sm p-4 sm:p-6"
            onClick={() => setSelectedModal(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl border border-[#DCD6C8] bg-[#F6F4EF] p-5 sm:p-7 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedModal(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCD6C8] bg-[#FFFFFF] text-[#141413] transition-colors hover:bg-[#141413] hover:text-[#F6F4EF]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-[11px] tracking-[0.14em] text-[#B8502B] uppercase">
                Project {selectedModal.project.index} · {selectedModal.project.category}
              </span>
              <h3
                id="project-modal-title"
                className="mt-1 text-xl sm:text-2xl font-extrabold tracking-[-0.03em] text-[#141413] pr-10"
              >
                {selectedModal.project.title}
              </h3>
              <p className="mt-0.5 font-serif italic text-lg text-[#4E4D47]">
                {selectedModal.project.subtitle}
              </p>

              {Array.isArray(selectedModal.project.screens) &&
              selectedModal.project.screens.length > 0 ? (
                selectedModal.project.screenLayout === 'desktop' ? (
                  <div className="mt-4 rounded-xl border border-[#DCD6C8] bg-[#EDE9DF] p-3.5 sm:p-4 space-y-3">
                    <div
                      className={`rounded-xl border-2 bg-[#0B0B0F] p-1 ${
                        selectedModal.screenIndex === 0
                          ? 'border-[#B8502B]'
                          : 'border-[#141413]/20'
                      }`}
                    >
                      <div className="overflow-hidden rounded-lg aspect-[16/10]">
                        <img
                          src={selectedModal.project.screens[selectedModal.screenIndex]?.image || selectedModal.project.screens[0].image}
                          alt={selectedModal.project.screens[selectedModal.screenIndex]?.alt || selectedModal.project.screens[0].alt}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <p className="mt-1.5 pb-0.5 text-center font-mono text-[10px] text-[#F6F4EF]">
                        {selectedModal.project.screens[selectedModal.screenIndex]?.caption || selectedModal.project.screens[0].caption}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      {selectedModal.project.screens.map((scr, idx) => (
                        <button
                          key={scr.id}
                          type="button"
                          onClick={() =>
                            setSelectedModal((prev) => (prev ? { ...prev, screenIndex: idx } : prev))
                          }
                          className={`rounded-lg border-2 bg-[#0B0B0F] p-0.5 text-left transition-colors ${
                            selectedModal.screenIndex === idx
                              ? 'border-[#B8502B]'
                              : 'border-[#141413]/20 opacity-80 hover:opacity-100'
                          }`}
                        >
                          <div className="overflow-hidden rounded-md aspect-[16/10]">
                            <img
                              src={scr.image}
                              alt={scr.alt}
                              className="h-full w-full object-cover object-top"
                            />
                          </div>
                          <p className="mt-1 pb-0.5 text-center font-mono text-[9px] text-[#F6F4EF]">
                            {scr.label}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 rounded-xl border border-[#DCD6C8] bg-[#EDE9DF] p-3.5 sm:p-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {selectedModal.project.screens.map((scr, idx) => (
                        <div
                          key={scr.id}
                          className={`rounded-xl border-2 bg-[#0B1220] p-1 ${
                            selectedModal.screenIndex === idx
                              ? 'border-[#B8502B]'
                              : 'border-[#141413]/20'
                          }`}
                        >
                          <div className="overflow-hidden rounded-lg aspect-[9/18]">
                            <img
                              src={scr.image}
                              alt={scr.alt}
                              className="h-full w-full object-cover object-top"
                            />
                          </div>
                          <p className="mt-1.5 pb-0.5 text-center font-mono text-[10px] text-[#F6F4EF]">
                            {scr.caption}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              ) : (
                <div className="mt-4 overflow-hidden rounded-xl border border-[#DCD6C8] aspect-[16/10] bg-[#EDE9DF]">
                  <img
                    src={selectedModal.project.image}
                    alt={selectedModal.project.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <div className="mt-5 space-y-4">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#706E65] mb-1">
                    Overview
                  </h4>
                  <p className="text-sm text-[#141413] leading-relaxed">
                    {selectedModal.project.modalOverview || selectedModal.project.description}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#706E65] mb-1">
                    Architecture Note
                  </h4>
                  <p className="text-sm text-[#4E4D47] leading-relaxed">
                    {selectedModal.project.architectureNote}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#706E65] mb-2">
                    Capabilities
                  </h4>
                  <ul className="grid grid-cols-1 gap-2">
                    {(selectedModal.project.modalCapabilities || selectedModal.project.features).map(
                      (feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 rounded-lg border border-[#DCD6C8] bg-[#FFFFFF] px-3 py-2 text-xs text-[#141413] leading-relaxed"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-[#245243] mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ),
                    )}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedModal.project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#DCD6C8] bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] text-[#141413]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
