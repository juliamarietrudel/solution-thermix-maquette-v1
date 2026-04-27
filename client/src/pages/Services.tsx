/**
 * Services Overview Page — Solutions Traitement-Thermique Inc.
 */
import Layout from "@/components/Layout";
import { siteImages } from "@/lib/siteImages";
import { Link } from "wouter";
import { ArrowRight, Thermometer, Flame, Activity, Zap, Wrench, Shield } from "lucide-react";

const serviceCategories = [
  {
    id: "traitement-thermique",
    icon: <Thermometer size={36} />,
    title: "Traitement thermique des aciers",
    desc: "Gamme complète de procédés thermiques pour aciers : PWHT, préchauffage, stress relief, revenu, normalisation, vieillissement, mise en solution et trempe à l'air.",
    services: ["PWHT (Post Weld Heat Treatment)", "Préchauffage", "Stress relief / Détente des contraintes", "Revenu", "Normalisation", "Vieillissement", "Mise en solution", "Trempe à l'air"],
    href: "/services/traitement-thermique",
    img: siteImages.heatTreatmentVessel,
  },
  {
    id: "procedes-specialises",
    icon: <Flame size={36} />,
    title: "Procédés thermiques spécialisés",
    desc: "Cuisson de bétons réfractaires, frettage à chaud (shrink fitting), cuisson de peinture industrielle et cémentation à chaud.",
    services: ["Cuisson de bétons réfractaires", "Frettage à chaud (shrink fitting)", "Cuisson de peinture industrielle", "Cémentation à chaud"],
    href: "/services/procedes-specialises",
    img: siteImages.refractoryCuring,
  },
  {
    id: "test-durete",
    icon: <Activity size={36} />,
    title: "Test de dureté sur chantier",
    desc: "Service exclusif : essai de dureté Brinell portable directement sur votre chantier. Systèmes Telebrineller et Alpha Dur. Conformité qualité sans déplacer la pièce.",
    services: ["Système Telebrineller", "Système Alpha Dur", "Rapport de conformité sur place"],
    href: "/services/test-durete",
    img: siteImages.controlCases,
    badge: "SERVICE EXCLUSIF",
  },
  {
    id: "instrumentation",
    icon: <Shield size={36} />,
    title: "Instrumentation & contrôle qualité",
    desc: "Installation de thermocouples, acquisition de données, calibration et traçabilité des cycles thermiques. Conformité ASME.",
    services: ["Installation de thermocouples", "Acquisition de données", "Calibration et traçabilité", "Conformité ASME"],
    href: "/services/instrumentation",
    img: siteImages.controlCasesAlt,
  },
  {
    id: "levage-lourd",
    icon: <Zap size={36} />,
    title: "Levage lourd et gréage industriel",
    desc: "Opérations de levage avec grues mobiles et à tour, gréage industriel lourd et de précision, levages critiques jusqu'à 150 tonnes.",
    services: ["Grues mobiles", "Grues à tour", "Gréage industriel lourd", "Gréage de précision", "Levages critiques jusqu'à 150 tonnes"],
    href: "/services/levage-lourd",
    img: siteImages.liftingStructure,
  },
  {
    id: "location",
    icon: <Wrench size={36} />,
    title: "Location d'équipement",
    desc: "Louez nos équipements de traitement thermique pour gérer vos opérations en autonomie. Consoles électriques, brûleurs gaz, éléments chauffants et plus.",
    services: ["Consoles électriques", "Brûleurs gaz haute vélocité", "Éléments chauffants", "Systèmes de contrôle", "Thermocouples"],
    href: "/equipements/location",
    img: siteImages.equipmentFleet,
  },
];

export default function Services() {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-20" style={{ backgroundColor: "var(--color-surface-alt)", borderBottom: "1px solid var(--color-border-strong)" }}>
        <div className="container">
          <div className="pretitle mb-3">Nos services</div>
          <h1 className="font-display font-bold text-site-strong mb-4" style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", lineHeight: 1.05 }}>
            EXPERTISE COMPLÈTE<br />
            <span style={{ color: "var(--color-brand-accent)" }}>SUR CHANTIER</span>
          </h1>
          <p className="font-body text-lg max-w-2xl" style={{ color: "var(--color-text-muted)" }}>
            De la planification à l'exécution, Solutions Traitement-Thermique offre une gamme complète de services industriels mobiles. Chaque intervention est réalisée directement sur votre site, sans transport de pièces.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section className="py-16" style={{ backgroundColor: "var(--color-surface-base)" }}>
        <div className="container">
          <div className="flex flex-col gap-6">
            {serviceCategories.map((cat, i) => (
              <div
                key={cat.id}
                className="grid grid-cols-1 lg:grid-cols-5 gap-0 overflow-hidden group lg:h-[420px]"
                style={{ backgroundColor: "var(--color-surface-alt)", border: "1px solid var(--color-border-strong)", borderRadius: "2px" }}
              >
                {/* Image */}
                <div className={`lg:col-span-2 relative overflow-hidden h-full ${i % 2 === 1 ? "lg:order-2" : ""}`} style={{ minHeight: "240px" }}>
                  <img
                    src={cat.img}
                    alt={cat.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ minHeight: "240px" }}
                  />
                  {cat.badge && (
                    <div
                      className="absolute top-4 left-4 px-3 py-1.5 font-body text-xs font-bold text-site-strong uppercase tracking-widest"
                      style={{ backgroundColor: "var(--color-brand-accent)", borderRadius: "2px" }}
                    >
                      {cat.badge}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className={`lg:col-span-3 p-8 h-full flex flex-col ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="mb-4" style={{ color: "var(--color-brand-accent)" }}>{cat.icon}</div>
                  <h2 className="font-display font-bold text-site-strong text-3xl mb-3">{cat.title}</h2>
                  <p className="font-body text-base leading-relaxed mb-5" style={{ color: "var(--color-text-muted)" }}>{cat.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {cat.services.map((s) => (
                      <span
                        key={s}
                        className="font-body text-xs px-3 py-1"
                        style={{ backgroundColor: "var(--color-surface-contrast)", border: "1px solid var(--color-border-strong)", color: "var(--color-text-muted)", borderRadius: "2px" }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <Link href={cat.href} className="btn-primary text-sm mt-auto self-start">
                    En savoir plus <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16" style={{ backgroundColor: "var(--color-surface-alt)", borderTop: "1px solid var(--color-border-strong)" }}>
        <div className="container text-center">
          <h2 className="section-title mb-4">
            Besoin d'un service spécifique ?<br />
            <span style={{ color: "var(--color-brand-accent)" }}>Contactez-nous.</span>
          </h2>
          <p className="font-body text-base mb-8 max-w-lg mx-auto" style={{ color: "var(--color-text-muted)" }}>
            Notre équipe est disponible 24/7 pour évaluer vos besoins et vous proposer la solution adaptée.
          </p>
          <Link href="/contact" className="btn-primary">
            Demander une soumission <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
