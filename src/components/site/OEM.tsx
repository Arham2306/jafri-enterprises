import { Button } from "@/components/ui/button";
import oemImg from "@/assets/oem-samples.jpg";

const STEPS = [
  { n: "01", title: "Brief", text: "Share your house's specifications, sketches or moodboards." },
  { n: "02", title: "Sampling", text: "Receive hand-finished prototypes within four to six weeks." },
  { n: "03", title: "Production", text: "Small-batch manufacturing under your label, with full quality oversight." },
  { n: "04", title: "Delivery", text: "Direct shipping from Sialkot or via our Frankfurt distribution arm." },
];

const OEM = () => {
  return (
    <section id="oem" className="relative bg-espresso text-ivory py-16 md:py-40 overflow-hidden">
      {/* subtle texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.08] pointer-events-none mix-blend-screen"
        style={{ backgroundImage: `url(${oemImg})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      <div className="container relative">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 reveal">
            <div className="img-zoom shadow-elegant">
              <img
                src={oemImg}
                alt="Bespoke leather samples in cognac, camel, chestnut and espresso"
                loading="lazy"
                width={1600}
                height={1200}
                className="w-full h-[560px] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 reveal">
            <p className="eyebrow text-bronze mb-6">Bespoke · Private Label · OEM</p>
            <h2 className="display-serif text-ivory text-4xl md:text-6xl text-balance">
              Build your collection
              <span className="block italic text-camel mt-2">in our atelier.</span>
            </h2>
            <div className="bronze-line my-8 max-w-[120px]" />
            <p className="text-ivory/75 text-base md:text-lg leading-relaxed font-light max-w-xl">
              From boutique brands to global houses — we partner with clients
              who treat leather as an heirloom material. Tell us what you envision,
              and we will build it under your name, in your standard, at your scale.
            </p>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8 mt-12">
              {STEPS.map((s) => (
                <div key={s.n} className="border-l border-bronze/40 pl-6">
                  <p className="font-serif text-bronze text-xl mb-2">{s.n}</p>
                  <h4 className="font-serif text-2xl text-ivory mb-2">{s.title}</h4>
                  <p className="text-ivory/65 text-sm font-light leading-relaxed">{s.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap gap-4">
              <Button asChild variant="ivory" size="lg" className="hover:-translate-y-1 transition-transform duration-300">
                <a href="#rfq">Start a Bespoke Brief</a>
              </Button>
              <Button asChild variant="bronze" size="lg" className="border-bronze text-ivory hover:text-ivory hover:-translate-y-1 transition-transform duration-300">
                <a href="#rfq">Request Sample Kit</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OEM;
