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
    <section className="bg-ivory py-28 md:py-40">
      <div className="container">
        <div className="max-w-3xl mb-20 reveal">
          <p className="eyebrow mb-6">Why Buyers Choose Jafri</p>
          <h2 className="display-serif text-espresso text-4xl md:text-6xl text-balance">
            A house built on
            <span className="italic text-cognac"> trust earned</span>,
            <br className="hidden md:block" />
            not trust claimed.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-bronze/15 mb-24">
          {PILLARS.map((p, i) => (
            <div
              key={p.title}
              className="bg-ivory p-10 reveal group hover:bg-card transition-colors duration-700"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <p.icon className="w-7 h-7 text-bronze mb-6 transition-transform duration-700 group-hover:-rotate-6" strokeWidth={1.2} />
              <h3 className="font-serif text-2xl text-espresso mb-3">{p.title}</h3>
              <p className="text-muted-foreground text-sm font-light leading-relaxed">{p.text}</p>
            </div>
          ))}
        </div>

        {/* Stats band */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-bronze/30 reveal">
          {STATS.map((s) => (
            <div key={s.l} className="bg-espresso text-ivory p-10 text-center">
              <p className="font-serif text-5xl md:text-6xl text-camel">{s.v}</p>
              <p className="eyebrow text-ivory/60 mt-3">{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trust;
