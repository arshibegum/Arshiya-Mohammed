import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-[#DCD6C8] bg-[#EDE9DF]/55 py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="text-xs font-medium text-[#4E4D47] hover:text-[#B8502B] transition-colors"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 rounded-full border border-[#DCD6C8] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#141413] transition-colors hover:border-[#141413] hover:bg-[#141413] hover:text-[#F6F4EF]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 pt-5 border-t border-[#DCD6C8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[11px] text-[#706E65]">
          <p>© {CURRENT_YEAR} {PERSONAL_INFO.shortName}. Software &amp; Flutter Developer Portfolio.</p>
          <p>Class of 2027 · Computer Science &amp; Engineering</p>
        </div>
      </div>
    </footer>
  );
}
