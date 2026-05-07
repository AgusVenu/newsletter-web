import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Globe, Check } from "lucide-react";

const API = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

const PLANS = [
  {
    id: "mercado-local" as const,
    label: "Mercado Local",
    description: "Cobertura de tu mercado local.",
    icon: TrendingUp,
    color: "from-violet-500 to-indigo-500",
  },
  {
    id: "mercado-global" as const,
    label: "Mercado Global",
    description: "Cobertura internacional de mercados.",
    icon: Globe,
    color: "from-sky-500 to-cyan-400",
  },
] as const;

type PlanId = (typeof PLANS)[number]["id"];

const schema = z.object({
  email: z.string().trim().email("Email inválido").max(255),
  country: z.string().trim().min(2, "Ingresá tu país").max(100),
});

type FormValues = z.infer<typeof schema>;

interface SubscribeFormProps {
  defaultPlan?: PlanId | null;
}

export const SubscribeForm = ({ defaultPlan }: SubscribeFormProps) => {
  const [selectedPlan, setSelectedPlan] = useState<PlanId | null>(defaultPlan ?? null);
  const [planError, setPlanError] = useState(false);

  useEffect(() => {
    if (defaultPlan) {
      setSelectedPlan(defaultPlan);
      setPlanError(false);
    }
  }, [defaultPlan]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    if (!selectedPlan) {
      setPlanError(true);
      return;
    }
    setPlanError(false);

    const res = await fetch(`${API}/newsletter`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, plan: selectedPlan }),
    });

    if (!res.ok) {
      toast.error("No se pudo registrar la suscripción. Intentá de nuevo.");
      return;
    }

    toast.success("¡Suscripción registrada!", {
      description: "En breve te enviamos el link de pago.",
    });
    reset();
    setSelectedPlan(null);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm font-medium text-foreground">Elegí tu plan</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {PLANS.map((plan) => {
            const Icon = plan.icon;
            const active = selectedPlan === plan.id;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => { setSelectedPlan(plan.id); setPlanError(false); }}
                className={`relative text-left rounded-xl border p-5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  active
                    ? "border-primary bg-primary/10 shadow-glow"
                    : "border-border bg-card/50 hover:border-primary/50"
                }`}
              >
                {active && (
                  <span className="absolute top-3 right-3 size-5 rounded-full bg-primary flex items-center justify-center">
                    <Check size={12} className="text-primary-foreground" />
                  </span>
                )}
                <div className={`size-9 rounded-lg bg-gradient-to-br ${plan.color} flex items-center justify-center mb-3`}>
                  <Icon size={18} className="text-white" />
                </div>
                <p className="font-semibold text-foreground text-sm">{plan.label}</p>
                <p className="text-xs text-muted-foreground mt-1">{plan.description}</p>
                <Badge variant="secondary" className="mt-3 text-xs font-medium">
                  USD 1,50 / semana
                </Badge>
              </button>
            );
          })}
        </div>
        {planError && (
          <p className="text-sm text-destructive">Seleccioná un plan para continuar.</p>
        )}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="sub-email">Email</Label>
          <Input id="sub-email" type="email" placeholder="vos@email.com" {...register("email")} />
          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="sub-country">País</Label>
          <Input id="sub-country" placeholder="Argentina" {...register("country")} />
          {errors.country && <p className="text-sm text-destructive">{errors.country.message}</p>}
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          size="lg"
          className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-glow"
        >
          {isSubmitting ? "Registrando..." : "Suscribirme — USD 1,50 / semana"}
        </Button>

        <p className="text-xs text-muted-foreground text-center">
          Te enviamos el link de pago por email antes de activar la suscripción.
        </p>
      </form>
    </div>
  );
};
