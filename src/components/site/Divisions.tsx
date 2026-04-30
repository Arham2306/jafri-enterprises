import { ArrowUpRight } from "lucide-react";
import textureImg from "@/assets/texture-leather.jpg";
import atelierCraft from "@/assets/atelier-craft.jpg";
import oemSamples from "@/assets/oem-samples.jpg";

const DIVISIONS = [
  {
    n: "01",
    image: textureImg,
    title: "Leather Manufacturing",
    blurb:
      "Vegetable-tanned hides, finished and graded in-house. Supplying ateliers, automotive houses and luxury accessory makers across four continents.",
    points: ["Full-grain & top-grain", "Custom dyeing & finishing", "ISO-grade traceability"],
  },
  {
    n: "02",
    image: oemSamples,
    title: "CBR Germany Services",
    blurb:
      "Our European arm — bridging Frankfurt logistics, EU compliance and white-glove client service for clients sourcing from South Asia.",
    points: ["EU compliance & REACH", "Frankfurt warehousing", "Direct buyer liaison"],
  },
  {
    n: "03",
    image: atelierCraft,
    title: "Leather Goods Manufacturing",
    blurb:
      "From first sketch to final stitch — handbags, jackets, wallets, belts and travel goods produced in small batches by master artisans.",
    points: ["OEM & private label", "Hand-finished detailing", "Low MOQ for couture lines"],
  },
];

const Divisions = () => {
  return (
    <section id="divisions" className="bg-gradient-warm py-16 md:py-40">
      <div className="container">
        <div className="max-w-3xl mb-20 reveal">
          <p className="eyebrow mb-6">Our Divisions</p>
          <h2 className="display-serif text-espresso text-4xl md:text-6xl text-balance">
            Three houses. <span className="italic text-cognac">One standard.</span>
          </h2>
          <div className="bronze-line my-8 max-w-[120px]" />
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-light">
            Each division operates as its own atelier, sharing a common discipline:
            material integrity, craftsmanship without compromise, and a partnership
            model built for houses that take their time.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-bronze/20">
          {DIVISIONS.map((d, i) => (
            <article
              key={d.n}
              className="group relative bg-ivory p-8 md:p-10 flex flex-col reveal hover:bg-card transition-colors duration-700"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="img-zoom h-64 mb-8 -mx-8 md:-mx-10 -mt-8 md:-mt-10">
                <img
                  src={d.image}
                  alt={d.title}
                  loading="lazy"
                  width={1200}
                  height={800}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex items-baseline justify-between mb-4">
                <span className="font-serif text-bronze text-2xl">{d.n}</span>
                <ArrowUpRight className="w-5 h-5 text-bronze opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-700" />
              </div>

              <h3 className="font-serif text-2xl md:text-3xl text-espresso mb-4 leading-tight">
                {d.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed font-light mb-6">
                {d.blurb}
              </p>

              <ul className="mt-auto space-y-2 pt-6 border-t border-bronze/15">
                {d.points.map((p) => (
                  <li key={p} className="text-xs uppercase tracking-[0.2em] text-espresso/70 flex items-center gap-3">
                    <span className="h-px w-4 bg-bronze" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Divisions;
