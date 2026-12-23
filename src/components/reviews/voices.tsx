import Link from "next/link";
import { reviewsHref } from "@/config/site";
import type { Review } from "@/content/reviews";
import { ReviewCard } from "./review-card";
import { ReviewStrip } from "./review-strip";
import { averageOf, voiceLooks, type Voice } from "./review-voices";
import { Star } from "./stars";

/** La note moyenne, à partir de trois avis : « 4,8 sur 5, d'après 12 avis ». « href » : où les lire tous. */
export function Average({ reviews, href }: { reviews: readonly Review[]; href?: string }) {
  const average = averageOf(reviews);
  if (!average) return null;
  const count = `${average.count}\u00a0avis`;
  return (
    <p className="rv-average">
      <Star />
      <span>
        <strong>{average.value}</strong> sur&nbsp;5, d’après {href ? <Link href={href}>{count}</Link> : count}
      </span>
    </p>
  );
}

/** Jusque-là, tous les avis tiennent à l'écran d'un seul coup. */
export const FEW = 3;

/** Un seul avis, en grand sur toute la largeur ; deux ou trois, côte à côte. */
export function FewVoices({ voices }: { voices: readonly Voice[] }) {
  const [first] = voices;
  if (voices.length === 1 && first) return <ReviewCard voice={first} look={voiceLooks[first.subject]} feature />;
  return (
    <ul className="rv-few" role="list" data-count={voices.length}>
      {voices.map((voice) => (
        <li key={voice.key}>
          <ReviewCard voice={voice} look={voiceLooks[voice.subject]} />
        </li>
      ))}
    </ul>
  );
}

/** Au-delà, la rangée deviendrait interminable : la suite se lit sur la page « Avis ». */
const MAX_IN_STRIP = 12;

type VoicesProps = {
  voices: readonly Voice[];
  /** Les avis notés, pour la moyenne. */
  reviews: readonly Review[];
  /** Le logiciel dont parlent toutes ces voix, sur sa propre page. */
  product?: string;
};

/** Les mots des clients sous les noms des partenaires : jusqu'à trois d'un coup, davantage dans une rangée qui défile. */
export function Voices({ voices, reviews, product }: VoicesProps) {
  if (voices.length === 0) return null;

  const average = <Average reviews={reviews} href={`${product ? `${reviewsHref}/${product}` : reviewsHref}#lire`} />;

  if (voices.length <= FEW) {
    return (
      <div className="rv-voices">
        {average}
        <FewVoices voices={voices} />
      </div>
    );
  }
  return (
    <div className="rv-voices">
      <ReviewStrip label="Avis des clients" head={average}>
        {voices.slice(0, MAX_IN_STRIP).map((voice) => (
          <li key={voice.key}>
            <ReviewCard voice={voice} look={voiceLooks[voice.subject]} />
          </li>
        ))}
      </ReviewStrip>
    </div>
  );
}
