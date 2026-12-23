import Link from "next/link";
import type { Project } from "@/content/projects";
import { isReviewSubject, type Review } from "@/content/reviews";
import { ReviewCard } from "./review-card";
import { ReviewForm } from "./review-form";
import { keepsReviews, publishedReviews } from "./review-store";
import { reviewVoice, voiceLooks } from "./review-voices";
import { Average, FEW, FewVoices } from "./voices";

/** Au-delà, la page s'alourdit sans qu'on lise davantage : les plus récents suffisent. */
const MAX_ON_WALL = 60;

/** Tous les avis publiés, du plus récent au plus ancien. Rien tant qu'il n'y en a aucun. */
function Wall({ reviews, project }: { reviews: readonly Review[]; project?: Project }) {
  if (reviews.length === 0) return null;
  const voices = reviews.slice(0, MAX_ON_WALL).map(reviewVoice);
  return (
    <section id="lire" className="sec rv-wall" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="reviews-title" className="sec-title">
            <span>{project ? `Ils utilisent ${project.name}.` : "Ils en parlent déjà."}</span>{" "}
            <span>{project ? "Ils en parlent." : "Avec leurs mots."}</span>
          </h2>
          <Average reviews={reviews} />
        </div>
        {voices.length <= FEW ? (
          <FewVoices voices={voices} />
        ) : (
          <ul className="rv-columns" role="list">
            {voices.map((voice) => (
              <li key={voice.key}>
                <ReviewCard voice={voice} look={voiceLooks[voice.subject]} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

/**
 * La page « Avis » : on donne sa note, puis on lit celles des autres. La même pour tout ce que fait TrillionX
 * (/avis), ou pour un seul logiciel (/avis/ordivex), déjà choisi dans le formulaire.
 */
export async function ReviewsPage({ project }: { project?: Project }) {
  const all = await publishedReviews();
  const reviews = project ? all.filter((review) => review.subject === project.slug) : all;

  return (
    <>
      <ReviewForm
        crumbs={
          <nav className="crumbs" aria-label="Fil d’Ariane">
            <ol>
              <li>
                <Link href="/">Accueil</Link>
              </li>
              {project && (
                <li>
                  <Link href={`/realisations/${project.slug}`}>{project.name}</Link>
                </li>
              )}
              <li>
                <span aria-current="page">Avis</span>
              </li>
            </ol>
          </nav>
        }
        title={[project ? `${project.name} et vous.` : "À vous la parole.", "Une note, un mot."]}
        lead={
          project
            ? `Ce que ${project.name} a changé dans votre travail, ce qui peut encore être mieux : dites-le comme vous le pensez. Aucun compte à créer.`
            : "Un logiciel, un site, une application, un film : dites comment s’est passé votre projet avec nous. Aucun compte à créer."
        }
        initialSubject={project && isReviewSubject(project.slug) ? project.slug : undefined}
        kept={keepsReviews()}
        looks={voiceLooks}
      />
      <Wall reviews={reviews} project={project} />
    </>
  );
}
