import type { ReactNode } from "react";
import { ModernNavigation } from "@/components/modern-navigation";
import { ModernFooter } from "@/components/modern-footer";
import { SEOHead } from "@/components/seo-head";

// Coordonnées légales de l'éditeur, partagées par toutes les pages juridiques.
export const COMPANY = {
  name: "SAMKODE SAS",
  form: "Société par actions simplifiée",
  capital: "200 €",
  address: "27 avenue de Bretagne, 91170 Viry-Châtillon, France",
  siren: "109 794 818",
  siret: "109 794 818 00012",
  rcs: "RCS Évry 109 794 818",
  vat: "FR14109794818",
  contact: "contact@sameats.fr",
  privacy: "confidentialite@sameats.fr",
};

export const LEGAL_UPDATED = "1er décembre 2026";

interface LegalPageProps {
  title: string;
  description: string;
  updated?: string;
  children: ReactNode;
}

export function LegalPage({ title, description, updated = LEGAL_UPDATED, children }: LegalPageProps) {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <SEOHead title={`${title} - SAMEATS`} description={description} />
      <ModernNavigation />
      <main className="container mx-auto px-4 py-16 max-w-4xl" lang="fr">
        <h1 className="text-4xl font-bold text-center mb-4 text-[var(--foreground)]">{title}</h1>
        <p className="text-center text-sm opacity-70 mb-12 text-[var(--foreground)]">Dernière mise à jour : {updated}</p>
        <div className="space-y-10 text-[var(--foreground)] leading-relaxed">{children}</div>
      </main>
      <ModernFooter />
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

export function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc pl-6 space-y-2">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function Mail({ to }: { to: string }) {
  return (
    <a className="underline" href={`mailto:${to}`}>
      {to}
    </a>
  );
}

export function A({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a className="underline" href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}
