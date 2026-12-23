import { bindPunctuation } from "@/lib/text";
import { Stars } from "./stars";
import type { Voice, VoiceLook } from "./review-voices";

/** Plus les mots sont courts, plus ils s'écrivent grand. */
function sizeOf(quote: string): "l" | "m" | "s" {
  if (quote.length <= 90) return "l";
  return quote.length <= 230 ? "m" : "s";
}

/**
 * La carte d'un client : sa note, ses mots, puis son nom et sa profession, aux couleurs de ce dont il parle.
 * « feature » : seule sur sa ligne, elle prend toute la largeur et ses mots s'écrivent en grand.
 */
export function ReviewCard({ voice, look, feature }: { voice: Voice; look: VoiceLook; feature?: boolean }) {
  return (
    <figure className="rv-card" data-tone={look.tone} data-size={sizeOf(voice.quote)} data-feature={feature || undefined} style={look.style}>
      <div className="rv-card-top">
        {voice.rating && <Stars rating={voice.rating} />}
        <span className="rv-card-about">{look.label}</span>
      </div>
      <blockquote className="rv-card-quote">
        {voice.quote.split(/\n\s*\n/).map((paragraph, index) => (
          <p key={index}>{bindPunctuation(paragraph.trim())}</p>
        ))}
      </blockquote>
      <figcaption className="rv-card-who">
        <span className="rv-card-name">{voice.name}</span>
        <span className="rv-card-detail">{voice.detail}</span>
        {voice.date && <span className="rv-card-date">{voice.date}</span>}
      </figcaption>
    </figure>
  );
}
