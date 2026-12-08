import { ArrowDownToLine } from 'lucide-react';

function ScrollToEndButton() {
  const scrollToEnd = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth',
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToEnd}
      aria-label="Scroll to the end"
      className="group fixed bottom-[max(2rem,env(safe-area-inset-bottom,0px))] right-[max(2rem,env(safe-area-inset-right,0px))] z-50 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#00F0FF]/35 bg-[#0a0a0a]/75 text-[#00F0FF] shadow-[0_0_16px_rgba(0,240,255,0.12)] backdrop-blur-md transition-all duration-300 hover:border-[#00F0FF] hover:bg-[#00F0FF]/10 hover:glow-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]/70"
    >
      <ArrowDownToLine className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
    </button>
  );
}

export default ScrollToEndButton;
