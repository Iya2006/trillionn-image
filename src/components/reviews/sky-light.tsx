/**
 * La lumière du ciel, derrière une note : le bleu du petit jour, l'aube à l'horizon, et la lueur qui monte.
 * Sa force suit la note, de la nuit (aucune étoile) au plein jour (cinq étoiles) : voir reviews.css.
 */
export function SkyLight() {
  return (
    <div className="rv-light" aria-hidden="true">
      <span className="rv-dusk" />
      <span className="rv-dawn" />
      <span className="rv-sun" />
    </div>
  );
}
