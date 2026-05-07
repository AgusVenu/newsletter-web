import { useState, useEffect } from "react";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all ${
        scrolled
          ? "backdrop-blur-md bg-background/70 border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="container flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-2 font-display font-semibold">
          <span className="size-7 rounded-md bg-gradient-primary shadow-glow" aria-hidden />
          <span>Newsletter de Mercado</span>
        </a>

        <a
          href="#suscribirse"
          className="inline-flex items-center justify-center rounded-md text-sm font-medium h-9 px-4 bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-glow transition-opacity"
        >
          Suscribirme
        </a>
      </nav>
    </header>
  );
};
