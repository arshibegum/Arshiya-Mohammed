export default function SectionHeader({ index, eyebrow, title, description }) {
  return (
    <div className="mb-8 md:mb-10 grid grid-cols-1 lg:grid-cols-12 gap-4 items-end border-b border-[#DCD6C8] pb-5">
      <div className="lg:col-span-7">
        <div className="flex items-center gap-2.5 mb-2.5">
          <span className="font-mono text-[11px] tracking-[0.18em] text-[#B8502B] uppercase">
            {index}
          </span>
          <span className="h-px w-6 bg-[#DCD6C8]" aria-hidden="true" />
          <span className="font-mono text-[11px] tracking-[0.18em] text-[#706E65] uppercase">
            {eyebrow}
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl lg:text-[2.35rem] font-bold tracking-[-0.03em] text-[#141413] leading-[1.1]">
          {title}
        </h2>
      </div>
      {description && (
        <div className="lg:col-span-5">
          <p className="text-sm sm:text-[15px] text-[#4E4D47] leading-relaxed max-w-lg">
            {description}
          </p>
        </div>
      )}
    </div>
  );
}
