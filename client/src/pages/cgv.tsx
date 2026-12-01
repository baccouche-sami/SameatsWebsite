import { LegalPage, Section, List, Mail, A, COMPANY } from "@/components/legal-page";

export default function CGVPage() {
  return (
    <LegalPage
      title="Conditions générales de vente"
      description="Conditions générales de vente de l’abonnement SAMEATS pour les restaurants : offres, prix, commission, facturation et résiliation."
    >
      <Section title="1. Objet et champ d’application">
        <p>
          Les présentes conditions générales de vente (CGV) régissent la fourniture, par {COMPANY.name} (« SAMKODE »),
          de la solution SAMEATS aux professionnels de la restauration (le « Client ») : site de commande en ligne,
          applications mobiles, espace de gestion (Manager) et services associés.
        </p>
        <p>
          Elles s’appliquent exclusivement entre professionnels. La souscription d’une offre vaut acceptation sans
          réserve des CGV en vigueur à la date de souscription. Les conditions d’achat du Client ne s’appliquent pas,
          sauf accord écrit de SAMKODE.
        </p>
      </Section>

      <Section title="2. Offres et prix">
        <List
          items={[
            <><strong>Starter</strong> : 59 € HT par mois et par organisation cliente.</>,
            <><strong>Premium</strong> : 79 € HT par mois et par organisation cliente.</>,
            <><strong>Frais d’installation</strong> : 500 € HT, facturés une seule fois lors de la première souscription.</>,
            <>
              <strong>Commission</strong> : 1 % HT du montant TTC de chaque commande payée en ligne par carte, Apple Pay
              ou Google Pay sur le compte de paiement du Client. Aucune commission n’est perçue sur les commandes payées
              sur place ou en espèces.
            </>,
          ]}
        />
        <p>
          Les prix sont exprimés hors taxes. La TVA au taux en vigueur (20 % en France métropolitaine) s’y ajoute. Le
          contenu de chaque offre est décrit sur la page <A href="/pricing">Tarifs</A>. SAMKODE peut faire évoluer ses
          prix ; toute hausse est notifiée au moins 30 jours avant son application et permet au Client de résilier
          avant cette date.
        </p>
      </Section>

      <Section title="3. Souscription et durée">
        <p>
          L’abonnement est souscrit en ligne depuis l’espace d’administration, avec paiement par Stripe. Il prend effet
          à la confirmation du paiement, pour une durée d’un mois, renouvelée tacitement de mois en mois.
        </p>
        <p>
          Le Client peut changer d’offre à tout moment depuis son espace de facturation. Le changement est calculé au
          prorata de la période en cours.
        </p>
      </Section>

      <Section title="4. Facturation et paiement">
        <List
          items={[
            <>
              L’abonnement est payable d’avance, chaque mois, par prélèvement automatique sur le moyen de paiement
              enregistré auprès de Stripe. Les factures sont disponibles dans l’espace de facturation.
            </>,
            <>
              La commission est prélevée automatiquement par Stripe, lors de chaque paiement en ligne, sur le compte
              Stripe du Client (montant HT majoré de la TVA à 20 %). Une facture récapitulative des commissions est
              émise par SAMKODE.
            </>,
            <>
              En cas de remboursement d’une commande depuis SAMEATS, la commission correspondante est restituée au
              prorata du montant remboursé.
            </>,
            <>
              Les frais de traitement des paiements facturés par Stripe sont à la charge du Client et réglés directement
              auprès de Stripe, selon son contrat avec Stripe.
            </>,
          ]}
        />
        <p>
          Tout retard de paiement entraîne de plein droit des pénalités égales à trois fois le taux d’intérêt légal et
          une indemnité forfaitaire pour frais de recouvrement de 40 € (articles L. 441-10 et D. 441-5 du Code de
          commerce). Après échec du prélèvement et relance restée sans effet, SAMKODE peut suspendre l’accès au
          service jusqu’à régularisation.
        </p>
      </Section>

      <Section title="5. Paiements des commandes des clients finaux">
        <p>
          Les paiements des clients du restaurant sont encaissés directement sur le compte Stripe du Client, ouvert à
          son nom (Stripe Connect). SAMKODE ne détient jamais ces fonds. Le Client accepte les conditions de Stripe lors
          de l’ouverture de son compte et reste responsable de ses ventes, de ses prix, de la TVA applicable à ses
          produits, des remboursements et des litiges avec ses clients.
        </p>
      </Section>

      <Section title="6. Obligations de SAMKODE">
        <p>
          SAMKODE met en œuvre les moyens raisonnables pour assurer la disponibilité, la sécurité et la sauvegarde
          régulière du service, et fournit une assistance par email à <Mail to={COMPANY.contact} />. Des interruptions
          peuvent intervenir pour maintenance ; elles sont, dans la mesure du possible, planifiées en heures creuses.
          SAMKODE est tenue d’une obligation de moyens.
        </p>
      </Section>

      <Section title="7. Obligations du Client">
        <List
          items={[
            "Fournir des informations exactes et tenir à jour sa carte, ses prix, ses horaires et ses mentions légales.",
            "Respecter la réglementation applicable à son activité (hygiène, allergènes, information du consommateur, TVA).",
            "Garder confidentiels ses identifiants et ceux de son équipe.",
            "Ne pas utiliser le service à des fins illicites ou de manière à en perturber le fonctionnement.",
          ]}
        />
      </Section>

      <Section title="8. Données personnelles">
        <p>
          Pour les données de ses clients finaux (commandes, comptes, fidélité), le Client agit en qualité de
          responsable de traitement et SAMKODE en qualité de sous-traitant, au sens de l’article 28 du RGPD. SAMKODE
          traite ces données uniquement pour fournir le service, sur instruction du Client, assure leur sécurité et
          aide le Client à répondre aux demandes d’exercice des droits. Les sous-traitants ultérieurs (hébergement,
          paiement, envoi d’emails) sont listés dans la <A href="/confidentialite">politique de confidentialité</A>.
        </p>
        <p>
          À la fin du contrat, le Client peut exporter ses données ; elles sont ensuite supprimées dans un délai de 90
          jours, sous réserve des obligations légales de conservation.
        </p>
      </Section>

      <Section title="9. Responsabilité">
        <p>
          La responsabilité de SAMKODE est limitée aux dommages directs et prouvés, dans la limite des sommes
          effectivement versées par le Client au titre des douze mois précédant le fait générateur. SAMKODE n’est pas
          responsable des pertes indirectes (perte de chiffre d’affaires, de clientèle ou de données imputables au
          Client), ni des défaillances des services tiers (Stripe, opérateurs, stores) ou des cas de force majeure.
        </p>
      </Section>

      <Section title="10. Résiliation">
        <p>
          Le Client peut résilier son abonnement à tout moment depuis son espace de facturation. La résiliation prend
          effet à la fin de la période mensuelle en cours ; le mois commencé reste dû et les frais d’installation ne
          sont pas remboursables.
        </p>
        <p>
          En cas de manquement grave de l’une des parties, non réparé dans les 15 jours suivant une mise en demeure par
          email, l’autre partie peut résilier le contrat de plein droit.
        </p>
      </Section>

      <Section title="11. Propriété intellectuelle">
        <p>
          SAMKODE reste propriétaire de la solution SAMEATS et concède au Client un droit d’utilisation personnel et non
          exclusif pour la durée de l’abonnement. Le Client reste propriétaire de ses contenus (carte, photos, logos)
          et autorise SAMKODE à les utiliser pour fournir le service.
        </p>
      </Section>

      <Section title="12. Droit applicable et litiges">
        <p>
          Les présentes CGV sont soumises au droit français. À défaut d’accord amiable, tout litige relève de la
          compétence exclusive du Tribunal de commerce d’Évry.
        </p>
        <p>
          {COMPANY.name}, {COMPANY.address} — {COMPANY.rcs} — TVA {COMPANY.vat}.
        </p>
      </Section>
    </LegalPage>
  );
}
