import { SubscribeForm } from "@/components/SubscribeForm";

type PlanId = "mercado-local" | "mercado-global";

interface SubscribeProps {
  defaultPlan: PlanId | null;
}

const Subscribe = ({ defaultPlan }: SubscribeProps) => {
  return (
    <section id="suscribirse" className="py-20 md:py-28 border-t border-border">
      <div className="container max-w-2xl">
        <div className="mb-10 text-center">
          <p className="text-xs uppercase tracking-widest text-primary font-medium mb-3">
            Suscribirse
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
            Empezá esta semana.
          </h2>
          <p className="text-muted-foreground">
            Completá tus datos y te enviamos el link de pago. Sin tarjeta guardada, sin compromisos.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 md:p-10 shadow-card">
          <SubscribeForm defaultPlan={defaultPlan} />
        </div>
      </div>
    </section>
  );
};

export default Subscribe;
