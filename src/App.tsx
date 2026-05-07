import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Hero from "@/sections/Hero";
import WhatYouGet from "@/sections/WhatYouGet";
import Pricing from "@/sections/Pricing";
import HowItWorks from "@/sections/HowItWorks";
import Subscribe from "@/sections/Subscribe";

type PlanId = "mercado-local" | "mercado-global";

const App = () => {
  const [defaultPlan, setDefaultPlan] = useState<PlanId | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1 pt-16">
        <Hero />
        <WhatYouGet />
        <Pricing onSelectPlan={setDefaultPlan} />
        <HowItWorks />
        <Subscribe defaultPlan={defaultPlan} />
      </main>
      <Footer />
    </div>
  );
};

export default App;
