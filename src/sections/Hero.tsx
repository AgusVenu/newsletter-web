import { TrendingUp, ArrowRight } from "lucide-react";

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const Hero = () => {
  return (
    <section className="relative pt-24 md:pt-36 pb-24 md:pb-40 overflow-hidden">
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" aria-hidden />

      <div className="container relative">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3 py-1 text-xs text-muted-foreground mb-6">
            <TrendingUp size={14} className="text-primary" />
            Mercados · Análisis · Semanal
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-semibold leading-[1.05] tracking-tight">
            Entendé el mercado,{" "}
            <span className="text-gradient-primary">cada semana.</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl">
            Análisis de índices, divisas, noticias filtradas y calendario económico
            directo a tu inbox. Sin ruido. Sin suscripciones complicadas.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <button
              onClick={() => scrollTo("suscribirse")}
              className="inline-flex items-center gap-2 rounded-md text-sm font-medium h-11 px-8 bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-glow transition-opacity"
            >
              Suscribirme <ArrowRight size={16} />
            </button>
            <button
              onClick={() => scrollTo("pricing")}
              className="inline-flex items-center gap-2 rounded-md text-sm font-medium h-11 px-8 border border-border bg-card/40 text-foreground hover:border-primary/50 transition-colors"
            >
              Ver planes
            </button>
          </div>
        </div>
      </div>

      <div className="container mt-16 relative">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
