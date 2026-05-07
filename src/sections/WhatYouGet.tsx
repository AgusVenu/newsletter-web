import { TrendingUp, DollarSign, Newspaper, Calendar } from "lucide-react";

const features = [
  {
    icon: TrendingUp,
    title: "Índices y acciones",
    description:
      "SP500, Nasdaq, Merval y los principales índices globales. Lo que subió, lo que bajó y por qué importa.",
  },
  {
    icon: DollarSign,
    title: "Divisas y commodities",
    description:
      "Tipo de cambio, oro, petróleo y los activos que más mueven el mercado semana a semana.",
  },
  {
    icon: Newspaper,
    title: "Noticias filtradas",
    description:
      "Solo lo que importa. Sin ruido. Selección editorial de las noticias con impacto real en los mercados.",
  },
  {
    icon: Calendar,
    title: "Calendario económico",
    description:
      "FOMC, datos de inflación, balance comercial y todos los eventos que pueden mover los precios.",
  },
];

const WhatYouGet = () => {
  return (
    <section className="py-20 md:py-28 border-t border-border">
      <div className="container">
        <div className="max-w-xl mb-12">
          <p className="text-xs uppercase tracking-widest text-primary font-medium mb-3">
            Qué recibís
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold">
            Todo lo que necesitás para seguir el mercado.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Un análisis completo cada semana, sin que tengas que buscar la información en diez lugares distintos.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="rounded-xl border border-border bg-card p-8 shadow-card hover:border-primary/50 transition-all"
              >
                <div className="size-10 rounded-lg border border-primary/30 flex items-center justify-center mb-5">
                  <Icon size={20} className="text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatYouGet;
