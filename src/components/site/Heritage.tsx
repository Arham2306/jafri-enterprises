import atelierImgTall from "@/assets/heritage-atelier-tall.png";

const TIMELINE = [
  { year: "1986", title: "The Atelier Begins", text: "Jafri Enterprises is founded in Sialkot — a single workbench, twelve hides, and a discipline borrowed from the European masters." },
  { year: "1998", title: "Global Reach", text: "First export contracts with European houses establish a reputation for consistency at couture-level standards." },
  { year: "2008", title: "CBR Germany", text: "Deepening ties with Frankfurt as we open European service operations under the CBR Germany banner." },
  { year: "2018", title: "The Maison Grows", text: "A second atelier opens, dedicated entirely to small-batch private label and bespoke commissions." },
  { year: "Today", title: "Four Decades In", text: "Over 200 craftspeople. Forty international clients. One unchanging philosophy: leather, treated with reverence." },
];

const Heritage = () => {
  return (
    <section id="heritage" className="relative bg-ivory py-16 md:py-40 overflow-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Image column */}
          <div className="lg:col-span-5 reveal h-full min-h-[500px] lg:min-h-0">
            <div className="relative img-zoom h-full w-full shadow-elegant group/image">
              <img
                src={atelierImgTall}
                alt="Leather hides drying in the Jafri atelier"
                loading="lazy"
                width={1200}
                height={1600}
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              {/* Redesigned 39 Years Luxury Plaque */}
              <div className="absolute bottom-8 right-4 md:-right-10 lg:-right-16 bg-espresso p-8 md:p-10 shadow-2xl z-10 w-[220px] md:w-[260px] border border-bronze/30 group hover:border-bronze/60 transition-colors duration-700 flex flex-col items-center text-center">
                {/* Fine inner border */}
                <div className="absolute inset-2 border border-bronze/15 pointer-events-none" />
                
                <div className="relative z-10">
                  <span className="block eyebrow text-bronze/70 mb-4 tracking-[0.3em]">Est. 1986</span>
                  <p className="display-serif text-7xl md:text-8xl leading-none text-ivory group-hover:text-camel transition-colors duration-700 drop-shadow-sm">
                    39
                  </p>
                  <div className="h-px w-12 mx-auto bg-gradient-to-r from-transparent via-bronze/60 to-transparent my-6" />
                  <p className="font-serif italic text-xl md:text-2xl text-ivory/80 leading-snug">
                    Years in<br />the craft
                  </p>
                </div>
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
            <div className="mt-16 relative max-w-xl">
              {/* Continuous vertical thread */}
              <div className="absolute top-4 bottom-0 left-[3.5px] w-px bg-gradient-to-b from-bronze/50 via-bronze/20 to-transparent" />
              
              <div className="space-y-12">
                {TIMELINE.map((t, i) => (
                  <div
                    key={t.year}
                    className="relative pl-10 md:pl-12 group cursor-default"
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    {/* Thread Node */}
                    <div className="absolute left-0 top-3.5 w-2 h-2 rounded-full bg-ivory border border-bronze group-hover:bg-cognac group-hover:border-cognac group-hover:scale-[1.75] transition-all duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] z-10 group-hover:shadow-[0_0_12px_rgba(123,75,42,0.4)]" />
                    
                    {/* Content */}
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 group-hover:translate-x-3 transition-transform duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]">
                      <div className="font-serif text-3xl md:text-4xl text-bronze/40 group-hover:text-cognac transition-colors duration-700 shrink-0 sm:w-28 tracking-tight">
                        {t.year}
                      </div>
                      <div className="relative">
                        {/* subtle highlight behind the text on hover */}
                        <div className="absolute -inset-y-4 -inset-x-6 bg-gradient-to-r from-bronze/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-lg pointer-events-none" />
                        <h4 className="font-serif text-xl md:text-2xl text-espresso mb-2 group-hover:text-cognac transition-colors duration-700 relative z-10">
                          {t.title}
                        </h4>
                        <p className="text-muted-foreground text-sm leading-relaxed font-light relative z-10 group-hover:text-espresso/80 transition-colors duration-700">
                          {t.text}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Heritage;
