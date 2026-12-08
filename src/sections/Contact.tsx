import { Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '@/data/profile';

const SECONDARY_BUTTON =
  'group flex items-center gap-3 px-8 py-4 border border-[#222] rounded-full text-[#E0E0E0] hover:border-[#00F0FF] hover:text-[#00F0FF] hover:glow-cyan transition-all duration-300';

function Contact() {
  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#00F0FF]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#7000FF]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#E0E0E0] mb-6">
            GET IN TOUCH WITH <span className="text-gradient">ME</span>
          </h2>
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-[#E0E0E0]/65 sm:text-lg">
            Reach out about full-stack AI products, multi-agent systems, rapid prototypes, or roles where I can help ship
            AI to production.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 flex-wrap">
          <a
            href={`mailto:${PROFILE.email}`}
            className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#00F0FF] to-[#00F0FF]/80 rounded-full text-[#050505] font-semibold hover:shadow-lg hover:shadow-[#00F0FF]/30 transition-all duration-300"
          >
            <Mail className="w-5 h-5" />
            {PROFILE.email}
          </a>
          <a href={`tel:${PROFILE.phoneE164}`} className={SECONDARY_BUTTON}>
            <Phone className="w-5 h-5" />
            {PROFILE.phoneDisplay}
          </a>
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className={SECONDARY_BUTTON}>
            <Linkedin className="w-5 h-5" />
            Connect on LinkedIn
          </a>
        </div>

        <footer className="text-center pt-8 border-t border-[#222]">
          <p className="text-[#E0E0E0]/40 text-sm">
            © {new Date().getFullYear()} {PROFILE.name}. Built with React & Three.js.
          </p>
        </footer>
      </div>
    </section>
  );
}

export default Contact;
