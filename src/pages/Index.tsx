import { useEffect } from "react";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import Heritage from "@/components/site/Heritage";
import Divisions from "@/components/site/Divisions";
import Collections from "@/components/site/Collections";
import OEM from "@/components/site/OEM";
import Trust from "@/components/site/Trust";
import RFQ from "@/components/site/RFQ";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import WhatsApp from "@/components/site/WhatsApp";
import { useReveal } from "@/hooks/use-reveal";

const Index = () => {
  useReveal();

  useEffect(() => {
    document.title = "Jafri Enterprises — Premium Leather Maison · Since 1986";
    const ensureMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.name = name;
        document.head.appendChild(el);
      }
      el.content = content;
    };
    ensureMeta(
      "description",
      "Jafri Enterprises — luxury leather maison crafting jackets, handbags, wallets, belts and bespoke private-label collections since 1986."
    );
    ensureMeta(
      "keywords",
      "luxury leather, leather manufacturer, private label leather, OEM leather goods, Jafri Enterprises, CBR Germany"
    );
    // Canonical
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = window.location.origin + "/";
  }, []);

  return (
    <main className="bg-ivory text-espresso">
      <Header />
      <Hero />
      <Heritage />
      <Divisions />
      <Collections />
      <OEM />
      <Trust />
      <RFQ />
      <Contact />
      <Footer />
      <WhatsApp />
    </main>
  );
};

export default Index;
