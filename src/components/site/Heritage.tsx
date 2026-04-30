import atelierImg from "@/assets/heritage-atelier.jpg";

const TIMELINE = [
  { year: "1986", title: "The Atelier Begins", text: "Jafri Enterprises is founded in Sialkot — a single workbench, twelve hides, and a discipline borrowed from the European masters." },
  { year: "1998", title: "Global Reach", text: "First export contracts with European houses establish a reputation for consistency at couture-level standards." },
  { year: "2008", title: "CBR Germany", text: "Deepening ties with Frankfurt as we open European service operations under the CBR Germany banner." },
  { year: "2018", title: "The Maison Grows", text: "A second atelier opens, dedicated entirely to small-batch private label and bespoke commissions." },
  { year: "Today", title: "Four Decades In", text: "Over 200 craftspeople. Forty international clients. One unchanging philosophy: leather, treated with reverence." },
];

const Heritage = () => {
  return (
    <section id="heritage" className="relative bg-ivory py-28 md:py-40 overflow-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          {/* Image column */}
          <div className="lg:col-span-5 reveal">
            <div className="relative img-zoom">
              <img
                src={atelierImg}
                alt="Leather hides drying in the Jafri atelier"
                loading="lazy"
                width={1600}
                height={1200}
                className="w-full h-[640px] object-cover shadow-elegant"
              />
              <div className="absolute -bottom-6 -right-6 bg-espresso text-ivory px-8 py-6 max-w-[260px]">
                <p className="font-serif text-5xl leading-none">39</p>
                <p className="eyebrow text-bronze mt-2">Years in the Craft</p>
              </div>
            </div>
          </div>

          {/* Story column */}
          <div className="lg:col-span-7 reveal">
            <p className="eyebrow mb-6">The Heritage</p>
            <h2 className="display-serif text-espresso text-4xl md:text-6xl text-balance">
              A maison shaped by
              <span className="italic text-cognac"> patience</span>,
              proven by <span className="italic text-cognac">precision</span>.
            </h2>
            <div className="bronze-line my-10 max-w-xs" />
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-light max-w-xl">
              Founded by Mr. Jafri in 1986, our maison has spent four decades
              perfecting a single craft. Every hide is selected by hand. Every
              stitch is measured. Every collection carries the quiet confidence
              of a house that answers only to its standards.
            </p>

            {/* Timeline */}
            <div className="mt-14 space-y-8 max-w-xl">
              {TIMELINE.map((t, i) => (
                <div
                  key={t.year}
                  className="grid grid-cols-[80px_1fr] gap-6 pb-8 border-b border-bronze/15 last:border-0 last:pb-0"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="font-serif text-2xl text-bronze pt-1">{t.year}</div>
                  <div>
                    <h4 className="font-serif text-xl text-espresso mb-1">{t.title}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed font-light">{t.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Heritage;
