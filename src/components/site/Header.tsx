import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/jafri-logo.png";

const NAV = [
  { label: "Maison", href: "#heritage" },
  { label: "Divisions", href: "#divisions" },
  { label: "Collections", href: "#collections" },
  { label: "Bespoke", href: "#oem" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (visibleEntry) {
          setActiveSection(`#${visibleEntry.target.id}`);
        }
      },
      {
        // Trigger exactly when the section hits the middle of the viewport
        rootMargin: "-40% 0px -50% 0px",
      }
    );

    // Observe all sections defined in NAV
    NAV.forEach((n) => {
      const id = n.href.replace("#", "");
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 bg-ivory/95 backdrop-blur-md border-b border-bronze/20 ${
        scrolled ? "py-3 shadow-soft" : "py-5"
      }`}
    >
      <div className="container grid grid-cols-[auto_1fr_auto] items-center gap-5 lg:gap-8">
        <a
          href="#"
          className="flex items-center shrink-0"
          aria-label="Jafri Enterprises"
          onClick={() => setActiveSection("")}
        >
          <img
            src={logo}
            alt="Jafri Enterprises — House of Leather and Denim Goods"
            className="h-8 sm:h-9 md:h-8 lg:h-10 xl:h-12 w-auto max-w-[9rem] lg:max-w-[11rem] xl:max-w-[13rem] object-contain"
          />
        </a>

        <nav className="hidden md:flex items-center justify-center gap-4 lg:gap-7 xl:gap-10 min-w-0 px-2 lg:px-4">
          {NAV.map((n) => {
            const isActive = activeSection === n.href;
            return (
              <a
                key={n.href}
                href={n.href}
                className={`whitespace-nowrap text-[0.62rem] lg:text-[0.68rem] xl:text-[0.72rem] uppercase tracking-[0.16em] lg:tracking-[0.22em] xl:tracking-[0.28em] transition-all duration-500 relative py-1 ${
                  isActive ? "text-cognac" : "text-espresso hover:text-bronze"
                }`}
              >
                {n.label}
                {/* Active indicator dot */}
                <span 
                  className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cognac transition-all duration-500 ${
                    isActive ? "opacity-100 scale-100" : "opacity-0 scale-0"
                  }`} 
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden md:flex justify-end shrink-0 pl-4 lg:pl-6 border-l border-bronze/20">
          <Button asChild variant="maison" size="sm" className="whitespace-nowrap px-4 lg:px-5 text-[0.68rem] lg:text-xs hover:-translate-y-1 transition-transform duration-300">
            <a href="#rfq">Request Consultation</a>
          </Button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-espresso"
          aria-label="Menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-ivory border-t border-bronze/20 mt-3 animate-fade-in">
          <div className="container py-6 flex flex-col gap-5">
            {NAV.map((n) => {
              const isActive = activeSection === n.href;
              return (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className={`text-sm uppercase tracking-[0.28em] transition-colors duration-300 ${
                    isActive ? "text-cognac" : "text-espresso"
                  }`}
                >
                  {n.label}
                </a>
              );
            })}
            <Button asChild variant="maison" size="sm" className="self-start mt-2">
              <a href="#rfq" onClick={() => setOpen(false)}>Request Consultation</a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
