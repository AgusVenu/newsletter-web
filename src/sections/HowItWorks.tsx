import { MousePointerClick, CreditCard, Mail } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MousePointerClick,
    title: "Elegís tu plan",
    description: "Cobertura local de tu mercado o análisis global. Vos decidís qué querés recibir.",
  },
  {
    number: "02",
    icon: CreditCard,
    title: "Pagás por semana",
    description: "USD 1,50 por semana. Sin contratos largos. Podés cancelar cuando quieras.",
  },
  {
    number: "03",
    icon: Mail,
    title: "Recibís en tu inbox",
    description: "Cada semana un análisis claro y accionable llega directo a tu email.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-20 md:py-28 border-t border-border">
      <div className="container">
        <div className="max-w-xl mb-12">
          <p className="text-xs uppercase tracking-widest text-primary font-medium mb-3">
            Cómo funciona
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold">
            Tres pasos y listo.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-5 left-full w-full h-px bg-gradient-to-r from-border to-transparent -translate-x-8 z-0" />
                )}
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-display text-3xl font-bold text-primary/30 leading-none">
                      {step.number}
                    </span>
                    <div className="size-10 rounded-lg border border-primary/30 flex items-center justify-center">
                      <Icon size={18} className="text-primary" />
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
