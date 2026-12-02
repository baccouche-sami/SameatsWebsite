import { ModernNavigation } from "@/components/modern-navigation";
import { ModernPricingSection } from "@/components/modern-pricing-section";
import { ModernFooter } from "@/components/modern-footer";
import { SEOHead, generateFAQSchema } from "@/components/seo-head";
import { useLanguage } from "@/components/language-provider";

export default function Pricing() {
  const { t, language } = useLanguage();

  const faqs = [
    {
      question: t("Les prix sont-ils TTC ?", "Do prices include VAT?"),
      answer: t(
        "Oui : Starter à 59 € TTC par mois (49,17 € HT) et Premium à 89 € TTC par mois (74,17 € HT), TVA de 20 % incluse.",
        "Yes: Starter at €59 per month incl. VAT (€49.17 excl. VAT) and Premium at €89 per month incl. VAT (€74.17 excl. VAT), 20% VAT included."
      )
    },
    {
      question: t("Puis-je changer de plan à tout moment ?", "Can I change plans at any time?"),
      answer: t(
        "Oui, vous pouvez passer de Starter à Premium, ou l'inverse, depuis votre espace d'administration.",
        "Yes, you can switch between Starter and Premium from your admin area."
      )
    },
    {
      question: t("Y a-t-il des frais de commission ?", "Are there commission fees?"),
      answer: t(
        "SAMEATS prélève 1 % HT sur les commandes payées en ligne, et rien sur les commandes payées sur place ou en espèces. Les frais du prestataire de paiement restent à votre charge.",
        "SAMEATS charges 1% (excl. VAT) on orders paid online, and nothing on orders paid on site or in cash. Payment provider fees remain yours."
      )
    }
  ];

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--text-primary)] font-inter">
      <SEOHead
        title={t(
          "Tarifs SAMEATS - Starter 59 € TTC, Premium 89 € TTC par mois",
          "SAMEATS Pricing - Starter €59, Premium €89 per month incl. VAT"
        )}
        description={t(
          "Découvrez nos tarifs : Starter 59 € TTC et Premium 89 € TTC par mois, sans engagement. Commission de 1 % HT uniquement sur les commandes payées en ligne.",
          "Discover our pricing: Starter €59 and Premium €89 per month incl. VAT, no commitment. 1% commission (excl. VAT) only on orders paid online."
        )}
        keywords={t(
          "tarifs restaurant, prix solution restaurant, abonnement restaurant",
          "restaurant pricing, restaurant solution price, restaurant subscription"
        )}
        structuredData={generateFAQSchema(faqs)}
      />
      <ModernNavigation />
      <div className="pt-20">
        <ModernPricingSection />
      </div>
      <ModernFooter />
    </div>
  );
}