import { Link } from "wouter";
import { useLanguage } from "./language-provider";

export function ModernPricingSection() {
  const { t } = useLanguage();
  // Grille SAMEATS du 2 décembre 2026 : prix TTC, TVA de 20 % incluse.
  const plans = [
    {
      name: t("Starter", "Starter"),
      description: t("Pour lancer la commande en ligne", "To launch online ordering"),
      price: "59",
      priceExclVat: "49,17",
      features: [
        t("Site web de commande", "Ordering website"),
        t("1 application mobile client", "1 customer mobile app"),
        t("Back-office de gestion", "Management back-office"),
        t("Paiement en ligne : carte, Apple Pay, Google Pay", "Online payment: card, Apple Pay, Google Pay"),
        t("1 établissement", "1 location"),
        t("Jusqu'à 100 commandes/mois", "Up to 100 orders/month")
      ],
      highlighted: false,
      gradient: "from-blue-500 to-cyan-400"
    },
    {
      name: t("Premium", "Premium"),
      description: t("Pour fidéliser et développer vos ventes", "To build loyalty and grow sales"),
      price: "89",
      priceExclVat: "74,17",
      features: [
        t("Tout du plan Starter", "Everything in Starter"),
        t("2 applications mobiles client", "2 customer mobile apps"),
        t("Programme de fidélité", "Loyalty program"),
        t("Commandes illimitées", "Unlimited orders")
      ],
      highlighted: true,
      gradient: "from-orange-500 to-pink-500"
    }
  ];

  const faqs = [
    {
      question: t("Les prix sont-ils TTC ?", "Do prices include VAT?"),
      answer: t(
        "Oui : 59 € ou 89 € TTC par mois, TVA de 20 % incluse (soit 49,17 € ou 74,17 € HT). Sans engagement au-delà du mois commencé.",
        "Yes: €59 or €89 per month including 20% VAT (€49.17 or €74.17 excl. VAT). No commitment beyond the current month."
      )
    },
    {
      question: t("Y a-t-il des commissions sur les ventes ?", "Are there any commissions on sales?"),
      answer: t(
        "Seulement 1 % HT sur les commandes payées en ligne. Aucune commission sur les commandes payées sur place ou en espèces. Les frais du prestataire de paiement restent à votre charge.",
        "Only 1% (excl. VAT) on orders paid online. No commission on orders paid on site or in cash. Payment provider fees remain yours."
      )
    },
    {
      question: t("Puis-je changer de plan à tout moment ?", "Can I change plans anytime?"),
      answer: t(
        "Oui, vous pouvez passer de Starter à Premium, ou l'inverse, depuis votre espace d'administration.",
        "Yes, you can switch between Starter and Premium from your admin area."
      )
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 dot-pattern"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center px-4 py-2 bg-[var(--surface)]/50 backdrop-blur-sm border border-[var(--border)] rounded-full mb-6">
            <i className="fas fa-tag text-[var(--primary)] mr-2"></i>
            <span className="text-sm text-[var(--text-secondary)]">
              {t("Tarification transparente", "Transparent pricing")}
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-[var(--text-primary)]">
              {t("Des prix", "Pricing")}
            </span>
            <br />
            <span className="gradient-text-modern">
              {t("sans surprise", "without surprises")}
            </span>
          </h2>
          
          <p className="text-xl text-[var(--text-secondary)] max-w-3xl mx-auto mb-8">
            {t(
              "Choisissez le plan qui correspond à vos besoins. Prix TTC, sans engagement, sans frais caché.",
              "Choose the plan that fits your needs. VAT included, no commitment, no hidden fees."
            )}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative animate-fade-in-up ${
                plan.highlighted 
                  ? 'md:scale-105 md:-translate-y-4' 
                  : ''
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Popular Badge */}
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] text-white px-4 py-2 rounded-full text-sm font-medium">
                    {t("Plus populaire", "Most popular")}
                  </div>
                </div>
              )}

              <div className={`modern-card p-8 relative overflow-hidden h-full ${
                plan.highlighted ? 'border-[var(--primary)]' : ''
              }`}>
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-0 hover:opacity-5 transition-opacity duration-500`} />
                
                {/* Plan Header */}
                <div className="relative mb-8">
                  <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-[var(--text-secondary)]">
                    {plan.description}
                  </p>
                </div>

                {/* Pricing */}
                <div className="relative mb-8">
                  <div className="flex items-baseline mb-2">
                    <span className="text-4xl font-bold gradient-text-modern">
                      {plan.price} €
                    </span>
                    <span className="text-[var(--text-secondary)] ml-2">
                      {t("TTC / mois", "incl. VAT / month")}
                    </span>
                  </div>
                  <div className="text-sm text-[var(--text-muted)]">
                    {t(`soit ${plan.priceExclVat} € HT`, `i.e. €${plan.priceExclVat.replace(",", ".")} excl. VAT`)}
                  </div>
                  <div className="text-sm text-[var(--text-muted)] mt-2">
                    {t("+ 1 % HT sur les commandes payées en ligne", "+ 1% excl. VAT on orders paid online")}
                  </div>
                </div>

                {/* Features */}
                <div className="relative mb-8">
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <i className="fas fa-check text-[var(--success)] mr-3 w-4"></i>
                        <span className="text-[var(--text-secondary)]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <div className="relative">
                  <Link href="/contact">
                    <button className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                      plan.highlighted
                        ? 'btn-modern-primary'
                        : 'btn-modern-secondary'
                    }`}>
                      {t("Commencer maintenant", "Start now")}
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto animate-fade-in-up" style={{ animationDelay: "400ms" }}>
          <h3 className="text-3xl font-bold text-center mb-12">
            <span className="gradient-text-modern">
              {t("Questions fréquentes", "Frequently asked questions")}
            </span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {faqs.map((faq, index) => (
              <div key={index} className="modern-card p-6">
                <h4 className="font-semibold text-[var(--text-primary)] mb-3">
                  {faq.question}
                </h4>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 animate-fade-in-up" style={{ animationDelay: "500ms" }}>
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-4">
              {t("Encore des questions ?", "Still have questions?")}
            </h3>
            <p className="text-[var(--text-secondary)] mb-6">
              {t(
                "Notre équipe est là pour vous aider à choisir le meilleur plan",
                "Our team is here to help you choose the best plan"
              )}
            </p>
            <Link href="/contact">
              <button className="btn-modern-primary text-lg">
                <i className="fas fa-comments mr-2"></i>
                {t("Parler à un expert", "Talk to an expert")}
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}