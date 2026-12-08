import { Mail, Linkedin, Phone, LayoutGrid, FileText } from 'lucide-react';
import { PROFILE } from '@/data/profile';

const ICON_LINK =
  'p-2 rounded-full border border-[#222] hover:border-[#00F0FF] hover:glow-cyan transition-all duration-300';

function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center px-4 sm:px-6 lg:px-8"
    >
      <div className="absolute top-8 right-8 z-20 flex gap-4">
        <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={ICON_LINK}>
          <Linkedin className="w-5 h-5 text-[#E0E0E0] hover:text-[#00F0FF]" />
        </a>
        <a href={`mailto:${PROFILE.email}`} aria-label="Email" className={ICON_LINK}>
          <Mail className="w-5 h-5 text-[#E0E0E0] hover:text-[#00F0FF]" />
        </a>
        <a href={`tel:${PROFILE.phoneE164}`} aria-label="Phone" className={ICON_LINK}>
          <Phone className="w-5 h-5 text-[#E0E0E0] hover:text-[#00F0FF]" />
        </a>
      </div>

      <div className="z-10 flex w-full max-w-7xl flex-col items-center text-center">
        <div className="relative mb-8">
          <div
            className="absolute -inset-3 rounded-full bg-gradient-to-br from-[#00F0FF]/40 to-[#7000FF]/40 blur-2xl"
            aria-hidden
          />
          <div className="relative rounded-full bg-gradient-to-br from-[#00F0FF] to-[#7000FF] p-[3px] shadow-[0_0_40px_rgba(0,240,255,0.25)]">
            <img
              src={PROFILE.photoUrl}
              alt={`Portrait of ${PROFILE.name}`}
              width={176}
              height={176}
              decoding="async"
              fetchPriority="high"
              className="h-32 w-32 rounded-full border-4 border-[#050505] object-cover sm:h-40 sm:w-40 lg:h-44 lg:w-44"
            />
          </div>
        </div>

        <h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            textShadow: '0 0 40px rgba(0, 240, 255, 0.3)',
          }}
        >
          {PROFILE.name.toUpperCase()}
        </h1>

        <p
          className="mx-auto max-w-[100vw] px-3 text-[#E0E0E0]/80 uppercase whitespace-nowrap"
          style={{
            fontSize: 'clamp(0.6rem, 2.35vw, 1.5rem)',
            letterSpacing: '0.06em',
          }}
        >
          {PROFILE.headline}
        </p>
        <p className="mt-3 text-sm text-[#E0E0E0]/55 sm:text-base">{PROFILE.subheadline}</p>

        <div className="mt-8 grid w-full max-w-md grid-cols-2 gap-3 sm:max-w-lg sm:gap-4">
          <button
            type="button"
            onClick={scrollToProjects}
            className="inline-flex h-11 w-full min-w-0 items-center justify-center gap-2 rounded-full border border-[#00F0FF]/50 bg-[#00F0FF]/10 px-3 text-xs font-medium text-[#00F0FF] hover:border-[#00F0FF] hover:bg-[#00F0FF]/20 hover:glow-cyan sm:h-12 sm:px-4 sm:text-sm transition-all duration-300"
          >
            <LayoutGrid className="h-4 w-4 shrink-0" aria-hidden />
            <span className="truncate">Explore Projects</span>
          </button>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-full min-w-0 items-center justify-center gap-2 rounded-full border border-[#222] px-3 text-xs font-medium text-[#E0E0E0] hover:border-[#00F0FF] hover:text-[#00F0FF] sm:h-12 sm:px-4 sm:text-sm transition-all duration-300"
          >
            <FileText className="h-4 w-4 shrink-0 text-[#00F0FF]/80" aria-hidden />
            <span className="truncate">View Resume</span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[#E0E0E0]/40">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="h-12 w-px bg-gradient-to-b from-[#00F0FF]/50 to-transparent" />
      </div>

      <div className="absolute left-8 top-1/4 h-32 w-px bg-gradient-to-b from-transparent via-[#00F0FF]/30 to-transparent" />
      <div className="absolute bottom-1/4 right-8 h-32 w-px bg-gradient-to-b from-transparent via-[#7000FF]/30 to-transparent" />
    </section>
  );
}

export default Hero;
