import jacketsImg from "@/assets/collection-jackets.jpg";
import handbagsImg from "@/assets/collection-handbags.jpg";
import walletsImg from "@/assets/collection-wallets.jpg";
import beltsImg from "@/assets/collection-belts.jpg";
import duffleImg from "@/assets/collection-duffle.jpg";
import { Button } from "@/components/ui/button";

type Collection = {
  n: string;
  image: string;
  title: string;
  italic: string;
  copy: string;
  meta: string;
};

const COLLECTIONS: Collection[] = [
  {
    n: "I",
    image: jacketsImg,
    title: "Leather Jackets",
    italic: "The Heirloom Outerwear",
    copy:
      "Hand-cut from full-grain Italian and Pakistani hides, our jackets are constructed in the tradition of European outerwear ateliers. A garment built to soften, deepen, and outlive its owner.",
    meta: "Cognac · Espresso · Chestnut · Olive",
  },
  {
    n: "II",
    image: handbagsImg,
    title: "Handbags",
    italic: "Carried for a Lifetime",
    copy:
      "Saddle-stitched by hand. Edged in beeswax. Finished with antique bronze hardware sourced from European foundries. Each piece bears the quiet weight of true craftsmanship.",
    meta: "Made-to-order · Private label",
  },
  {
    n: "III",
    image: walletsImg,
    title: "Wallets & Small Leather Goods",
    italic: "Quiet, Considered, Permanent",
    copy:
      "An edited collection of bifolds, cardholders and travel pieces. Crafted from a single hide where possible — a discipline that defines the difference between manufacturing and craft.",
    meta: "Bridle · Boxcalf · Kudu",
  },
  {
    n: "IV",
    image: beltsImg,
    title: "Belts",
    italic: "The Foundation Object",
    copy:
      "Strap-cut from the heart of the hide, hand-burnished, paired with solid brass buckles. The first object a gentleman trusts, and the last he replaces.",
    meta: "Hand-burnished edges · Solid brass",
  },
  {
    n: "V",
    image: duffleImg,
    title: "Duffle & Travel Bags",
    italic: "For the Long Journey",
    copy:
      "Weekenders and travel companions in warm camel and saddle tans, finished with leather-wrapped handles and brass furniture. Built to age beautifully with every mile.",
    meta: "Cabin-sized · Bespoke monogramming",
  },
];

const Collections = () => {
  return (
    <section id="collections" className="bg-ivory">
      {/* Section intro */}
      <div className="container py-16 md:py-40">
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7 reveal">
            <p className="eyebrow mb-6">The Collections</p>
            <h2 className="display-serif text-espresso text-4xl md:text-6xl lg:text-7xl text-balance">
              Five collections. A single
              <span className="italic text-cognac"> philosophy of leather.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pl-12 reveal">
            <div className="bronze-line mb-6" />
            <p className="text-muted-foreground text-base leading-relaxed font-light">
              Editorial pieces designed for houses, retailers and discerning
              private clients. Each collection is available as a finished line,
              white-label, or fully bespoke.
            </p>
          </div>
        </div>
      </div>

      {/* Editorial alternating banners */}
      <div>
        {COLLECTIONS.map((c, i) => {
          const reversed = i % 2 === 1;
          return (
            <article
              key={c.n}
              className={`relative ${i % 2 === 0 ? "bg-ivory" : "bg-gradient-warm"}`}
            >
              <div className="container py-12 md:py-28">
                <div
                  className={`grid lg:grid-cols-12 gap-10 lg:gap-20 items-center ${
                    reversed ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  {/* Image */}
                  <div className="lg:col-span-7 reveal">
                    <div className="img-zoom relative overflow-hidden">
                      <img
                        src={c.image}
                        alt={c.title}
                        loading="lazy"
                        width={1600}
                        height={1200}
                        className="w-full h-[420px] md:h-[600px] object-cover shadow-elegant"
                      />
                      {/* Gradient for number contrast */}
                      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent pointer-events-none" />
                      <span className="absolute top-6 left-6 font-serif text-ivory/90 text-sm tracking-[0.4em] z-10">
                        N° {c.n}
                      </span>
                    </div>
                  </div>

                  {/* Copy */}
                  <div className={`lg:col-span-5 reveal ${reversed ? "lg:pr-8" : "lg:pl-8"}`}>
                    <p className="eyebrow mb-5">Collection · {c.n}</p>
                    <h3 className="display-serif text-espresso text-4xl md:text-5xl lg:text-6xl">
                      {c.title}
                    </h3>
                    <p className="font-serif italic text-cognac text-2xl md:text-3xl mt-2">
                      {c.italic}
                    </p>
                    <div className="bronze-line my-8 max-w-[120px]" />
                    <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-light">
                      {c.copy}
                    </p>
                    <p className="mt-8 text-xs uppercase tracking-[0.28em] text-bronze">
                      {c.meta}
                    </p>
                    <div className="mt-10 flex flex-wrap items-center gap-4">
                      <Button asChild variant="maison" size="default" className="hover:-translate-y-1 transition-transform duration-300">
                        <a href="#rfq">Request Details</a>
                      </Button>
                      <a href="#rfq" className="link-underline text-xs uppercase tracking-[0.28em] hover:text-espresso transition-colors duration-300">
                        Order Sample Kit
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              {i < COLLECTIONS.length - 1 && (
                <div className="container">
                  <div className="bronze-line opacity-60" />
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Collections;
