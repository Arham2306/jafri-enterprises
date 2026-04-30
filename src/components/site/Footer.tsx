import logo from "@/assets/jafri-logo.png";

const Footer = () => {
  return (
    <footer className="bg-[hsl(22_30%_8%)] text-ivory/70 py-16 border-t border-bronze/20">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="inline-flex bg-ivory rounded-md px-5 py-3 shadow-soft">
              <img
                src={logo}
                alt="Jafri Enterprises — House of Leather and Denim Goods"
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="eyebrow text-bronze mt-5">Maison de Cuir · Est. 1986</p>
            <p className="mt-4 max-w-sm font-light text-sm leading-relaxed">
              A leather maison and global manufacturing house, producing collectible
              goods and private-label collections from Sialkot to the world.
            </p>
          </div>
          <div>
            <p className="eyebrow text-ivory/50 mb-5">Maison</p>
            <ul className="space-y-3 text-sm font-light">
              <li><a className="hover:text-camel transition-colors" href="#heritage">Heritage</a></li>
              <li><a className="hover:text-camel transition-colors" href="#divisions">Divisions</a></li>
              <li><a className="hover:text-camel transition-colors" href="#collections">Collections</a></li>
              <li><a className="hover:text-camel transition-colors" href="#oem">Bespoke</a></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-ivory/50 mb-5">Trade</p>
            <ul className="space-y-3 text-sm font-light">
              <li><a className="hover:text-camel transition-colors" href="#rfq">Request a Quote</a></li>
              <li><a className="hover:text-camel transition-colors" href="#rfq">Sample Kits</a></li>
              <li><a className="hover:text-camel transition-colors" href="#rfq">Private Label</a></li>
              <li><a className="hover:text-camel transition-colors" href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="bronze-line mb-8 opacity-50" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs uppercase tracking-[0.28em] text-ivory/40">
          <p>© {new Date().getFullYear()} Jafri Enterprises · All rights reserved</p>
          <p>Sialkot · Frankfurt · Worldwide</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
