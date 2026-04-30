import { Mail, MapPin, Phone } from "lucide-react";

const OFFICES = [
  {
    city: "Sialkot",
    country: "Pakistan · Headquarters",
    address: "Jafri Atelier, Industrial Estate, Sialkot 51310",
    detail: "+92 52 000 0000",
  },
  {
    city: "Frankfurt",
    country: "Germany · CBR Europe",
    address: "CBR Germany, Mainzer Landstrasse, 60329 Frankfurt",
    detail: "+49 69 0000 0000",
  },
  {
    city: "Worldwide",
    country: "Distribution Network",
    address: "Active partners across Europe, MENA, North America, Japan",
    detail: "trade@jafri-enterprises.com",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="bg-espresso text-ivory py-28 md:py-40">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-16 items-end mb-20">
          <div className="lg:col-span-7 reveal">
            <p className="eyebrow text-bronze mb-6">Global Presence</p>
            <h2 className="display-serif text-ivory text-4xl md:text-6xl text-balance">
              The maison is closer
              <span className="italic text-camel"> than you think.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 reveal">
            <p className="text-ivory/70 font-light leading-relaxed">
              Two ateliers, one European service arm, and trusted partners across
              four continents. Whatever your time zone, our team is reachable.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-bronze/30 mb-24">
          {OFFICES.map((o) => (
            <div key={o.city} className="bg-espresso p-10 reveal">
              <MapPin className="w-5 h-5 text-bronze mb-6" strokeWidth={1.2} />
              <h3 className="font-serif text-3xl text-ivory">{o.city}</h3>
              <p className="eyebrow text-bronze mt-2">{o.country}</p>
              <div className="bronze-line my-6 max-w-[60px]" />
              <p className="text-ivory/75 text-sm font-light leading-relaxed mb-3">{o.address}</p>
              <p className="text-ivory text-sm tracking-wide">{o.detail}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 reveal">
          <div className="flex items-start gap-5">
            <Mail className="w-6 h-6 text-bronze mt-1" strokeWidth={1.2} />
            <div>
              <p className="eyebrow text-ivory/60 mb-2">Trade Inquiries</p>
              <a href="mailto:trade@jafri-enterprises.com" className="font-serif text-2xl md:text-3xl text-ivory hover:text-camel transition-colors">
                trade@jafri-enterprises.com
              </a>
            </div>
          </div>
          <div className="flex items-start gap-5">
            <Phone className="w-6 h-6 text-bronze mt-1" strokeWidth={1.2} />
            <div>
              <p className="eyebrow text-ivory/60 mb-2">Concierge Line</p>
              <a href="tel:+925200000000" className="font-serif text-2xl md:text-3xl text-ivory hover:text-camel transition-colors">
                +92 52 000 0000
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
