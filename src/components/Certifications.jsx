import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, BadgeCheck, Calendar, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { CERTIFICATIONS_INFO } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import SectionHeader from './SectionHeader';

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);
  const scrollContainerRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!selectedCert) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedCert]);

  const scrollByCard = (direction) => {
    if (!scrollContainerRef.current) return;
    const offset = direction * 376;
    scrollContainerRef.current.scrollBy({
      left: offset,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="certifications"
      className="relative py-14 sm:py-18 lg:py-20 border-t border-[#DCD6C8]/70 bg-[#EDE9DF]/35"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="06"
          eyebrow="Certifications"
          title={
            <>
              Verified{' '}
              <span className="font-serif italic font-normal text-[#B8502B]">
                certifications
              </span>{' '}
              &amp; credentials.
            </>
          }
          description="Industry certifications across MongoDB, GitHub, SQL, Oracle Java, and Postman API fundamentals."
        />

        {/* Carousel Controls */}
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#706E65]">
            {CERTIFICATIONS_INFO.items.length} Credentials
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Scroll certificates left"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCD6C8] bg-[#FFFFFF] text-[#141413] transition-colors hover:border-[#141413] hover:bg-[#141413] hover:text-[#F6F4EF]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Scroll certificates right"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCD6C8] bg-[#FFFFFF] text-[#141413] transition-colors hover:border-[#141413] hover:bg-[#141413] hover:text-[#F6F4EF]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Track */}
        <div
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
        >
          {CERTIFICATIONS_INFO.items.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              className="group w-[82vw] sm:w-[340px] lg:w-[356px] shrink-0 snap-start flex flex-col justify-between rounded-2xl border border-[#DCD6C8] bg-[#FFFFFF] p-4 transition-all duration-300 hover:border-[#141413]/35 hover:shadow-[0_14px_34px_-22px_rgba(20,20,19,0.14)]"
            >
              <div>
                {/* Certificate Image Preview */}
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  data-cursor="VIEW"
                  className="relative mb-3.5 block w-full overflow-hidden rounded-xl border border-[#EDE9DF] bg-[#F6F4EF] aspect-[16/11] text-left focus-visible:outline-[#B8502B]"
                  aria-label={`View full ${cert.title} certificate`}
                >
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate issued by ${cert.issuer}`}
                    decoding="async"
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${cert.imageClass}`}
                  />
                  <span className="pointer-events-none absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#141413]/75 text-[#F6F4EF] opacity-0 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>

                <div className="flex items-center justify-between mb-1.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#B8502B]">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{cert.issuer}</span>
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[#706E65]">
                    {cert.index}
                  </span>
                </div>

                <h3 className="text-sm sm:text-[15px] font-bold tracking-[-0.02em] text-[#141413] leading-snug">
                  {cert.title}
                </h3>

                <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#4E4D47]">
                  <Calendar className="h-3 w-3 text-[#706E65]" aria-hidden="true" />
                  <span>{cert.date}</span>
                </p>
              </div>

              <div className="mt-3.5 pt-3 border-t border-[#EDE9DF]">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#706E65] truncate max-w-full">
                  <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#245243]" aria-hidden="true" />
                  <span className="truncate">{cert.credentialId}</span>
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-lenis-prevent
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/65 backdrop-blur-sm p-4 sm:p-6"
            onClick={() => setSelectedCert(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl border border-[#DCD6C8] bg-[#F6F4EF] p-5 sm:p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCD6C8] bg-[#FFFFFF] text-[#141413] transition-colors hover:bg-[#141413] hover:text-[#F6F4EF]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B8502B]">
                {selectedCert.issuer}
              </p>
              <h4
                id="cert-modal-title"
                className="mt-1 text-lg sm:text-xl font-bold text-[#141413] pr-10"
              >
                {selectedCert.title}
              </h4>

              <div className="mt-4 overflow-hidden rounded-xl border border-[#DCD6C8] bg-[#FFFFFF]">
                <img
                  src={selectedCert.image}
                  alt={`${selectedCert.title} certificate`}
                  className="w-full h-auto max-h-[65vh] object-contain mx-auto"
                />
              </div>

              <p className="mt-4 font-mono text-xs text-[#4E4D47]">
                {selectedCert.date} · {selectedCert.credentialId}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
