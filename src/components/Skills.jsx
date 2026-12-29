import { motion } from 'motion/react';
import { Code2, Cpu, Database, Layers, Server, Smartphone, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import SectionHeader from './SectionHeader';

const CATEGORY_ICONS = {
  languages: Code2,
  frontend: Smartphone,
  backend: Server,
  databases: Database,
  cloud: Layers,
  tools: Wrench,
};

const CORE_STACK = ['Flutter', 'Dart', 'Riverpod', 'Clean Architecture', 'Node.js', 'Express.js', 'MongoDB', 'Redis'];

export default function Skills() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="skills"
      className="relative py-14 sm:py-18 lg:py-20 border-t border-[#DCD6C8]/70 bg-[#EDE9DF]/35"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="04"
          eyebrow="Technical Skills"
          title={
            <>
              Engineering stack centered on{' '}
              <span className="font-serif italic font-normal text-[#B8502B]">
                Flutter &amp; backend systems
              </span>
              .
            </>
          }
          description="Core languages, mobile frameworks, backend integration, databases, tooling, and computer science fundamentals."
        />

        {/* High-Contrast Core Stack Spotlight Bar */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 rounded-2xl bg-[#141413] text-[#F6F4EF] px-5 py-4 sm:px-7 sm:py-5 shadow-[0_18px_40px_-24px_rgba(20,20,19,0.45)]"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            <div className="flex items-center gap-2.5 shrink-0">
              <Layers className="h-4 w-4 text-[#B8502B]" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F6F4EF]/75">
                Primary Engineering Stack
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
              {CORE_STACK.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-5 text-sm font-semibold">
                  <span>{item}</span>
                  {idx < CORE_STACK.length - 1 && (
                    <span className="h-1 w-1 rounded-full bg-[#B8502B]" aria-hidden="true" />
                  )}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Clean 6-Category Editorial Grid (Left-Ruled Typography, No Inner Boxes) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SKILL_CATEGORIES.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.id] || Cpu;
            const singleCol =
              group.id === 'frontend' || group.id === 'backend' || group.id === 'cloud';

            return (
              <motion.article
                key={group.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col justify-between rounded-2xl border border-[#DCD6C8] bg-[#FFFFFF] p-5 sm:p-6 transition-all duration-300 hover:border-[#141413]/35 hover:shadow-[0_16px_38px_-24px_rgba(20,20,19,0.14)]"
              >
                <div>
                  <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#EDE9DF]">
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className="h-4 w-4 text-[#B8502B] transition-transform duration-300 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <h3 className="text-sm sm:text-base font-bold tracking-[-0.02em] text-[#141413]">
                        {group.category}
                      </h3>
                    </div>
                    <span className="font-serif italic text-lg text-[#706E65] group-hover:text-[#B8502B] transition-colors">
                      {group.index}
                    </span>
                  </div>

                  <p className="text-xs text-[#4E4D47] leading-relaxed mb-5">
                    {group.summary}
                  </p>
                </div>

                {/* Left-Accented Typographic Items */}
                <ul
                  className={`grid gap-x-4 gap-y-2.5 ${
                    singleCol ? 'grid-cols-1' : 'grid-cols-2'
                  }`}
                >
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="border-l-2 border-[#DCD6C8] pl-3 py-0.5 text-xs sm:text-[13px] font-semibold text-[#141413] transition-colors duration-200 hover:border-[#B8502B] hover:text-[#B8502B]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
