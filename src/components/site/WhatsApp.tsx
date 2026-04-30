import { MessageCircle } from "lucide-react";

const WhatsApp = () => {
  return (
    <a
      href="https://wa.me/925200000000?text=Hello%20Jafri%20Enterprises%20—%20I%27d%20like%20to%20discuss%20a%20project."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-3 bg-espresso text-ivory pl-4 pr-5 py-3 shadow-elegant border border-bronze/40 hover:bg-bronze transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]"
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-bronze group-hover:bg-ivory transition-colors duration-500">
        <span className="absolute inset-0 rounded-full bg-bronze/40 animate-ping" />
        <MessageCircle className="w-4 h-4 text-ivory group-hover:text-espresso relative" strokeWidth={1.6} />
      </span>
      <span className="hidden sm:flex flex-col leading-tight">
        <span className="text-[0.6rem] uppercase tracking-[0.28em] text-bronze group-hover:text-ivory">Atelier</span>
        <span className="text-xs font-light">Speak with us</span>
      </span>
    </a>
  );
};

export default WhatsApp;
