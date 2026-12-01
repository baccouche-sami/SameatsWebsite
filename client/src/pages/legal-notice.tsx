import { LegalPage, Section, List, Mail, A, COMPANY } from "@/components/legal-page";

export default function LegalNoticePage() {
  return (
    <LegalPage
      title="Mentions légales"
      description="Mentions légales du site SAMEATS et de la plateforme app.sameats.fr, éditées par SAMKODE SAS."
    >
      <Section title="Éditeur">
        <p>
          Le site www.sameats.fr, la plateforme app.sameats.fr, les sites de commande des restaurants hébergés sur
          sameats.fr et les applications SAMEATS et SAMEATS Manager sont édités par :
        </p>
        <List
          items={[
            <><strong>{COMPANY.name}</strong>, {COMPANY.form} au capital de {COMPANY.capital}</>,
            <>Siège social : {COMPANY.address}</>,
            <>SIRET : {COMPANY.siret} — {COMPANY.rcs}</>,
            <>N° de TVA intracommunautaire : {COMPANY.vat}</>,
            <>Contact : <Mail to={COMPANY.contact} /></>,
          ]}
        />
        <p>Directeur de la publication : le Président de {COMPANY.name}.</p>
      </Section>

      <Section title="Hébergement">
        <List
          items={[
            <>
              <strong>Site vitrine www.sameats.fr</strong> : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723,
              États-Unis — <A href="https://vercel.com">vercel.com</A>.
            </>,
            <>
              <strong>Plateforme app.sameats.fr et sites des restaurants</strong> : OVH SAS, 2 rue Kellermann, 59100
              Roubaix, France — <A href="https://www.ovhcloud.com">ovhcloud.com</A>.
            </>,
          ]}
        />
      </Section>

      <Section title="Restaurants utilisant SAMEATS">
        <p>
          Chaque site ou application de commande d’un restaurant est exploité par ce restaurant, qui vend ses propres
          produits et reste responsable de son offre, de ses prix, de ses informations légales et de l’exécution des
          commandes. {COMPANY.name} fournit la solution technique.
        </p>
      </Section>

      <Section title="Propriété intellectuelle">
        <p>
          La marque SAMEATS, les logos, les logiciels, les textes et les visuels du site sont la propriété de{" "}
          {COMPANY.name} ou de leurs titulaires respectifs. Toute reproduction ou réutilisation sans autorisation écrite
          est interdite. Les contenus publiés par les restaurants (cartes, photos, logos) restent leur propriété.
        </p>
      </Section>

      <Section title="Données personnelles et cookies">
        <p>
          Le traitement des données personnelles est décrit dans la{" "}
          <A href="/confidentialite">politique de confidentialité</A> et l’utilisation des traceurs dans la{" "}
          <A href="/cookies">politique cookies</A>. Pour fermer un compte client, consultez la page{" "}
          <A href="/suppression-compte">suppression de compte</A>.
        </p>
      </Section>

      <Section title="Conditions applicables">
        <p>
          L’abonnement des restaurants à SAMEATS est régi par les{" "}
          <A href="/cgv">conditions générales de vente</A>. L’utilisation des sites et applications de commande est
          régie par les <A href="/terms">conditions générales d’utilisation</A>.
        </p>
      </Section>
    </LegalPage>
  );
}
