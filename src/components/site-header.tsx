"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FocusEvent, type MouseEvent, type PointerEvent } from "react";
import { Logo } from "@/components/brand/logo";
import { ArrowRightIcon, ArrowUpRightIcon, AutoIcon, ChevronDownIcon } from "@/components/ui/icons";
import { UniverseIcon } from "@/components/ui/universe-icon";
import { contactHref, mainNav } from "@/config/site";
import { services } from "@/content/services";
import { universeVars } from "@/content/universes";
import { useMediaQuery } from "@/lib/use-media-query";

/** Largeur à partir de laquelle la barre tient sur une ligne (doit suivre header.css). */
const WIDE_NAV = "(min-width: 62rem)";
const PANEL_ID = "menu-services";

/**
 * Safari 16 (iPhone 8 et X) ne connaît pas les popovers : le menu et le panneau s'y ouvrent par l'attribut
 * data-open (voir header.css). Partout ailleurs, le navigateur gère l'ouverture et la fermeture.
 * Le sélecteur est vérifié aussi : là où il manque, matches(":popover-open") échoue et emporte toute la page.
 */
const supportsPopover = () => "popover" in HTMLElement.prototype && CSS.supports("selector(:popover-open)");

/** Ferme un popover ouvert ; sans effet s'il est déjà fermé. */
function hide(panel: HTMLElement | null) {
  if (panel?.matches(":popover-open")) panel.hidePopover();
}

/** « page » sur la page même, « true » sur ses sous-pages (une réalisation dans Réalisations). */
function currentOf(pathname: string, href: string): "page" | "true" | undefined {
  if (pathname === href) return "page";
  return pathname.startsWith(`${href}/`) ? "true" : undefined;
}

/**
 * Entrée « Services » : un bouton suivi du panneau des six métiers.
 * Grand écran : le panneau est un popover (Échap et clic à côté le ferment, gérés par le navigateur),
 * qui s'ouvre aussi au survol de la souris ; un clic pendant le survol le garde ouvert.
 * Petit écran : la liste se déplie dans le menu, sous le bouton.
 */
function ServicesItem({ label, wide, onNavigate }: { label: string; wide: boolean; onNavigate: () => void }) {
  const itemRef = useRef<HTMLLIElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef(false);
  const closeTimer = useRef(0);
  const [expanded, setExpanded] = useState(false);
  const pathname = usePathname();

  // Le popover annonce lui-même son ouverture et sa fermeture.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const onToggle = (event: Event) => {
      const open = (event as ToggleEvent).newState === "open";
      setExpanded(open);
      if (!open) previewRef.current = false;
    };
    panel.addEventListener("toggle", onToggle);
    return () => panel.removeEventListener("toggle", onToggle);
  }, []);

  // Changement de disposition : le panneau repart fermé (état ajusté pendant le rendu, pas dans un effet).
  const [layoutWide, setLayoutWide] = useState(wide);
  if (layoutWide !== wide) {
    setLayoutWide(wide);
    setExpanded(false);
  }

  useEffect(() => {
    previewRef.current = false;
  }, [wide]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const closePanel = () => {
    if (supportsPopover()) hide(panelRef.current);
    else setExpanded(false);
  };

  const canHover = (event: PointerEvent) =>
    wide && supportsPopover() && event.pointerType !== "touch" && window.matchMedia("(hover: hover)").matches;

  const onPointerEnter = (event: PointerEvent) => {
    if (!canHover(event)) return;
    window.clearTimeout(closeTimer.current);
    const panel = panelRef.current;
    if (panel && !panel.matches(":popover-open")) {
      previewRef.current = true;
      panel.showPopover();
    }
  };

  const onPointerLeave = (event: PointerEvent) => {
    if (!canHover(event) || !previewRef.current) return;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      if (previewRef.current) closePanel();
    }, 180);
  };

  const onTriggerClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (!wide || !supportsPopover()) {
      setExpanded((open) => !open);
      return;
    }
    // Ouvert par le survol : le clic le garde ouvert au lieu de le refermer.
    if (previewRef.current) {
      previewRef.current = false;
      event.preventDefault();
    }
  };

  // Le focus quitte l'entrée (Tab, Maj+Tab) : le panneau se ferme.
  const onBlur = (event: FocusEvent) => {
    if (!wide) return;
    const next = event.relatedTarget;
    if (next instanceof Node && !itemRef.current?.contains(next)) closePanel();
  };

  const navigate = () => {
    if (wide) closePanel();
    onNavigate();
  };

  return (
    <li ref={itemRef} className="nav-item" onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave} onBlur={onBlur}>
      <button
        type="button"
        className="nav-link nav-trigger"
        // Sur la page d'un métier, l'entrée Services reste marquée (le lien du métier porte aria-current).
        data-current={pathname.startsWith("/services/") || undefined}
        aria-expanded={expanded}
        aria-controls={PANEL_ID}
        popoverTarget={wide ? PANEL_ID : undefined}
        onClick={onTriggerClick}
      >
        {label}
        <ChevronDownIcon />
      </button>

      <div
        id={PANEL_ID}
        ref={panelRef}
        className="mega"
        popover={wide ? "auto" : undefined}
        // Petit écran : la liste est masquée tant qu'elle n'est pas dépliée ; grand écran : le popover s'en charge.
        data-folded={(!wide && !expanded) || undefined}
        data-open={(expanded && !supportsPopover()) || undefined}
      >
        <div className="mega-in">
          <ul className="mega-list" role="list">
            {services.map((service) => (
              <li key={service.slug} style={universeVars(service.universe)}>
                <Link
                  className="mega-link"
                  href={`/services/${service.slug}`}
                  aria-current={pathname === `/services/${service.slug}` ? "page" : undefined}
                  onClick={navigate}
                >
                  <span className="mega-ico" aria-hidden="true">
                    <UniverseIcon universe={service.universe} />
                  </span>
                  <span className="mega-text">
                    <span className="mega-name">{service.title}</span>
                    <span className="mega-line">{service.menu}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <Link className="mega-feature" href="/services/automatisation" onClick={navigate}>
            <span className="mega-new">Nouveau</span>
            <span className="mega-flow" aria-hidden="true">
              <i />
              <i />
              <i />
              <AutoIcon />
            </span>
            <span className="mega-feature-title">
              <span>Vos tâches répétitives</span> <span>se font toutes seules.</span>
            </span>
            <span className="mega-feature-cta">
              Automatisation et CRM
              <ArrowUpRightIcon />
            </span>
          </Link>
        </div>

        <div className="mega-foot">
          <Link className="btn-link" href="/#services" onClick={navigate}>
            Tous nos services
            <ArrowRightIcon />
          </Link>
          <Link className="btn-link" href="/realisations" onClick={navigate}>
            Voir nos réalisations
            <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </li>
  );
}

/**
 * En-tête flottant : une barre arrondie posée au-dessus de la page, navigation au centre.
 * Sur écran étroit, la liste devient un popover ouvert par le bouton Menu : le navigateur l'ouvre et la
 * ferme (clic extérieur, Échap) sans attendre le JavaScript, utile quand la connexion est lente.
 * Un filet aux six couleurs, tout en haut de l'écran, suit la lecture de la page.
 */
export function SiteHeader() {
  const wide = useMediaQuery(WIDE_NAV);
  const pathname = usePathname();
  const listRef = useRef<HTMLUListElement>(null);
  /** Menu ouvert, dans les navigateurs sans popover seulement. */
  const [open, setOpen] = useState(false);

  // L'écran s'élargit (tablette tournée) : le menu ouvert redevient une rangée de liens dans la barre.
  useEffect(() => {
    if (wide && supportsPopover()) hide(listRef.current);
  }, [wide]);

  const closeMenu = () => {
    if (supportsPopover()) hide(listRef.current);
    else setOpen(false);
  };

  return (
    <header className="hdr">
      <div className="read-progress" aria-hidden="true" />
      <div className="wrap hdr-bar">
        <Link href="/" className="hdr-logo" aria-label="TrillionX, accueil">
          <Logo id="hdr-x" eager />
        </Link>

        <nav className="hdr-nav" aria-label="Navigation principale">
          <button
            type="button"
            className="nav-toggle"
            popoverTarget="site-menu"
            aria-controls="site-menu"
            // Avec les popovers, le navigateur annonce lui-même l'état du menu.
            aria-expanded={open || undefined}
            onClick={() => {
              if (!supportsPopover()) setOpen((value) => !value);
            }}
          >
            <span className="nav-toggle-icon" aria-hidden="true" />
            Menu
          </button>
          <ul id="site-menu" ref={listRef} className="nav-list" popover="auto" data-open={open || undefined}>
            {mainNav.map((item) =>
              item.menu === "services" ? (
                <ServicesItem key={item.href} label={item.label} wide={wide} onNavigate={closeMenu} />
              ) : (
                <li key={item.href} className="nav-item">
                  <Link
                    className="nav-link"
                    href={item.href}
                    aria-current={currentOf(pathname, item.href)}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
            <li className="nav-cta">
              <Link className="btn btn-dark" href={contactHref} onClick={closeMenu}>
                Démarrer un projet
                <span className="btn-arrow" aria-hidden="true">
                  <ArrowUpRightIcon />
                </span>
              </Link>
            </li>
          </ul>
        </nav>

        <Link className="btn btn-dark hdr-cta" href={contactHref}>
          Démarrer un projet
          <span className="btn-arrow" aria-hidden="true">
            <ArrowUpRightIcon />
          </span>
        </Link>
      </div>
    </header>
  );
}
