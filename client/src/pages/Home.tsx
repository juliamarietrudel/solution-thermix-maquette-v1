/**
 * Home Page — Solutions Traitement-Thermique Inc.
 * Design: Industrial Brutalism Refined — dark steel + thermal orange
 */
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import Layout from "@/components/Layout";
import { siteImages } from "@/lib/siteImages";
import {
  Phone, ArrowRight, Flame, Wrench, Thermometer, Zap,
  Factory, ChevronRight, Clock, Activity, Shield, Truck,
  CheckCircle2, Building2, Droplets, FlaskConical, HardHat, Pickaxe, TrainFront
} from "lucide-react";

const HERO_IMG = siteImages.combustionChamberAlt;

const services = [
  {
    icon: <Thermometer size={28} />,
    title: "Traitement thermique des aciers",
    desc: "PWHT, préchauffage, stress relief, revenu, normalisation, vieillissement, mise en solution, trempe à l'air.",
    href: "/services/traitement-thermique",
  },
  {
    icon: <Flame size={28} />,
    title: "Frettage à chaud",
    desc: "Assemblage mécanique par dilatation thermique. Liaison serrée, solide et sans déformation.",
    href: "/services/procedes-specialises",
  },
  {
    icon: <Factory size={28} />,
    title: "Cuisson de bétons réfractaires",
    desc: "Équipements mobiles de combustion gaz haute vélocité ou éléments chauffants à résistance électrique.",
    href: "/services/procedes-specialises",
  },
  {
    icon: <Activity size={28} />,
    title: "Test de dureté sur chantier",
    desc: "Systèmes Telebrineller et Alpha Dur — essai de dureté Brinell portable directement sur place. Service exclusif.",
    href: "/services/test-durete",
  },
  {
    icon: <Zap size={28} />,
    title: "Levage lourd et gréage",
    desc: "Grues mobiles et à tour, gréage industriel lourd, levages critiques jusqu'à 150 tonnes.",
    href: "/services/levage-lourd",
  },
  {
    icon: <Wrench size={28} />,
    title: "Location d'équipement",
    desc: "Consoles électriques, brûleurs gaz, éléments chauffants, systèmes de contrôle de température.",
    href: "/equipements/location",
  },
  {
    icon: <Thermometer size={28} />,
    title: "Cémentation à chaud",
    desc: "Durcissement de surface par enrichissement en carbone. Résistance maximale à l'usure et à la fatigue.",
    href: "/services/procedes-specialises",
  },
  {
    icon: <Flame size={28} />,
    title: "Cuisson de peinture industrielle",
    desc: "Revêtement haute durabilité, résistance chimique et protection anticorrosion.",
    href: "/services/procedes-specialises",
  },
  {
    icon: <Shield size={28} />,
    title: "Instrumentation & contrôle qualité",
    desc: "Thermocouples, acquisition de données, calibration et traçabilité. Conformité ASME.",
    href: "/services/instrumentation",
  },
];

const sectors = [
  { label: "Pâtes et papiers", icon: <Factory size={22} /> },
  { label: "Pétrochimie & raffineries", icon: <FlaskConical size={22} /> },
  { label: "Fabrication mécano-soudée", icon: <Wrench size={22} /> },
  { label: "Mines & métallurgie", icon: <Pickaxe size={22} /> },
  { label: "Énergie (centrales)", icon: <Zap size={22} /> },
  { label: "Énergie hydroélectrique", icon: <Droplets size={22} /> },
  { label: "Mécanique de bâtiment", icon: <Building2 size={22} /> },
  { label: "Transport", icon: <TrainFront size={22} /> },
  { label: "Appareils de levage", icon: <HardHat size={22} /> },
  { label: "Sidérurgie", icon: <Factory size={22} /> },
];

function useCountUp(target: number, duration = 1500, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const count = useCountUp(value, 1200, visible);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="text-center px-4 py-6">
      <div className="stat-number" style={{ color: "var(--color-surface-base)" }}>
        {count}{suffix}
      </div>
      <div className="stat-label mt-1" style={{ color: "var(--color-surface-base)" }}>{label}</div>
    </div>
  );
}

function FadeInSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <Layout>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex items-center"
        style={{
          backgroundImage: `url(${HERO_IMG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(105deg, var(--color-overlay-hero-strong) 0%, var(--color-overlay-hero-mid) 50%, var(--color-overlay-hero-soft) 100%)",
          }}
        />
        <div className="container relative z-10 py-24">
          <div className="max-w-3xl">
            <div className="pretitle mb-4">SERVICE MOBILE · QUÉBEC &amp; ONTARIO · 24/7</div>
            <h1
              className="font-display font-bold text-site-inverse mb-6 leading-none"
              style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", letterSpacing: "-0.02em" }}
            >
              SOLUTIONS<br />
              <span style={{ color: "var(--color-brand-accent)" }}>TRAITEMENT-</span><br />
              THERMIQUE
            </h1>
            <p className="font-body text-lg leading-relaxed mb-8 max-w-xl" style={{ color: "var(--color-text-inverse-soft)" }}>
              Votre partenaire de confiance sur chantier. Intervention rapide et expertise de pointe pour tous vos besoins en traitement thermique industriel, partout au Québec et en Ontario.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="/contact" className="btn-primary text-sm">
                Obtenir une soumission <ArrowRight size={16} />
              </a>
              <a
                href="tel:5147559817"
                className="text-sm"
                style={{
                  color: "var(--color-text-inverse)",
                  border: "1px solid var(--color-text-inverse-soft)",
                  backgroundColor: "transparent",
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.875rem",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  padding: "0.75rem 1.75rem",
                  borderRadius: "2px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  textDecoration: "none",
                }}
              >
                <Phone size={16} /> 514-755-9817
              </a>
            </div>

            {/* Quick badges */}
            <div className="flex flex-wrap gap-3 mt-10">
              {[
                { icon: <Clock size={14} />, text: "Intervention en 8h" },
                { icon: <Activity size={14} />, text: "40h consécutives" },
                { icon: <Shield size={14} />, text: "Test de dureté exclusif" },
                { icon: <Truck size={14} />, text: "100% mobile" },
              ].map((b) => (
                <div
                  key={b.text}
                  className="flex items-center gap-2 px-3 py-1.5 font-body text-xs font-semibold"
                  style={{
                    backgroundColor: "var(--color-accent-soft-border)",
                    border: "1px solid var(--color-accent-soft-border)",
                    color: "var(--color-text-inverse)",
                    borderRadius: "2px",
                  }}
                >
                  <span style={{ color: "var(--color-text-inverse)" }}>{b.icon}</span>
                  {b.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BANNER ─────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--color-brand-accent)" }}>
        <div className="container">
          <div
            className="grid grid-cols-2 md:grid-cols-4 divide-x"
            style={{ borderColor: "var(--color-accent-soft-border)" }}
          >
            <StatCounter value={8} suffix="h" label="Délai d'intervention" />
            <StatCounter value={40} suffix="h" label="Travail continu" />
            <div className="text-center px-4 py-6">
              <div className="stat-number" style={{ color: "var(--color-surface-base)" }}>24/7</div>
              <div className="stat-label mt-1" style={{ color: "var(--color-surface-base)" }}>Disponibilité</div>
            </div>
            <div className="text-center px-4 py-6">
              <div className="stat-number" style={{ color: "var(--color-surface-base)" }}>100%</div>
              <div className="stat-label mt-1" style={{ color: "var(--color-surface-base)" }}>Mobile</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY US ───────────────────────────────────────────── */}
      <section className="py-20" style={{ backgroundColor: "var(--color-surface-base)" }}>
        <div className="container">
          <FadeInSection>
            <div className="pretitle mb-3">Pourquoi nous choisir</div>
            <h2 className="section-title mb-4 max-w-2xl">
              Nous venons à vous,<br />
              <span style={{ color: "var(--color-brand-accent)" }}>pas l'inverse.</span>
            </h2>
            <p className="font-body text-base leading-relaxed mb-12 max-w-2xl" style={{ color: "var(--color-text-muted)" }}>
              Contrairement aux compétiteurs qui exigent le transport de vos pièces en usine, Solutions Traitement-Thermique se déplace directement sur votre chantier avec une flotte d'équipements complète.
            </p>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Clock size={32} />,
                title: "Réactivité inégalée",
                desc: "Sur place en 8 heures avec une équipe complète, prêts à travailler jusqu'à 40 heures consécutives sans interruption. Disponibles 24/7 pour les urgences industrielles.",
                delay: 0,
              },
              {
                icon: <Truck size={32} />,
                title: "Expertise mobile",
                desc: "Nous nous déplaçons directement sur votre chantier partout au Québec et en Ontario. Élimination des coûts de transport de pièces lourdes et réduction des délais d'arrêt.",
                delay: 100,
              },
              {
                icon: <Activity size={32} />,
                title: "Test de dureté exclusif",
                desc: "Nous offrons le test de dureté Brinell sur chantier (Telebrineller et Alpha Dur), un service que nos compétiteurs n'offrent pas, garantissant la qualité et la conformité directement sur place.",
                delay: 200,
              },
            ].map((item) => (
              <FadeInSection key={item.title} delay={item.delay}>
                <div className="service-card p-8 h-full">
                  <div className="mb-5" style={{ color: "var(--color-brand-accent)" }}>{item.icon}</div>
                  <h3 className="font-display font-bold text-site-strong text-2xl mb-3">{item.title}</h3>
                  <p className="font-body text-sm leading-relaxed" style={{ color: "var(--color-text-muted)" }}>{item.desc}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ────────────────────────────────────── */}
      <section className="py-20" style={{ backgroundColor: "var(--color-surface-alt)" }}>
        <div className="container">
          <FadeInSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <div className="pretitle mb-3">Nos services</div>
                <h2 className="section-title">
                  Expertise complète<br />
                  <span style={{ color: "var(--color-brand-accent)" }}>sur chantier</span>
                </h2>
              </div>
              <Link href="/services" className="btn-secondary text-sm whitespace-nowrap self-start md:self-auto">
                Tous les services <ChevronRight size={16} />
              </Link>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((s, i) => (
              <FadeInSection key={s.title} delay={i * 60}>
                <Link href={s.href} className="service-card p-6 block no-underline group h-full">
                  <div className="mb-4" style={{ color: "var(--color-brand-accent)" }}>{s.icon}</div>
                  <h3 className="font-display font-bold text-site-strong text-xl mb-2 group-hover:text-thermal transition-colors" style={{ lineHeight: 1.2 }}>
                    {s.title}
                  </h3>
                  <p className="font-body text-sm leading-relaxed mb-4" style={{ color: "var(--color-text-muted)" }}>{s.desc}</p>
                  <div className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-brand-accent)" }}>
                    En savoir plus <ArrowRight size={12} />
                  </div>
                </Link>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── MOBILE APPROACH ──────────────────────────────────── */}
      <section className="py-20" style={{ backgroundColor: "var(--color-surface-base)" }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeInSection>
              <div>
                <div className="pretitle mb-3">Notre approche</div>
                <h2 className="section-title mb-6">
                  Une flotte complète<br />
                  <span style={{ color: "var(--color-brand-accent)" }}>à votre service</span>
                </h2>
                <p className="font-body text-base leading-relaxed mb-6" style={{ color: "var(--color-text-muted)" }}>
                  Solutions Traitement-Thermique dispose d'une flotte d'équipements mobiles de pointe, déployable en moins de 8 heures sur n'importe quel chantier au Québec et en Ontario. Nos techniciens certifiés apportent avec eux tout le nécessaire pour réaliser des opérations thermiques complexes directement sur site.
                </p>
                <ul className="flex flex-col gap-3 mb-8">
                  {[
                    "Équipements de combustion à haute vélocité",
                    "Éléments chauffants à résistance électrique",
                    "Systèmes de contrôle de température de précision",
                    "Intervention d'urgence 24/7 disponible",
                    "Zones desservies : Québec & Ontario",
                    "Capacité de travail continu : jusqu'à 40 heures",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0" style={{ color: "var(--color-brand-accent)" }} />
                      <span className="font-body text-sm" style={{ color: "var(--color-text-body)" }}>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/equipements/location" className="btn-primary text-sm">
                  Voir nos équipements <ArrowRight size={16} />
                </Link>
              </div>
            </FadeInSection>

            <FadeInSection delay={150}>
              <div className="relative">
                <img
                  src={siteImages.equipmentFleet}
                  alt="Technicien Solutions Traitement-Thermique sur chantier — contrôle de température PWHT"
                  className="w-full object-cover"
                  style={{ borderRadius: "2px", aspectRatio: "4/3" }}
                />
                <div
                  className="absolute bottom-0 left-0 right-0 p-4"
                  style={{
                    background: "linear-gradient(to top, var(--color-overlay-hero-strong), transparent)",
                    borderRadius: "2px",
                  }}
                >
                  <p className="font-display font-bold text-site-inverse text-lg">Contrôle de température PWHT</p>
                  <p className="font-body text-xs" style={{ color: "var(--color-text-inverse-soft)" }}>Acquisition de données en temps réel sur chantier</p>
                </div>
                <div
                  className="absolute top-4 right-4 px-3 py-1.5 font-body text-xs font-bold text-site-strong uppercase tracking-wide"
                  style={{ backgroundColor: "var(--color-brand-accent)", borderRadius: "2px" }}
                >
                  Conformité ASME
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* ── SECTORS ──────────────────────────────────────────── */}
      <section className="py-20" style={{ backgroundColor: "var(--color-surface-alt)" }}>
        <div className="container">
          <FadeInSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <div className="pretitle mb-3">Secteurs d'activités</div>
                <h2 className="section-title">
                  Industries que<br />
                  <span style={{ color: "var(--color-brand-accent)" }}>nous desservons</span>
                </h2>
              </div>
              <Link href="/secteurs" className="btn-secondary text-sm whitespace-nowrap self-start md:self-auto">
                Tous les secteurs <ChevronRight size={16} />
              </Link>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {sectors.map((s, i) => (
              <FadeInSection key={s.label} delay={i * 50}>
                <Link
                  href="/secteurs"
                  className="flex flex-col items-center text-center p-5 no-underline group transition-all"
                  style={{
                    backgroundColor: "var(--color-surface-base)",
                    border: "1px solid var(--color-border-strong)",
                    borderRadius: "2px",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--color-brand-accent)";
                    (e.currentTarget as HTMLElement).style.backgroundColor = "var(--color-accent-soft)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--color-border-strong)";
                    (e.currentTarget as HTMLElement).style.backgroundColor = "var(--color-surface-base)";
                  }}
                >
                  <span className="mb-2" style={{ color: "var(--color-brand-accent)" }}>{s.icon}</span>
                  <span className="font-body text-xs font-medium leading-tight" style={{ color: "var(--color-text-muted)" }}>{s.label}</span>
                </Link>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS PREVIEW ─────────────────────────────────── */}
      <section className="py-20" style={{ backgroundColor: "var(--color-surface-base)" }}>
        <div className="container">
          <FadeInSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <div className="pretitle mb-3">Projets réalisés</div>
                <h2 className="section-title">
                  Notre expertise<br />
                  <span style={{ color: "var(--color-brand-accent)" }}>en action</span>
                </h2>
              </div>
              <Link href="/projets" className="btn-secondary text-sm whitespace-nowrap self-start md:self-auto">
                Voir tous les projets <ChevronRight size={16} />
              </Link>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                img: siteImages.heatTreatmentVessel,
                title: "PWHT sur pipeline industriel",
                sector: "Pétrochimie",
                desc: "Traitement thermique post-soudage sur pipeline de grand diamètre, nuit complète.",
              },
              {
                img: siteImages.combustionChamber,
                title: "Cuisson de bétons réfractaires",
                sector: "Énergie",
                desc: "Cuisson de réfractaires dans une centrale énergétique avec brûleurs gaz haute vélocité.",
              },
              {
                img: siteImages.liftingStructure,
                title: "Levage lourd en raffinerie",
                sector: "Pétrochimie",
                desc: "Levage critique de composant lourd en environnement à haut risque, grue mobile.",
              },
            ].map((p, i) => (
              <FadeInSection key={p.title} delay={i * 100}>
                <div
                  className="group overflow-hidden"
                  style={{ backgroundColor: "var(--color-surface-alt)", border: "1px solid var(--color-border-strong)", borderRadius: "2px" }}
                >
                  <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
                    <img
                      src={p.img}
                      alt={p.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute top-3 left-3 px-2 py-1 font-body text-xs font-bold text-site-strong uppercase tracking-wide"
                      style={{ backgroundColor: "var(--color-brand-accent)", borderRadius: "2px" }}
                    >
                      {p.sector}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display font-bold text-site-strong text-xl mb-2">{p.title}</h3>
                    <p className="font-body text-sm" style={{ color: "var(--color-text-muted)" }}>{p.desc}</p>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ────────────────────────────────────────── */}
      <section
        className="py-20 relative"
        style={{
          backgroundImage: `url(${siteImages.refractoryCuring})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0" style={{ backgroundColor: "var(--color-overlay-panel)" }} />
        <div className="container relative z-10 text-center">
          <FadeInSection>
            <div className="pretitle mb-4">Prêt à démarrer ?</div>
            <h2 className="section-title text-site-inverse mb-4">
              Contactez-nous pour une<br />
              <span style={{ color: "var(--color-brand-accent)" }}>soumission rapide</span>
            </h2>
            <p className="font-body text-base leading-relaxed mb-8 max-w-xl mx-auto" style={{ color: "var(--color-text-inverse-soft)" }}>
              Notre équipe est disponible 24/7 pour répondre à vos besoins d'urgence et planifier vos projets. Intervention garantie en 8 heures.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/contact" className="btn-primary">
                Obtenir une soumission <ArrowRight size={16} />
              </a>
              <a
                href="tel:5147559817"
                className="btn-secondary"
                style={{
                  color: "var(--color-text-inverse)",
                  borderColor: "var(--color-text-inverse-soft)",
                  backgroundColor: "transparent",
                }}
              >
                <Phone size={16} /> 514-755-9817
              </a>
            </div>
          </FadeInSection>
        </div>
      </section>
    </Layout>
  );
}
