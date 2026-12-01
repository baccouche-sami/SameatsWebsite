import { LegalPage, Section, List, Mail, A, COMPANY } from "@/components/legal-page";

export default function AccountDeletionPage() {
  return (
    <LegalPage
      title="Supprimer votre compte SAMEATS"
      description="Comment demander la suppression de votre compte client SAMEATS et des données associées, avec ou sans l’application."
    >
      <p>
        Cette page concerne le compte client utilisé pour commander auprès d’un restaurant via un site ou une
        application SAMEATS. Elle est éditée par {COMPANY.name}.
      </p>

      <Section title="Depuis l’application SAMEATS">
        <List
          items={[
            "Ouvrez « Mon compte », puis « Mes données personnelles ».",
            "Sélectionnez « Ouvrir la gestion des données ».",
            "Confirmez votre mot de passe, puis choisissez « Demander l’effacement de mon compte ».",
            "Suivez l’état de votre demande et la réponse dans cette même rubrique.",
          ]}
        />
      </Section>

      <Section title="Sans l’application">
        <p>
          Écrivez à <Mail to={COMPANY.privacy} /> avec pour objet « Suppression de mon compte SAMEATS ». Vous n’avez
          pas besoin d’installer l’application.
        </p>
        <List
          items={[
            "Écrivez si possible depuis l’adresse email associée à votre compte.",
            "Indiquez le restaurant auprès duquel vous avez commandé.",
            "Ajoutez si besoin un numéro de commande pour retrouver votre compte.",
            "N’envoyez jamais de mot de passe, de données bancaires ni de pièce d’identité.",
          ]}
        />
        <p>
          Si vous n’avez plus accès à votre adresse email, signalez-le : nous conviendrons d’une vérification adaptée.
        </p>
      </Section>

      <Section title="Ce qui est supprimé">
        <List
          items={[
            "L’accès à votre compte est fermé et vos sessions sont révoquées.",
            "Vos coordonnées, adresses de livraison, notes et préférences sont effacées ou anonymisées.",
            "Votre historique de fidélité et vos abonnements aux communications commerciales sont supprimés.",
          ]}
        />
      </Section>

      <Section title="Ce qui peut être conservé">
        <p>
          Les pièces de vente et de facturation sont conservées anonymisées ou pendant la durée légale (dix ans pour
          les documents comptables), ainsi que les éléments nécessaires à un litige en cours. Les références de
          paiement peuvent être conservées par Stripe selon ses propres obligations. Les sauvegardes chiffrées sont
          supprimées au fil de leur rotation, au plus tard sous douze mois ; elles ne sont restaurées qu’en cas d’incident.
        </p>
      </Section>

      <Section title="Délai de réponse">
        <p>
          Votre demande est traitée par le restaurant concerné avec l’assistance de {COMPANY.name}, dans un délai d’un
          mois. Si ce délai doit être prolongé, vous en êtes informé avec le motif durant ce premier mois. Une commande
          ou un remboursement en cours peut nécessiter une vérification avant l’effacement définitif.
        </p>
      </Section>

      <Section title="Compte professionnel SAMEATS Manager">
        <p>
          Pour un compte d’équipe, contactez le responsable de votre restaurant ou écrivez à{" "}
          <Mail to={COMPANY.contact} />. La procédure ci-dessus ne supprime pas un compte professionnel.
        </p>
        <p>
          Pour en savoir plus, consultez la <A href="/confidentialite">politique de confidentialité</A>.
        </p>
      </Section>
    </LegalPage>
  );
}
