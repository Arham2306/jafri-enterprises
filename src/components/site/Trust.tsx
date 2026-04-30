import { Award, Globe2, Layers, ShieldCheck, Sparkles, Timer } from "lucide-react";

const PILLARS = [
  { icon: Award, title: "Four Decades of Mastery", text: "A maison founded in 1986, run by craftsmen who have shaped leather their entire working lives." },
  { icon: Globe2, title: "Global Distribution", text: "Direct fulfillment from Sialkot, with European logistics through CBR Germany in Frankfurt." },
  { icon: ShieldCheck, title: "Couture-Grade Quality", text: "Every piece is inspected against a written standards manual before it leaves the atelier." },
  { icon: Layers, title: "Full Vertical Integration", text: "From hide selection and tannery to cutting, stitching, finishing and packaging — under one roof." },
  { icon: Timer, title: "Reliable Lead Times", text: "Sample in 4–6 weeks. Production scheduled with the precision your buyers expect." },
  { icon: Sparkles, title: "Material Integrity", text: "Full-grain, vegetable-tanned and ethically sourced hides, traceable from origin to finished good." },
];

const STATS = [
  { v: "39+", l: "Years in the craft" },
  { v: "200+", l: "Master artisans" },
  { v: "40+", l: "International clients" },
  { v: "4", l: "Continents served" },
];

const Trust = () => {
  return (
    <section className="bg-ivory py-16 md:py-40">
      <div className="container">
        <div className="max-w-3xl mb-16 md:mb-24 reveal">
          <p className="eyebrow mb-6">Why Buyers Choose Jafri</p>
          <h2 className="display-serif text-espresso text-4xl md:text-6xl text-balance">
            A house built on
            <span className="italic text-cognac"> trust earned</span>,
            <br className="hidden md:block" />
            not trust claimed.
          </h2>
        </div>

        {/* Staggered Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-24 lg:mb-36 reveal">
          {PILLARS.map((p, i) => (
            <div
              key={p.title}
              className={`relative bg-ivory p-10 lg:p-12 border border-bronze/20 group hover:shadow-2xl transition-all duration-1000 ease-out overflow-hidden flex flex-col h-full ${
                i % 3 === 1 ? "lg:translate-y-12" : "" // Stagger the middle column on desktop
              }`}
            >
              {/* Dynamic luxury gradient background that sweeps in */}
              <div className="absolute inset-0 bg-gradient-to-br from-ivory via-ivory to-bronze/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none z-0" />
              
              {/* Massive background watermark number */}
              <div className="absolute -right-6 -bottom-10 font-serif text-[200px] leading-none text-bronze/5 group-hover:text-cognac/5 group-hover:-translate-y-4 transition-all duration-1000 z-0 select-none pointer-events-none">
                0{i + 1}
              </div>

              <div className="relative z-10 flex-grow flex flex-col">
                <div className="mb-10 w-16 h-16 rounded-full border border-bronze/30 flex items-center justify-center group-hover:border-cognac group-hover:bg-cognac/5 transition-all duration-700 bg-ivory shadow-sm">
                  <p.icon className="w-7 h-7 text-bronze group-hover:text-cognac group-hover:scale-110 transition-all duration-700" strokeWidth={1} />
                </div>
                
                <h3 className="font-serif text-3xl text-espresso mb-4 group-hover:text-cognac transition-colors duration-700 leading-tight text-balance">
                  {p.title}
                </h3>
                
                <p className="text-muted-foreground text-sm font-light leading-relaxed mb-10 flex-grow">
                  {p.text}
                </p>

                {/* Animated discover line */}
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-bronze opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-700 delay-100">
                  <span className="w-8 h-px bg-cognac" />
                  <span className="text-cognac">Explore</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats band */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-bronze/30 reveal shadow-elegant border border-bronze/20">
          {STATS.map((s) => (
            <div key={s.l} className="bg-espresso text-ivory p-10 text-center group hover:bg-[#2B1D16] transition-colors duration-700 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
              <p className="font-serif text-5xl md:text-6xl text-camel group-hover:scale-110 transition-transform duration-700 ease-out">{s.v}</p>
              <p className="eyebrow text-ivory/60 mt-4 group-hover:text-ivory/90 transition-colors duration-700">{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trust;
