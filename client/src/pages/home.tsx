import { ModernNavigation } from "@/components/modern-navigation";
import { ModernHero } from "@/components/modern-hero";
import { ModernFeaturesAdvanced } from "@/components/modern-features-advanced";
import { ModernClientGallery } from "@/components/modern-client-gallery";
import { ModernTestimonials } from "@/components/modern-testimonials";
import { ModernPricingSection } from "@/components/modern-pricing-section";
import { ModernQuoteSection } from "@/components/modern-quote-section";
import { ModernFooter } from "@/components/modern-footer";
import { SEOHead, generateOrganizationSchema } from "@/components/seo-head";
import { useLanguage } from "@/components/language-provider";

export default function Home() {
  const { t, language } = useLanguage();
  
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--text-primary)] font-inter overflow-x-hidden mobile-text-optimize">
      <SEOHead
        title={t(
          "SAMEATS - Solution complète de commande en ligne pour restaurants",
          "SAMEATS - Complete online ordering solution for restaurants"
        )}
        description={t(
          "Digitalisez votre restaurant avec SAMEATS : site web, applications mobiles et back-office. Abonnement dès 59 € TTC par mois, sans engagement, et 1 % HT seulement sur les commandes payées en ligne.",
          "Digitize your restaurant with SAMEATS: website, mobile apps and back-office. Subscription from €59 per month incl. VAT, no commitment, and only 1% (excl. VAT) on orders paid online."
        )}
        keywords={t(
          "restaurant en ligne, commande restaurant, site web restaurant, application restaurant, digitalisation restaurant, commande en direct",
          "restaurant online, restaurant ordering, restaurant website, restaurant app, restaurant digitization, direct ordering"
        )}
        structuredData={generateOrganizationSchema(language)}
      />
      
      <ModernNavigation />
      <ModernHero />
      <ModernFeaturesAdvanced />
      <ModernClientGallery />
      <ModernTestimonials />
      <ModernPricingSection />
      <ModernQuoteSection />
      <ModernFooter />
    </div>
  );
}
