type NovaRoomProps = {
  className?: string;
  /** Position et taille, quand le dessin est posé dans un autre SVG. */
  x?: number;
  y?: number;
  width?: number;
  height?: number;
};

/**
 * La photo du site d'exemple « Atelier Nova » (rénovation intérieure), dessinée : un salon rénové,
 * aux couleurs de la palette, avec le jour qui se lève à la fenêtre. Elle sert au film d'accueil, au projet d'exemple de la méthode et au
 * pied de page. Les classes nommées permettent au film de faire entrer les éléments un à un.
 */
export function NovaRoom({ className, ...frame }: NovaRoomProps) {
  return (
    <svg
      {...frame}
      className={className}
      viewBox="0 0 320 240"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="320" height="240" fill="#e6ecf6" />
      <rect y="188" width="320" height="52" fill="#cbd8ea" />
      <rect y="185" width="320" height="4" fill="#ffffff" />

      <g className="room-window">
        {/* La fenêtre cintrée, puis la lumière qu'elle pose au sol. */}
        <path d="M58 188V84a46 46 0 0 1 92 0v104Z" fill="#ffffff" />
        <path d="M65 188V84a39 39 0 0 1 78 0v104Z" fill="#e1cbd7" />
        <path d="M65 188V150c26-16 50-14 78-26v64Z" fill="#86a8cf" />
        <path d="M104 45v143M65 98h78M65 143h78" fill="none" stroke="#ffffff" strokeWidth="4.5" />
        <path d="M58 189h92l54 51H98Z" fill="#ffffff" fillOpacity="0.5" />
      </g>

      <g className="room-lamp">
        <path d="M296 196V70a24 24 0 0 0-24-24h-20" fill="none" stroke="#0e2030" strokeWidth="3" strokeLinecap="round" />
        <path d="M228 66a24 24 0 0 1 48 0Z" fill="#0e2030" />
        <rect x="284" y="194" width="24" height="4" rx="2" fill="#0e2030" />
      </g>

      <g className="room-sofa">
        <ellipse cx="210" cy="206" rx="96" ry="9" fill="#adc1db" />
        <path d="M156 196v10M266 196v10" stroke="#0e2030" strokeWidth="5" strokeLinecap="round" />
        <rect x="146" y="126" width="130" height="58" rx="15" fill="#315ea1" />
        <rect x="158" y="160" width="54" height="26" rx="8" fill="#5a86c2" />
        <rect x="211" y="160" width="54" height="26" rx="8" fill="#5a86c2" />
        <rect x="134" y="148" width="27" height="50" rx="12" fill="#264c84" />
        <rect x="261" y="148" width="27" height="50" rx="12" fill="#264c84" />
        <rect x="150" y="183" width="122" height="15" rx="5" fill="#264c84" />
        <rect x="166" y="138" width="31" height="28" rx="7" fill="#e1cbd7" transform="rotate(-9 181 152)" />
      </g>

      <g className="room-plant">
        <path
          d="M34 164c-2-24-14-36-24-42 1 20 8 34 24 42ZM35 162c0-30 6-46 16-58 5 22 0 42-16 58ZM36 165c6-16 16-24 28-27-2 15-12 24-28 27Z"
          fill="#264c84"
        />
        <path d="M20 164h32l-5 36H25Z" fill="#ffffff" />
      </g>
    </svg>
  );
}
