import { REVIEW_RATINGS, starCount, type ReviewRating } from "@/content/reviews";

/** Une étoile à cinq branches, pointes et creux à peine arrondis, dans un carré de 24. */
const STAR =
  "M11.4 2.7Q12 1.4 12.6 2.7L14.9 7.8Q15.2 8.4 15.9 8.5L21.4 9.1Q22.8 9.2 21.7 10.2L17.6 13.9Q17.1 14.4 17.2 15.1L18.4 20.5Q18.7 22 17.4 21.2L12.6 18.5Q12 18.1 11.4 18.5L6.6 21.2Q5.3 22 5.6 20.5L6.8 15.1Q6.9 14.4 6.4 13.9L2.3 10.2Q1.2 9.2 2.6 9.1L8.1 8.5Q8.8 8.4 9.1 7.8Z";

/**
 * Une étoile qui s'allume : le contour, toujours là, et le plein, que la feuille de style révèle quand la note
 * l'atteint (reviews.css). Partout sur le site, une étoile est la note d'un client, jamais un décor.
 */
export function Star() {
  return (
    <svg className="rv-star-shape" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path className="rv-star-line" d={STAR} />
      <path className="rv-star-fill" d={STAR} />
    </svg>
  );
}

/** La note d'un avis : cinq étoiles, dont « rating » pleines. */
export function Stars({ rating }: { rating: ReviewRating }) {
  return (
    <span className="rv-stars" role="img" aria-label={`${starCount(rating)} sur 5`}>
      {REVIEW_RATINGS.map((value) => (
        <svg key={value} viewBox="0 0 24 24" data-lit={value <= rating || undefined} aria-hidden="true" focusable="false">
          <path d={STAR} />
        </svg>
      ))}
    </span>
  );
}
