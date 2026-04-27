/**
 * Layout Component — Solutions Traitement-Thermique Inc.
 * Design: Industrial Brutalism Refined
 * Colors: surface-based neutrals + thermal orange accent, all driven by CSS variables
 * Fonts: Barlow Condensed (headings), IBM Plex Sans (body)
 */
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Phone, Mail, Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Accueil", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Traitement thermique des aciers", href: "/services/traitement-thermique" },
      { label: "Procédés thermiques spécialisés", href: "/services/procedes-specialises" },
      { label: "Test de dureté sur chantier", href: "/services/test-durete" },
      { label: "Instrumentation & contrôle qualité", href: "/services/instrumentation" },
      { label: "Levage lourd et gréage", href: "/services/levage-lourd" },
    ],
  },
  {
    label: "Équipements",
    href: "/equipements",
    children: [
      { label: "Location d'équipement", href: "/equipements/location" },
      { label: "Vente d'équipements", href: "/equipements/vente" },
    ],
  },
  { label: "À propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "var(--color-surface-base)", color: "var(--color-text-strong)" }}>
      {/* Top bar */}
      <div style={{ backgroundColor: "var(--color-brand-accent)" }} className="py-2 px-4 hidden md:block">
        <div className="container flex justify-between items-center">
          <span className="font-body text-xs font-semibold text-site-strong tracking-widest uppercase">
            SERVICE MOBILE · QUÉBEC &amp; ONTARIO · DISPONIBLE 24/7
          </span>
          <div className="flex items-center gap-6">
            <a href="tel:5147559817" className="flex items-center gap-1.5 text-site-strong text-xs font-semibold hover:opacity-80 transition-opacity">
              <Phone size={12} />
              514-755-9817
            </a>
            <a href="mailto:info@solutionstraitement-thermique.ca" className="flex items-center gap-1.5 text-site-strong text-xs font-semibold hover:opacity-80 transition-opacity">
              <Mail size={12} />
              info@solutionstraitement-thermique.ca
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav
        className="sticky top-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? "var(--color-surface-base)" : "var(--color-surface-base)",
          borderBottom: scrolled ? "1px solid var(--color-border-strong)" : "1px solid transparent",
          boxShadow: scrolled ? "0 4px 24px var(--color-shadow-strong)" : "none",
        }}
      >
        <div className="container flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 no-underline">
            <img
              src="/images/logo-blanc.png"
              alt="Solutions Traitement-Thermique"
              className="block w-auto object-contain"
              style={{ height: "48px" }}
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(link.href)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    className="flex items-center gap-1 px-3 py-2 font-body text-sm font-medium transition-colors"
                    style={{ color: location.startsWith(link.href) && link.href !== "/" ? "var(--color-brand-accent-text)" : "var(--color-text-strong)" }}
                  >
                    {link.label}
                    <ChevronDown size={14} className={`transition-transform ${openDropdown === link.href ? "rotate-180" : ""}`} />
                  </button>
                  {openDropdown === link.href && (
                    <div
                      className="absolute top-full left-0 min-w-64 py-2 z-50"
                      style={{ backgroundColor: "var(--color-surface-alt)", border: "1px solid var(--color-border-strong)", borderTop: "2px solid var(--color-brand-accent)" }}
                    >
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2.5 font-body text-sm transition-colors no-underline"
                          style={{ color: "var(--color-text-muted)" }}
                          onMouseEnter={(e) => { (e.target as HTMLElement).style.color = "var(--color-brand-accent-text)"; (e.target as HTMLElement).style.backgroundColor = "var(--color-accent-soft)"; }}
                          onMouseLeave={(e) => { (e.target as HTMLElement).style.color = "var(--color-text-muted)"; (e.target as HTMLElement).style.backgroundColor = "transparent"; }}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 font-body text-sm font-medium transition-colors no-underline"
                  style={{ color: location === link.href ? "var(--color-brand-accent-text)" : "var(--color-text-strong)" }}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <a href="/contact" className="hidden md:inline-flex btn-primary text-xs">
              Obtenir une soumission
            </a>
            <a href="tel:5147559817" className="md:hidden btn-primary text-xs px-3 py-2">
              <Phone size={14} />
            </a>
            <button
              className="lg:hidden p-2"
              style={{ color: "var(--color-text-strong)" }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden" style={{ backgroundColor: "var(--color-surface-alt)", borderTop: "1px solid var(--color-border-strong)" }}>
            <div className="container py-4 flex flex-col gap-1">
              {/* Mobile top bar info */}
              <div className="flex flex-col gap-2 pb-4 mb-2" style={{ borderBottom: "1px solid var(--color-border-strong)" }}>
                <a href="tel:5147559817" className="flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--color-brand-accent-text)" }}>
                  <Phone size={14} /> 514-755-9817
                </a>
                <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "var(--color-text-muted)" }}>
                  SERVICE MOBILE · QUÉBEC &amp; ONTARIO · 24/7
                </span>
              </div>
              {navLinks.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    className="block py-2.5 font-body text-sm font-medium no-underline"
                    style={{ color: location === link.href ? "var(--color-brand-accent-text)" : "var(--color-text-strong)" }}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <div className="pl-4 flex flex-col gap-1">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block py-1.5 font-body text-xs no-underline"
                          style={{ color: "var(--color-text-muted)" }}
                        >
                          — {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <a href="/contact" className="btn-primary mt-4 justify-center text-sm">
                Obtenir une soumission
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Page content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer style={{ backgroundColor: "var(--color-brand-accent)", borderTop: "1px solid var(--color-brand-accent-hover)" }}>
        {/* Emergency banner */}
        <div style={{ borderBottom: "1px solid var(--color-brand-accent-hover)" }} className="py-4">
          <div className="container flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-site-raised animate-pulse" />
              <span className="font-display font-bold text-site-inverse text-lg tracking-wide uppercase">
                Urgence 24/7 — Intervention en 8 heures
              </span>
            </div>
            <a
              href="tel:5147559817"
              className="flex items-center gap-2 font-display font-bold text-site-inverse text-xl tracking-wide hover:opacity-80 transition-opacity"
            >
              <Phone size={20} />
              514-755-9817
            </a>
          </div>
        </div>

        {/* Main footer */}
        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/images/logo-blanc.png"
                  alt="Solutions Traitement-Thermique"
                  className="block w-auto object-contain"
                  style={{ height: "88px" }}
                />
              </div>
              <p className="font-body text-sm leading-relaxed mb-4" style={{ color: "var(--color-text-inverse)" }}>
                Votre partenaire de confiance sur chantier. Service mobile partout au Québec et en Ontario.
              </p>
              <p className="font-body text-xs font-semibold tracking-widest uppercase" style={{ color: "var(--color-text-inverse)" }}>
                Disponible 24/7 · Intervention 8h
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="font-display font-bold text-site-inverse text-base uppercase tracking-wide mb-4">Navigation</h4>
              <ul className="flex flex-col gap-2">
                {[
                  { label: "Accueil", href: "/" },
                  { label: "À propos", href: "/a-propos" },
                  { label: "Services", href: "/services" },
                  { label: "Équipements", href: "/equipements" },
                  { label: "Contact", href: "/contact" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="font-body text-sm no-underline hover:opacity-80 transition-opacity" style={{ color: "var(--color-text-inverse)" }}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-display font-bold text-site-inverse text-base uppercase tracking-wide mb-4">Services</h4>
              <ul className="flex flex-col gap-2">
                {[
                  { label: "PWHT & Traitement thermique", href: "/services/traitement-thermique" },
                  { label: "Frettage à chaud", href: "/services/procedes-specialises" },
                  { label: "Cuisson de réfractaires", href: "/services/procedes-specialises" },
                  { label: "Test de dureté sur chantier", href: "/services/test-durete" },
                  { label: "Levage lourd & gréage", href: "/services/levage-lourd" },
                  { label: "Location d'équipement", href: "/equipements/location" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="font-body text-sm no-underline hover:opacity-80 transition-opacity" style={{ color: "var(--color-text-inverse)" }}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-display font-bold text-site-inverse text-base uppercase tracking-wide mb-4">Coordonnées</h4>
              <div className="flex flex-col gap-3">
                <a href="tel:5147559817" className="flex items-start gap-2 font-body text-sm no-underline hover:opacity-80 transition-opacity" style={{ color: "var(--color-text-inverse)" }}>
                  <Phone size={14} className="mt-0.5 shrink-0" style={{ color: "var(--color-text-inverse)" }} />
                  514-755-9817
                </a>
                <a href="mailto:info@solutionstraitement-thermique.ca" className="flex items-start gap-2 font-body text-sm no-underline hover:opacity-80 transition-opacity break-all" style={{ color: "var(--color-text-inverse)" }}>
                  <Mail size={14} className="mt-0.5 shrink-0" style={{ color: "var(--color-text-inverse)" }} />
                  info@solutionstraitement-thermique.ca
                </a>
                <div className="flex flex-col gap-1 pt-2" style={{ borderTop: "1px solid var(--color-brand-accent-hover)" }}>
                  <p className="font-body text-xs" style={{ color: "var(--color-text-inverse)" }}>
                    <span className="font-semibold text-site-inverse">Trois-Rivières :</span><br />
                    1-300 Boul. J. Réal Desrosiers<br />
                    QC, G8V 2R9
                  </p>
                  <p className="font-body text-xs mt-2" style={{ color: "var(--color-text-inverse)" }}>
                    <span className="font-semibold text-site-inverse">Yamachiche :</span><br />
                    131 Desaulniers<br />
                    QC, G0X 3L0
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid var(--color-brand-accent-hover)" }} className="py-4">
          <div className="container flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="font-body text-xs" style={{ color: "var(--color-text-inverse)" }}>
              © {new Date().getFullYear()} Solutions Traitement-Thermique Inc. Tous droits réservés.
            </p>
            <p className="font-body text-xs" style={{ color: "var(--color-text-inverse)" }}>
              Site créé par{" "}
              <a href="https://thewebix.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity no-underline" style={{ color: "var(--color-text-inverse)" }}>
                TheWebix
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
