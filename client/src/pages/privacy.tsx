import { LegalPage, Section, List, Mail, A, COMPANY } from "@/components/legal-page";

const rows: [string, string][] = [
  [
    "Compte et commande client",
    "Nom, email, téléphone, identifiants de connexion, panier, commandes et historique : accès au compte, préparation, retrait ou livraison des repas.",
  ],
  [
    "Livraison",
    "Adresse et indications saisies. Si vous l’autorisez, votre position est utilisée une fois pour proposer une adresse ; aucun suivi en arrière-plan.",
  ],
  [
    "Paiement",
    "Montant, références et état du paiement ou du remboursement. Les données de carte sont saisies chez Stripe : SAMEATS ne stocke ni numéro complet ni cryptogramme.",
  ],
  [
    "Fidélité et communications",
    "Points, historique et préférences de communication. Les offres commerciales sont facultatives et distinctes des messages liés à la commande.",
  ],
  [
    "Comptes professionnels (Manager)",
    "Identité professionnelle, rôles, établissements et actions de gestion. Les imprimantes configurées reçoivent les informations des tickets.",
  ],
  [
    "Notifications push",
    "Si vous les autorisez : jeton de notification de l’appareil et plateforme (iOS ou Android). Application client : suivi des commandes et, si vous les acceptez, offres du restaurant. SAMEATS Manager : alerte de l’équipe à chaque nouvelle commande (numéro, mode de retrait, montant, nombre d’articles), sans le nom ni les coordonnées du client.",
  ],
  [
    "Fonctionnement et sécurité",
    "Sessions, journaux techniques et données de connexion nécessaires à la sécurité et à la prévention de la fraude.",
  ],
];

const retention: [string, string][] = [
  ["Compte client, historique et fidélité", "Jusqu’à la suppression du compte, puis 3 ans après la dernière activité au plus."],
  ["Prospection et préférences", "3 ans après le dernier contact ; la preuve du consentement est conservée pendant la même durée."],
  ["Pièces comptables et factures", "10 ans (obligation légale), sous forme anonymisée lorsque c’est possible."],
  ["Journaux d’envoi d’emails", "90 jours."],
  ["Jetons de notification push", "Manager : jusqu’à la déconnexion de l’appareil, ou dès que le service de notification le signale comme invalide. Client : jusqu’à la suppression du compte."],
  ["Journaux techniques et de sécurité", "12 mois au plus."],
  ["Sauvegardes chiffrées", "30 jours sur le serveur, 12 mois au plus hors serveur, par rotation automatique."],
];

function Table({ head, rows }: { head: [string, string]; rows: [string, string][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-[var(--border)]">
            <th className="py-2 pr-4 font-semibold">{head[0]}</th>
            <th className="py-2 font-semibold">{head[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([a, b]) => (
            <tr key={a} className="border-b border-[var(--border)] align-top">
              <td className="py-2 pr-4 font-medium">{a}</td>
              <td className="py-2">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Politique de confidentialité"
      updated="10 décembre 2026"
      description="Comment SAMEATS et les restaurants utilisent vos données personnelles sur les sites et applications de commande SAMEATS et SAMEATS Manager."
    >
      <p>
        Cette politique s’applique au site www.sameats.fr, à la plateforme app.sameats.fr, aux sites de commande des
        restaurants hébergés par SAMEATS et aux applications SAMEATS et SAMEATS Manager.
      </p>

      <Section title="Qui est responsable ?">
        <p>
          SAMEATS est édité par <strong>{COMPANY.name}</strong>, {COMPANY.address} (SIRET {COMPANY.siret}).
        </p>
        <List
          items={[
            <>
              Pour vos commandes, votre compte client et la fidélité, le <strong>restaurant</strong> auprès duquel vous
              commandez est responsable du traitement. {COMPANY.name} agit pour son compte en tant que sous-traitant.
              Les coordonnées du restaurant figurent sur son site de commande.
            </>,
            <>
              Pour le site vitrine, les comptes professionnels, l’abonnement des restaurants et la sécurité de la
              plateforme, <strong>{COMPANY.name}</strong> est responsable du traitement.
            </>,
          ]}
        />
        <p>
          Contact pour vos données : <Mail to={COMPANY.privacy} />.
        </p>
      </Section>

      <Section title="Les données utilisées">
        <Table head={["Parcours", "Données et finalité"]} rows={rows} />
      </Section>

      <Section title="Bases légales">
        <List
          items={[
            "Exécution du contrat : compte, commande, paiement, livraison, abonnement des restaurants.",
            "Obligation légale : facturation et comptabilité.",
            "Consentement : offres commerciales et géolocalisation, retirables à tout moment.",
            "Intérêt légitime : sécurité du service, prévention de la fraude et amélioration de la plateforme.",
          ]}
        />
        <p>
          Sans les informations obligatoires (coordonnées, adresse de livraison), le restaurant ne peut pas traiter la
          commande. La géolocalisation et les offres commerciales sont facultatives.
        </p>
      </Section>

      <Section title="Destinataires et prestataires">
        <p>
          Le restaurant et son équipe autorisée, {COMPANY.name} pour le fonctionnement et l’assistance, et les
          prestataires suivants, chacun pour ce qui le concerne :
        </p>
        <List
          items={[
            <><strong>OVHcloud</strong> (OVH SAS, France) : hébergement de la plateforme, des bases de données et des sauvegardes, dans l’Union européenne.</>,
            <><strong>Stripe</strong> (Stripe Payments Europe, Irlande) : paiements, remboursements et prévention de la fraude.</>,
            <><strong>Brevo</strong> (Sendinblue SAS, France) : envoi des emails et SMS liés aux commandes et au compte.</>,
            <><strong>IGN — Géoplateforme</strong> (France) : recherche d’adresse, via le serveur SAMEATS.</>,
            <><strong>Vercel</strong> (Vercel Inc., États-Unis) : hébergement du site vitrine www.sameats.fr uniquement.</>,
            <><strong>Expo</strong> (650 Industries Inc., États-Unis) : acheminement des notifications push des applications (jeton de l’appareil et contenu de la notification).</>,
            <><strong>Apple et Google</strong> : distribution des applications, remise des notifications push (Apple Push Notification service, Firebase Cloud Messaging) et, si vous les utilisez, Apple Pay et Google Pay.</>,
          ]}
        />
        <p>
          Lorsque des données sont transférées hors de l’Union européenne (Stripe, Vercel, Expo, Apple, Google), le transfert
          est encadré par le cadre de protection des données UE–États-Unis ou par les clauses contractuelles types de
          la Commission européenne. Vos données ne sont jamais vendues.
        </p>
      </Section>

      <Section title="Durées de conservation">
        <Table head={["Catégorie", "Durée"]} rows={retention} />
      </Section>

      <Section title="Vos droits">
        <p>
          Vous pouvez demander l’accès, la rectification, l’effacement, la limitation ou la portabilité de vos données,
          vous opposer à leur utilisation et retirer votre consentement à tout moment. Écrivez à{" "}
          <Mail to={COMPANY.privacy} />. Une réponse vous est apportée sous un mois ; une vérification proportionnée de
          votre identité peut être demandée. N’envoyez jamais de mot de passe ni de numéro de carte.
        </p>
        <p>
          Pour fermer votre compte client, suivez la procédure de{" "}
          <A href="/suppression-compte">suppression de compte</A>. Vous pouvez aussi saisir la{" "}
          <A href="https://www.cnil.fr/fr/plaintes">CNIL</A>.
        </p>
      </Section>

      <Section title="Sécurité et permissions des applications">
        <List
          items={[
            "Les échanges sont chiffrés (HTTPS) et les accès professionnels sont limités par rôle et par établissement.",
            "Localisation : facultative, uniquement pour proposer une adresse de livraison ; la saisie manuelle reste possible.",
            "Caméra (iOS) : uniquement si vous choisissez de scanner une carte bancaire au paiement.",
            "Bluetooth et réseau local (Manager) : uniquement pour les imprimantes de tickets configurées.",
            "Notifications : suivi des commandes (application client) et alerte des nouvelles commandes (Manager), désactivables à tout moment dans les réglages de l’appareil.",
          ]}
        />
      </Section>

      <Section title="Cookies">
        <p>
          Les sites SAMEATS utilisent uniquement les cookies nécessaires à leur fonctionnement (session, panier,
          langue). Voir la <A href="/cookies">politique cookies</A>.
        </p>
      </Section>

      <Section title="Modifications">
        <p>
          Cette politique peut évoluer avec le service. La date de mise à jour figure en haut de page ; les changements
          importants sont signalés dans les applications ou par email.
        </p>
      </Section>
    </LegalPage>
  );
}
