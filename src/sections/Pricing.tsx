import { TrendingUp, Globe, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type PlanId = "mercado-local" | "mercado-global";

interface PricingProps {
  onSelectPlan: (plan: PlanId) => void;
}

const plans = [
  {
    id: "mercado-local" as PlanId,
    icon: TrendingUp,
    iconColor: "from-violet-500 to-indigo-500",
    label: "Mercado Local",
    description: "Todo lo que pasa en tu mercado, sin que tengas que buscarlo.",
    features: [
      "Principales índices locales",
      "Tipo de cambio y divisas locales",
      "Noticias del mercado local",
      "Calendario económico local",
    ],
    featured: false,
  },
  {
    id: "mercado-global" as PlanId,
    icon: Globe,
    iconColor: "from-sky-500 to-cyan-400",
    label: "Mercado Global",
    description: "Cobertura internacional de los mercados que mueven el mundo.",
    features: [
      "SP500, Nasdaq, DAX y más",
      "Divisas y commodities globales",
      "Cobertura internacional",
      "Calendario global (FOMC, BCE)",
    ],
    featured: true,
  },
];

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const Pricing = ({ onSelectPlan }: PricingProps) => {
  const handleSelect = (planId: PlanId) => {
    onSelectPlan(planId);
    scrollTo("suscribirse");
  };

  return (
    <section id="pricing" className="py-20 md:py-28 border-t border-border">
      <div className="container">
        <div className="max-w-xl mb-12">
          <p className="text-xs uppercase tracking-widest text-primary font-medium mb-3">
            Planes
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold">
            Elegí tu cobertura.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Ambos planes incluyen un análisis completo cada semana. USD 1,50 por semana, sin compromisos.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.id}
                className={`relative rounded-xl border p-8 flex flex-col transition-all ${
                  plan.featured
                    ? "border-primary bg-primary/10 shadow-glow"
                    : "border-border bg-card shadow-card"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-gradient-primary text-primary-foreground shadow-glow px-3">
                      Popular
                    </Badge>
                  </span>
                )}

                <div className={`size-11 rounded-xl bg-gradient-to-br ${plan.iconColor} flex items-center justify-center mb-5`}>
                  <Icon size={20} className="text-white" />
                </div>

                <h3 className="font-display text-xl font-semibold mb-1">{plan.label}</h3>
                <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check size={15} className="text-primary mt-0.5 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mb-5">
                  <span className="font-display text-3xl font-bold">USD 1,50</span>
                  <span className="text-muted-foreground text-sm ml-1">/ semana</span>
                </div>

                <button
                  onClick={() => handleSelect(plan.id)}
                  className={`w-full inline-flex items-center justify-center rounded-md text-sm font-medium h-11 px-6 transition-all ${
                    plan.featured
                      ? "bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-glow"
                      : "border border-border bg-card hover:border-primary/50 text-foreground"
                  }`}
                >
                  Suscribirme a {plan.label}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
