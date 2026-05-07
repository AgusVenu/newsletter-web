import { ArrowLeft } from "lucide-react";

const PORTFOLIO_URL = import.meta.env.VITE_PORTFOLIO_URL ?? "http://localhost:8080";

export const Footer = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Newsletter de Mercado.
        </p>
        <a
          href={PORTFOLIO_URL}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft size={14} />
          Ver portfolio
        </a>
      </div>
    </footer>
  );
};
