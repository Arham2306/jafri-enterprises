import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-leather.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-espresso">
      {/* Image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Cognac leather jacket draped on a vintage atelier mannequin"
          className="h-full w-full object-cover animate-slow-zoom"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-hero-veil" />
        {/* Gradient overlay for better text contrast */}
        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-end pb-16 md:pb-32 pt-28 md:pt-40">
        <div className="container">
          <div className="max-w-3xl animate-fade-up">
            <p className="eyebrow text-ivory/80 mb-6">
              Leather Maison · Since 1986
            </p>
            <h1 className="display-serif text-ivory text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] text-balance">
              Crafting Premium Leather.
              <span className="block italic text-camel/95 mt-2">
                Engineering Global Trust.
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-ivory/75 text-base md:text-lg leading-relaxed font-light">
              An atelier of master craftsmen and a global manufacturing partner —
              producing collectible leather goods and private-label collections
              for the world's most discerning houses.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button asChild variant="maison" size="lg" className="hover:-translate-y-1 transition-transform duration-300">
                <a href="#rfq">Request Consultation</a>
              </Button>
              <Button asChild variant="ivory" size="lg" className="hover:-translate-y-1 transition-transform duration-300">
                <a href="#collections">Explore Collections</a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom hairline */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-bronze/60 to-transparent" />

      {/* Side caption */}
      <div className="hidden lg:flex absolute right-8 top-1/2 -rotate-90 origin-right text-ivory/50 text-[0.65rem] tracking-[0.5em] uppercase">
        Sialkot · Frankfurt · Worldwide
      </div>
    </section>
  );
};

export default Hero;
