import { gsap } from "@/lib/gsap";
import { MORPH_SQUARE, MORPH_X } from "./shapes";

/**
 * Chorégraphie du film TrillionX : une ouverture, une scène par métier, une fin.
 * Chaque scène s'ouvre en cercle depuis l'endroit où la précédente vient d'agir
 * (la demande reçue, la tâche cochée, la notification…), comme un raccord de montage.
 * Seuls la position, l'échelle, la rotation, l'opacité, le détourage et le tracé des SVG sont animés.
 */

/** Durée de chaque scène, en secondes, passage vers la suivante compris. */
const DURATIONS = { intro: 3.4, web: 6.4, app: 6.4, mobile: 6.2, gestion: 6.4, motion: 6.8, outro: 6 } as const;

type SceneName = keyof typeof DURATIONS;

/** Durée du passage d'une scène à la suivante : le cercle qui s'ouvre. */
const REVEAL = 0.8;

/** Les éléments d'une scène démarrent quand son cercle est déjà assez ouvert. */
const IN = 0.3;

/** Point d'où s'ouvre chaque scène, en pourcentage de la toile (mesuré sur les scènes de film.css). */
const ORIGINS: Record<Exclude<SceneName, "intro">, string> = {
  web: "50% 45%", // le cœur du X de l'ouverture
  app: "77.5% 82.8%", // la demande de devis reçue
  mobile: "65.6% 78.4%", // la tâche cochée
  gestion: "71.6% 13.9%", // la notification « Commande prête »
  motion: "37.3% 33.2%", // le stock réapprovisionné
  outro: "57.8% 41.1%", // le cœur du X
};

/** Couleurs animées en JavaScript : mêmes valeurs que tokens.css (--app-clair, --motion, --gestion). */
const COLOR = { app: "#b5b3ef", alerte: "#a0547d", gestion: "#017ca7", white: "#ffffff" };

/** Durée d'un tour complet du film, en secondes (les passages se chevauchent). */
export const FILM_LENGTH = Object.values(DURATIONS).reduce((sum, duration) => sum + duration, 0) - REVEAL * (Object.keys(DURATIONS).length - 1);

/** Le premier lancement part d'ici : l'ouverture est à l'écran, les rubans vont se tracer. */
export const FIRST_PLAY_FROM = 0.5;

/** Image d'arrêt quand le film ne joue pas : l'ouverture complète, rubans tracés et X éclairé. */
export const POSTER_TIME = 2.5;

export function buildFilmTimeline(root: HTMLElement) {
  const find = (name: SceneName) => {
    const element = root.querySelector<HTMLElement>(`[data-scene="${name}"]`);
    if (!element) throw new Error(`Scène introuvable : ${name}`);
    return element;
  };
  const all = (element: Element, selector: string) => gsap.utils.toArray<Element>(selector, element);

  /**
   * Une scène de métier : elle s'ouvre en cercle, son titre monte ligne par ligne,
   * puis elle cesse d'être dessinée une fois recouverte par la suivante.
   * Renvoie la scène et la ligne de temps de son contenu, qui démarre à IN.
   */
  const stage = (name: Exclude<SceneName, "intro">) => {
    const element = find(name);
    const origin = ORIGINS[name];
    const outer = gsap.timeline();
    outer.fromTo(element, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 0);
    outer.fromTo(
      element,
      { clipPath: `circle(0% at ${origin})` },
      { clipPath: `circle(150% at ${origin})`, duration: REVEAL, ease: "expo.inOut" },
      0,
    );
    if (name !== "outro") outer.set(element, { autoAlpha: 0 }, DURATIONS[name]);

    const content = gsap.timeline({ defaults: { ease: "expo.out", duration: 0.9 } });
    const label = element.querySelector(".scn-copy .scn-label");
    if (label) content.from(label, { y: 16, opacity: 0, duration: 0.6 }, 0);
    const lines = all(element, ".scn-copy .scn-line > span");
    // 130 % : au-delà de la hauteur d'une ligne, pour que les accents soient cachés eux aussi.
    if (lines.length) content.from(lines, { yPercent: 130, stagger: 0.09 }, 0.05);
    const chips = all(element, ".scn-chips li");
    if (chips.length) content.from(chips, { y: 14, opacity: 0, duration: 0.5, stagger: 0.06 }, 0.6);
    outer.add(content, IN);
    return { element, outer, content };
  };

  /* ---- 0. Ouverture : les six rubans se croisent au X, qui s’éclaire ---- */
  const intro = () => {
    const element = find("intro");
    const t = gsap.timeline({ defaults: { ease: "expo.out" } });
    // Au premier lancement l'ouverture est déjà affichée : ce fondu ne sert qu'aux tours suivants.
    t.fromTo(element, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.45, immediateRender: false }, 0);
    t.from(all(element, ".intro-ribbon"), { drawSVG: "0% 0%", duration: 1.1, ease: "power3.inOut", stagger: 0.08 }, 0.5);
    // svgOrigin des deux côtés : sans lui, la lumière grandirait depuis le coin du dessin.
    t.fromTo(
      element.querySelector(".intro-light"),
      { scale: 0.4, opacity: 0, svgOrigin: "320 320" },
      { scale: 1, opacity: 1, svgOrigin: "320 320", duration: 1.3, ease: "power2.out" },
      1.1,
    );
    t.fromTo(element.querySelector(".intro-x"), { opacity: 0.35 }, { opacity: 1, duration: 0.9, ease: "power2.out" }, 1.1);
    t.from(all(element, ".intro-tag > span"), { yPercent: 110, opacity: 0, duration: 0.8, stagger: 0.12 }, 1.55);
    t.set(element, { autoAlpha: 0 }, DURATIONS.intro);
    return t;
  };

  /* ---- 1. Sites web : la page se construit, un visiteur demande un devis ---- */
  const web = () => {
    const { element, outer, content: c } = stage("web");
    c.from(element.querySelector(".web-browser"), { y: 70, rotationY: -32, opacity: 0, duration: 1.2 }, 0);
    c.from(all(element, ".br-nav > *"), { y: -8, opacity: 0, duration: 0.5, stagger: 0.05 }, 0.45);
    c.from(all(element, ".br-chip, .br-title"), { y: 12, opacity: 0, duration: 0.7, stagger: 0.08 }, 0.55);
    c.from(all(element, ".br-text i"), { scaleX: 0, transformOrigin: "0 50%", duration: 0.7, stagger: 0.06 }, 0.7);
    c.from(all(element, ".br-btns > *"), { scale: 0.8, opacity: 0, duration: 0.6, stagger: 0.06, ease: "back.out(2)" }, 0.8);
    c.from(element.querySelector(".br-visual"), { scale: 0.88, opacity: 0, duration: 1 }, 0.65);
    // Le salon se meuble : la fenêtre, le canapé, puis la lampe et la plante.
    c.from(element.querySelector(".room-window"), { y: 26, opacity: 0, duration: 0.9 }, 0.85);
    c.from(element.querySelector(".room-sofa"), { x: 46, opacity: 0, duration: 0.9 }, 1);
    c.from(element.querySelector(".room-lamp"), { y: -30, opacity: 0, duration: 0.8 }, 1.15);
    c.from(element.querySelector(".room-plant"), { y: 22, opacity: 0, duration: 0.7 }, 1.25);
    c.from(element.querySelector(".br-badge"), { y: 12, opacity: 0, duration: 0.6 }, 1.35);
    c.from(all(element, ".br-card"), { y: 18, opacity: 0, duration: 0.7, stagger: 0.08 }, 1.05);
    // Le curseur rejoint le bouton et clique : la demande arrive.
    const cursor = element.querySelector(".web-cursor");
    c.from(cursor, { x: "22em", y: "16em", opacity: 0, duration: 1.1, ease: "power2.inOut" }, 1.85);
    c.to(cursor, { scale: 0.82, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }, 3);
    c.to(element.querySelector(".br-btn"), { scale: 0.93, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }, 3);
    c.from(element.querySelector(".web-toast"), { y: 30, scale: 0.9, opacity: 0, duration: 0.8, ease: "back.out(1.8)" }, 3.3);
    return outer;
  };

  /* ---- 2. Applications web : le tableau de bord se remplit ---- */
  const app = () => {
    const { element, outer, content: c } = stage("app");
    c.from(element.querySelector(".app-win"), { y: 90, rotationX: 26, opacity: 0, duration: 1.3 }, 0);
    c.from(all(element, ".app-logo, .app-item"), { x: -10, opacity: 0, duration: 0.5, stagger: 0.05 }, 0.5);
    c.from(all(element, ".app-top > *"), { y: -8, opacity: 0, duration: 0.5, stagger: 0.06 }, 0.55);
    c.from(all(element, ".app-kpi"), { y: 16, opacity: 0, duration: 0.7, stagger: 0.08 }, 0.65);
    all(element, ".kpi-value").forEach((value, index) => {
      c.from(value, { textContent: 0, snap: { textContent: 1 }, duration: 1.4, ease: "power2.out" }, 0.75 + index * 0.08);
    });
    c.from(all(element, ".kpi-spark polyline"), { drawSVG: "0%", duration: 1, stagger: 0.08, ease: "power2.inOut" }, 0.85);
    c.from(element.querySelector(".app-chart"), { y: 16, opacity: 0, duration: 0.7 }, 0.8);
    c.from(element.querySelector(".chart-line"), { drawSVG: "0%", duration: 1.6, ease: "power2.inOut" }, 1);
    c.from(element.querySelector(".chart-area"), { opacity: 0, duration: 1 }, 1.55);
    c.from(element.querySelector(".chart-dot"), { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(3)" }, 2.5);
    c.from(all(element, ".app-tasks li"), { x: 16, opacity: 0, duration: 0.6, stagger: 0.09 }, 1.1);
    const checking = element.querySelector(".is-checking");
    if (checking) {
      c.from(checking.querySelector(".task-fill"), { scale: 0, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(2)" }, 3.05);
      c.from(checking.querySelector("path"), { drawSVG: "0%", duration: 0.35, ease: "power2.out" }, 3.2);
    }
    return outer;
  };

  /* ---- 3. Applications mobiles : l'application s'ouvre, une notification arrive ---- */
  const mobile = () => {
    const { element, outer, content: c } = stage("mobile");
    c.from(element.querySelector(".mob-phone:not(.mob-phone--back)"), { y: 140, opacity: 0, duration: 1.3 }, 0);
    c.from(element.querySelector(".mob-phone--back"), { y: 190, opacity: 0, duration: 1.4 }, 0.12);
    // Le second écran : l'itinéraire se trace, les étapes s'enchaînent.
    c.from(element.querySelector(".trk-route"), { drawSVG: "0%", duration: 1.3, ease: "power2.inOut" }, 0.9);
    c.from(element.querySelector(".trk-end"), { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)" }, 2);
    c.from(all(element, ".trk-steps li"), { x: -14, opacity: 0, duration: 0.6, stagger: 0.35 }, 1.2);
    c.from(element.querySelector(".trk-btn"), { y: 14, opacity: 0, duration: 0.6 }, 1.5);
    c.from(all(element, ".mob-status, .mob-hello, .mob-q"), { y: 10, opacity: 0, duration: 0.6, stagger: 0.06 }, 0.6);
    c.from(all(element, ".mob-tile"), { scale: 0.6, opacity: 0, duration: 0.6, stagger: 0.07, ease: "back.out(2)" }, 0.8);
    c.from(all(element, ".mob-sec, .mob-list li"), { x: 20, opacity: 0, duration: 0.6, stagger: 0.08 }, 1.05);
    c.from(element.querySelector(".mob-tabbar"), { y: 20, opacity: 0, duration: 0.6 }, 1.15);
    c.fromTo(
      element.querySelector(".mob-tap"),
      { scale: 0, opacity: 0.55 },
      { scale: 2.6, opacity: 0, duration: 0.75, ease: "power2.out" },
      2.15,
    );
    c.from(element.querySelector(".mob-notif"), { yPercent: -170, duration: 0.9, ease: "back.out(1.5)" }, 2.6);
    return outer;
  };

  /* ---- 4. Logiciels de gestion : le stock bas est commandé, puis réapprovisionné ---- */
  const gestion = () => {
    const { element, outer, content: c } = stage("gestion");
    c.from(element.querySelector(".st-win"), { x: -70, opacity: 0, duration: 1.2 }, 0);
    c.from(all(element, ".st-head > *, .st-row"), { y: 12, opacity: 0, duration: 0.6, stagger: 0.06 }, 0.35);
    c.from(all(element, ".st-row:not(.st-alert) .st-qty i"), { scaleX: 0, transformOrigin: "0 50%", duration: 0.9, stagger: 0.06 }, 0.7);
    const alertBar = element.querySelector(".st-alert .st-qty i");
    c.fromTo(
      alertBar,
      { scaleX: 0, backgroundColor: COLOR.alerte },
      { scaleX: 0.12, backgroundColor: COLOR.alerte, transformOrigin: "0 50%", duration: 0.9 },
      0.75,
    );
    c.fromTo(element.querySelector(".st-flag"), { opacity: 1 }, { opacity: 0, duration: 0.6 }, 2.45);
    c.fromTo(element.querySelector(".st-pill--low"), { y: 0, opacity: 1 }, { y: -8, opacity: 0, duration: 0.4, ease: "power2.in" }, 2.35);
    c.fromTo(element.querySelector(".st-pill--ordered"), { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 2.5);
    c.to(alertBar, { scaleX: 1, backgroundColor: COLOR.gestion, duration: 1.1, ease: "power3.inOut" }, 2.55);
    c.from(element.querySelector(".st-sales"), { y: 24, opacity: 0, duration: 0.8 }, 0.9);
    c.from(all(element, ".st-bars i"), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.8, stagger: 0.06 }, 1.1);
    c.from(element.querySelector(".st-ticket"), { y: -60, opacity: 0, duration: 1.3, ease: "power2.out" }, 1.45);
    return outer;
  };

  /* ---- 5. Motion design : une forme devient le X, sous la ligne de temps qui défile ---- */
  const motion = () => {
    const { element, outer, content: c } = stage("motion");
    c.from(element.querySelector(".ed-win"), { scale: 0.94, opacity: 0, duration: 1.1 }, 0);
    c.from(all(element, ".ed-track"), { x: -12, opacity: 0, duration: 0.5, stagger: 0.07 }, 0.35);
    c.from(all(element, ".ed-lane i"), { scale: 0, duration: 0.4, stagger: 0.025, ease: "back.out(3)" }, 0.6);
    c.fromTo(element.querySelector(".ed-playhead"), { "--p": 0 }, { "--p": 1, duration: 5.4, ease: "none" }, 0.6);
    const shape = element.querySelector(".ed-shape");
    c.from(shape, { scale: 0, transformOrigin: "50% 50%", duration: 0.8, ease: "back.out(2)" }, 0.7);
    c.from(element.querySelector(".ed-box"), { scale: 0.6, opacity: 0, duration: 0.6 }, 0.85);
    c.to(shape, { morphSVG: MORPH_SQUARE, rotation: 90, fill: COLOR.app, transformOrigin: "50% 50%", duration: 0.9, ease: "expo.inOut" }, 1.6);
    c.to(shape, { morphSVG: MORPH_X, rotation: 180, fill: COLOR.white, duration: 0.95, ease: "expo.inOut" }, 2.7);
    c.from(element.querySelector(".ed-bezier"), { drawSVG: "0%", duration: 1, ease: "power2.inOut" }, 0.6);
    c.from(all(element, ".ed-knob, .ed-handle"), { opacity: 0, duration: 0.4, stagger: 0.05 }, 1.3);
    const bezier = element.querySelector<SVGPathElement>(".ed-bezier");
    if (bezier) {
      c.to(
        element.querySelector(".ed-runner"),
        { motionPath: { path: bezier, align: bezier, alignOrigin: [0.5, 0.5] }, duration: 1.6, ease: "none", repeat: 1, repeatDelay: 0.3 },
        1.6,
      );
    }
    return outer;
  };

  /* ---- Fin : « Sur mesure. », puis l'invitation ---- */
  const outro = () => {
    const { element, outer, content: c } = stage("outro");
    c.from(all(element, ".out-char"), { yPercent: 60, opacity: 0, duration: 0.8, stagger: 0.035 }, 0);
    c.from(element.querySelector(".out-line"), { scaleX: 0, transformOrigin: "0 50%", duration: 0.9, ease: "power3.inOut" }, 0.55);
    c.to(all(element, ".out-word, .out-line"), { y: -30, opacity: 0, duration: 0.5, ease: "power2.in" }, 1.9);
    c.from(all(element, ".out-end .scn-line > span"), { yPercent: 130, stagger: 0.09 }, 2.2);
    c.from(element.querySelector(".out-btn"), { scale: 0.8, opacity: 0, duration: 0.7, ease: "back.out(2)" }, 2.65);
    // Fondu au noir avant que le film ne reprenne à l'ouverture.
    outer.to(element, { autoAlpha: 0, duration: 0.6, ease: "power2.in" }, DURATIONS.outro - 0.6);
    return outer;
  };

  const master = gsap.timeline({ paused: true, repeat: -1 });
  const order: Array<[SceneName, () => gsap.core.Timeline]> = [
    ["intro", intro],
    ["web", web],
    ["app", app],
    ["mobile", mobile],
    ["gestion", gestion],
    ["motion", motion],
    ["outro", outro],
  ];
  let at = 0;
  for (const [name, build] of order) {
    master.addLabel(name, at);
    master.add(build(), at);
    at += DURATIONS[name] - REVEAL;
  }
  return master;
}
