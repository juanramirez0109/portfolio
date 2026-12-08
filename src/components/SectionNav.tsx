import { useCallback, useEffect, useState } from 'react';
import {
  Home,
  UserRound,
  Sparkles,
  BriefcaseBusiness,
  LayoutGrid,
  Cpu,
  Mail,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home', Icon: Home },
  { id: 'about', label: 'About', Icon: UserRound },
  { id: 'services', label: 'Services', Icon: Sparkles },
  { id: 'experience', label: 'Experience', Icon: BriefcaseBusiness },
  { id: 'projects', label: 'Projects', Icon: LayoutGrid },
  { id: 'skills', label: 'Skills', Icon: Cpu },
  { id: 'contact', label: 'Contact', Icon: Mail },
] as const;

function SectionNav() {
  const [activeId, setActiveId] = useState<(typeof NAV_ITEMS)[number]['id']>('hero');

  const updateActive = useCallback(() => {
    const docEl = document.documentElement;
    const scrollY = window.scrollY;
    const vh = window.innerHeight;
    const docHeight = docEl.scrollHeight;
    const bottomSlack = 80;

    // Last section is often shorter than the marker band; when the user reaches the page end,
    // keep the final nav item (Contact) active.
    if (docHeight > vh && scrollY + vh >= docHeight - bottomSlack) {
      setActiveId(NAV_ITEMS[NAV_ITEMS.length - 1].id);
      return;
    }

    const marker = scrollY + vh * 0.28;
    let current: (typeof NAV_ITEMS)[number]['id'] = NAV_ITEMS[0].id;
    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (!el) continue;
      const top = el.getBoundingClientRect().top + scrollY;
      if (top <= marker) current = item.id;
    }
    setActiveId(current);
  }, []);

  useEffect(() => {
    updateActive();
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        updateActive();
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [updateActive]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav
      className="pointer-events-none fixed left-[max(0.5rem,env(safe-area-inset-left,0px))] top-1/2 z-50 flex -translate-y-1/2 flex-col gap-2 max-[380px]:gap-1.5 sm:left-3 sm:gap-2.5 md:left-5 md:gap-3"
      aria-label="Section navigation"
    >
      {NAV_ITEMS.map(({ id, label, Icon }) => {
        const isActive = activeId === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => scrollToSection(id)}
            aria-label={`Go to ${label}`}
            aria-current={isActive ? 'true' : undefined}
            className={`group relative pointer-events-auto flex h-9 w-9 items-center justify-center overflow-visible rounded-full border backdrop-blur-md transition-all duration-300 sm:h-10 sm:w-10 md:h-11 md:w-11 ${
              isActive
                ? 'border-[#00F0FF]/35 bg-[#0a0a0a]/75 text-[#00F0FF] shadow-[0_0_16px_rgba(0,240,255,0.12)]'
                : 'border-white/[0.08] bg-[#0a0a0a]/45 text-[#E0E0E0]/55 hover:border-white/15 hover:bg-[#0a0a0a]/65 hover:text-[#E0E0E0]/85'
            } `}
          >
            <Icon className="h-[18px] w-[18px] md:h-5 md:w-5" strokeWidth={1.75} aria-hidden />
            <span
              aria-hidden
              className="pointer-events-none absolute left-full top-1/2 z-[60] ml-2.5 -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-md border border-white/[0.1] bg-[#0a0a0a]/90 px-2.5 py-1 text-xs font-medium tracking-wide text-[#E0E0E0]/95 opacity-0 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-md transition-[opacity,transform] duration-200 ease-out group-hover:translate-x-0 group-hover:opacity-100"
            >
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

export default SectionNav;
