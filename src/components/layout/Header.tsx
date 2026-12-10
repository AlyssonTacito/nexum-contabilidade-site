"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { mainNav, site, toolsNav } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";

/**
 * Todas as páginas começam com um topo escuro (Hero ou PageHero),
 * então o header nasce transparente, integrado a ele, e fica sólido
 * (fundo branco) após o primeiro scroll.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fecha o menu ao navegar (estado derivado da rota, sem efeito)
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  // Trava o scroll e gerencia o foco/teclado quando o menu mobile está aberto
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const first = menuRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && menuRef.current) {
        const items = menuRef.current.querySelectorAll<HTMLElement>("a, button");
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Libera a rolagem antes da navegação para o Next conseguir voltar ao topo
  const closeForNavigation = () => {
    document.body.style.overflow = "";
    setOpen(false);
  };

  const solid = scrolled && !open;
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <header className={`header ${solid ? "header--solid" : "header--transparent"} ${open ? "header--open" : ""}`}>
      <div className="container header__inner">
        <Link href="/" className="header__logo" aria-label={`${site.name} — página inicial`}>
          <Logo tone={solid ? "dark" : "light"} size={36} />
        </Link>

        <nav className="header__nav" aria-label="Navegação principal">
          <ul>
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="header__link"
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          className="btn btn--primary btn--sm header__cta"
          href={whatsappLink(site.whatsappMessages.specialist)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Fale com um especialista
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        className="mobile-menu"
        hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <nav className="container" aria-label="Navegação principal (mobile)">
          <ul className="mobile-menu__list">
            {mainNav.map((item, i) => (
              <li key={item.href} style={{ "--i": i } as React.CSSProperties}>
                <Link
                  href={item.href}
                  className="mobile-menu__link"
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={closeForNavigation}
                >
                  {item.label}
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mobile-menu__label">Ferramentas</p>
          <ul className="mobile-menu__tools">
            {toolsNav.map((t) => (
              <li key={t.href}>
                <Link href={t.href} onClick={closeForNavigation}>
                  {t.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            className="btn btn--primary btn--block"
            href={whatsappLink(site.whatsappMessages.specialist)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Fale com um especialista
          </a>
        </nav>
      </div>
    </header>
  );
}
