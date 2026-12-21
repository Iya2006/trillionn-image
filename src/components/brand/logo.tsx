import Image from "next/image";
import { XMark } from "./x-mark";

/**
 * Logo complet : le X et le mot TRILLIONX. Décoratif : le lien parent porte le nom accessible.
 * `eager` : à utiliser dans l'en-tête, visible dès l'arrivée sur la page.
 */
export function Logo({
  id,
  tone = "ink",
  eager = false,
}: {
  id: string;
  tone?: "ink" | "light";
  eager?: boolean;
}) {
  return (
    <span className="logo">
      <XMark id={id} tone={tone} className="logo-mark" />
      <Image
        src={tone === "light" ? "/brand/wordmark-white.png" : "/brand/wordmark-navy.png"}
        alt=""
        width={724}
        height={114}
        sizes="128px"
        loading={eager ? "eager" : "lazy"}
        className="logo-word"
      />
    </span>
  );
}
