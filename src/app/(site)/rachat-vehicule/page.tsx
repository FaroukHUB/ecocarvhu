import Link from "next/link";
import { pages } from "@/content/pages";
import { resolveFileLimits } from "@/lib/forms/files";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink, Container, Eyebrow, H2, Notice, Section } from "@/components/ui/primitives";
import { Faq } from "@/components/ui/Faq";
import { RequestSteps } from "@/components/sections/RequestSteps";
import { BuybackForm } from "@/components/forms/RequestForms";
import { CallBand } from "@/components/sections/CallBand";

const page = pages.rachat;

export const metadata = buildMetadata({ path: page.path, title: page.title, description: page.description });

const faq = [
  {
    q: "Pouvez-vous me donner un prix en ligne ?",
    a: "Non. Le site ne calcule aucune estimation automatique. L'équipe étudie les caractéristiques et les photos, puis vous indique si une offre est possible.",
  },
  {
    q: "Quelle différence avec un enlèvement d'épave ?",
    a: "L'étude de rachat concerne un véhicule qui garde une valeur (pièces, réparation possible). Si le véhicule est hors d'usage, l'enlèvement vers un centre VHU est plus adapté.",
  },
  {
    q: "Rachetez-vous les taxis ?",
    a: "Oui : taxis à fort kilométrage, accidentés ou en panne, sur étude. Une page dédiée explique quoi indiquer.",
    link: { href: "/rachat-taxi", label: "Rachat de taxi" },
  },
  {
    q: "Peut-on revendre une voiture en panne ?",
    a: "Oui, mais pas à n'importe qui. Si elle n'est plus en état de rouler, la vente à un particulier est interdite, même « pour pièces » : elle doit être vendue à un professionnel de l'automobile. Une voiture en panne qui roule encore suit les règles d'une vente ordinaire, contrôle technique compris.",
    link: { href: "/blog/vendre-voiture-en-panne", label: "Vendre une voiture en panne : à qui ?" },
  },
  {
    q: "Vaut-il mieux vendre une voiture non roulante à un professionnel ou à la casse ?",
    a: "Cela dépend de son état. Si elle garde une valeur (réparation possible, pièces), une étude de rachat par un professionnel peut aboutir à une offre. Si elle est hors d'usage, elle doit être remise à un centre VHU agréé pour destruction, qui délivre le certificat de destruction. Dans les deux cas, comparez le montant réellement versé, les frais éventuels et les justificatifs remis.",
  },
  {
    q: "Faut-il déplacer la voiture pour la faire racheter ?",
    a: "Non, et n'essayez pas de faire rouler un véhicule dangereux. Indiquez où il est stationné et comment y accéder (rue, cour, parking, sous-sol) : la reprise sur place est étudiée avec votre dossier, et ses conditions sont confirmées après étude.",
  },
  {
    q: "Quels documents faut-il pour vendre une voiture en panne à un professionnel ?",
    a: "La carte grise au nom du vendeur (signée par tous les titulaires), un certificat de situation administrative de moins de 15 jours et la déclaration de cession. La vente doit être faite par le propriétaire. Ces documents ne sont pas demandés dans le formulaire.",
  },
];

export default function RachatPage() {
  const limits = resolveFileLimits();
  return (
    <>
      <PageHero
        crumbs={[{ name: page.label, path: page.path }]}
        eyebrow="Étude de rachat"
        title={page.h1}
        lead={
          <p>
            Voiture non roulante, moteur HS, accidentée ou très kilométrée, taxi compris : envoyez ses
            caractéristiques et quelques photos. L&apos;équipe étudie la demande et vous répond. Il ne s&apos;agit
            ni d&apos;une estimation automatique ni d&apos;une offre garantie.
          </p>
        }
        actions={<ButtonLink href="#demande">Demander une étude</ButtonLink>}
      />

      <Section labelledBy="etapes-title">
        <Eyebrow>Déroulement</Eyebrow>
        <H2 id="etapes-title">Comment se passe l&apos;étude</H2>
        <div className="mt-8">
          <RequestSteps
            steps={[
              { title: "Description", text: "Caractéristiques, kilométrage, état, photos." },
              { title: "Étude", text: "L'équipe examine la demande et peut vous poser des questions." },
              { title: "Réponse", text: "Proposition, ou orientation vers un enlèvement si le véhicule est hors d'usage." },
              { title: "Cession", text: "Uniquement si vous acceptez, avec les documents de cession." },
            ]}
          />
        </div>
      </Section>

      <Section tone="mint" labelledBy="vehicules-title">
        <Eyebrow>Quels véhicules</Eyebrow>
        <H2 id="vehicules-title">Voiture en panne, non roulante ou accidentée : ce qui peut être étudié</H2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="card p-7">
            <h3 className="text-xl font-semibold tracking-tight">Les situations courantes</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-2">
              <li>Voiture qui ne démarre plus ou ne roule plus : moteur HS, boîte, embrayage, panne électronique.</li>
              <li>Véhicule accidenté, avec ou sans rapport d&apos;expertise.</li>
              <li>Réparation plus chère que la valeur de la voiture, ou véhicule très kilométré.</li>
              <li>Véhicule immobilisé depuis longtemps dans une cour, un garage ou un parking.</li>
            </ul>
          </div>
          <div className="card p-7">
            <h3 className="text-xl font-semibold tracking-tight">Ce qui compte dans l&apos;étude</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-2">
              <li>Modèle, année, motorisation et kilométrage.</li>
              <li>La panne ou les dommages, décrits simplement (« ne démarre plus depuis… » suffit).</li>
              <li>Les documents : carte grise au nom du vendeur, situation administrative.</li>
              <li>Le lieu de stationnement en Provence-Alpes-Côte d&apos;Azur et l&apos;accès au véhicule.</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-4 rounded-3xl bg-ink p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lime">Chauffeurs de taxi</p>
            <p className="mt-1.5 text-xl font-bold tracking-tight">
              Taxi à fort kilométrage ou accidenté ? On le rachète.
            </p>
          </div>
          <ButtonLink href={pages.rachatTaxi.path}>Rachat de taxi</ButtonLink>
        </div>
        <p className="mt-6 max-w-3xl text-ink-3">
          Vous hésitez entre vendre, réparer ou faire détruire ? Lisez notre guide{" "}
          <Link href="/blog/vendre-voiture-en-panne" className="font-semibold text-brand underline">
            vendre une voiture en panne ou non roulante
          </Link>
          .
        </p>
      </Section>

      <Section labelledBy="qui-title">
        <Eyebrow>Avant de vendre</Eyebrow>
        <H2 id="qui-title">Voiture non roulante : à qui la vendre ?</H2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="card p-7">
            <h3 className="text-xl font-semibold tracking-tight">À un particulier</h3>
            <p className="mt-3 text-ink-2">
              Interdit si la voiture n&apos;est plus en état de rouler, même avec une annonce « pour pièces ». Une voiture qui
              roule encore suit les règles d&apos;une vente ordinaire, contrôle technique compris.
            </p>
          </div>
          <div className="card p-7">
            <h3 className="text-xl font-semibold tracking-tight">À un professionnel</h3>
            <p className="mt-3 text-ink-2">
              La bonne voie si le véhicule garde une valeur : réparation possible, pièces réutilisables. L&apos;offre dépend de
              l&apos;examen du dossier ; aucun montant n&apos;est garanti à l&apos;avance.
            </p>
          </div>
          <div className="card p-7">
            <h3 className="text-xl font-semibold tracking-tight">Pour destruction</h3>
            <p className="mt-3 text-ink-2">
              Si le véhicule est hors d&apos;usage, il doit être remis à un centre VHU agréé, qui délivre le certificat de
              destruction.{" "}
              <Link href={pages.enlevement.path} className="font-semibold text-brand underline">
                Voir l&apos;enlèvement d&apos;épave
              </Link>
              .
            </p>
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-sm text-ink-3">
          Source : Service-Public, « Peut-on vendre ou acheter un véhicule non roulant ? ». Le détail est expliqué dans notre guide{" "}
          <Link href="/blog/vendre-voiture-en-panne" className="font-semibold text-brand underline">
            vendre une voiture en panne ou non roulante
          </Link>
          .
        </p>
      </Section>

      <section id="demande" aria-labelledby="demande-title" className="scroll-mt-20 bg-surface py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-3xl border border-line bg-paper p-5 shadow-[0_30px_60px_-40px_rgb(11_19_16/0.35)] sm:p-9">
            <H2 id="demande-title" className="!mt-0 mb-6">
              Demande d&apos;étude de rachat
            </H2>
            <BuybackForm pagePath={page.path} limits={limits} />
          </div>
          <aside className="space-y-5">
            <Notice title="Des photos utiles">
              Avant, arrière, les deux côtés, l&apos;intérieur et le compteur. Montrez les dommages de près.
            </Notice>
            <Notice tone="warn" title="Pas d'offre automatique">
              Aucun montant n&apos;est garanti avant l&apos;examen du véhicule.
            </Notice>
            <p className="text-sm text-ink-3">
              Le véhicule est hors d&apos;usage ?{" "}
              <Link href={pages.enlevement.path} className="font-semibold text-brand underline">
                Demandez plutôt un enlèvement
              </Link>
              .
            </p>
          </aside>
        </Container>
      </section>

      <Section labelledBy="faq-title">
        <H2 id="faq-title">Questions fréquentes sur le rachat</H2>
        <div className="mt-8">
          <Faq items={faq} />
        </div>
      </Section>

      <CallBand
        placement="rachat"
        formHref="#demande"
        formLabel="Demander une étude de rachat"
        title="Une voiture en panne à vendre ?"
        text="Décrivez-la et joignez quelques photos : l'équipe étudie le rachat et vous répond. Aucun montant n'est garanti avant l'examen."
      />
    </>
  );
}
