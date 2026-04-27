/**
 * Projects Page — Solutions Traitement-Thermique Inc.
 */
import Layout from "@/components/Layout";
import { siteImages } from "@/lib/siteImages";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

const sectorFilters = ["Tous", "Pétrochimie", "Énergie", "Mines", "Pâtes et papiers", "Fabrication"];

const projects = [
  {
    img: siteImages.heatTreatmentVessel,
    title: "PWHT sur pipeline industriel de grand diamètre",
    sector: "Pétrochimie",
    desc: "Traitement thermique post-soudage sur pipeline de grand diamètre en raffinerie. Intervention de nuit, 12 heures consécutives. Conformité ASME B31.3.",
  },
  {
    img: siteImages.combustionChamber,
    title: "Cuisson de bétons réfractaires — centrale thermique",
    sector: "Énergie",
    desc: "Cuisson de réfractaires dans une chaudière de centrale thermique avec brûleurs gaz haute vélocité. Cycle de 36 heures selon spécifications fabricant.",
  },
  {
    img: siteImages.liftingStructure,
    title: "Levage lourd de composant de raffinerie",
    sector: "Pétrochimie",
    desc: "Levage critique d'un échangeur de chaleur de 85 tonnes en environnement à haut risque. Grue mobile, gréage de précision.",
  },
  {
    img: siteImages.refractoryCuring,
    title: "Stress relief sur structure mécano-soudée",
    sector: "Fabrication",
    desc: "Détente des contraintes sur une structure mécano-soudée de grande dimension. Instrumentation multi-zones, rapport de conformité complet.",
  },
  {
    img: siteImages.controlCases,
    title: "Préchauffage d'urgence — mine souterraine",
    sector: "Mines",
    desc: "Intervention d'urgence 24/7 pour préchauffage avant soudage en milieu minier. Sur place en 6 heures. Opération de 18 heures consécutives.",
  },
  {
    img: siteImages.combustionChamberAlt,
    title: "Cuisson de réfractaires — usine de pâtes",
    sector: "Pâtes et papiers",
    desc: "Cuisson de bétons réfractaires dans un four de récupération d'une usine de pâtes et papiers. Coordination avec les équipes de maintenance.",
  },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("Tous");

  const filtered = activeFilter === "Tous"
    ? projects
    : projects.filter((p) => p.sector === activeFilter);

  return (
    <Layout>
      {/* Hero */}
      <section
        className="py-24 relative"
        style={{
          backgroundImage: `url(${siteImages.heatTreatmentVessel})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, var(--color-overlay-hero-strong) 55%, var(--color-overlay-hero-soft))" }} />
        <div className="container relative z-10">
          <div className="pretitle mb-3">Projets réalisés</div>
          <h1 className="font-display font-bold text-site-inverse mb-4" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", lineHeight: 1.05 }}>
            NOTRE EXPERTISE<br />
            <span style={{ color: "var(--color-brand-accent)" }}>EN ACTION</span>
          </h1>
          <p className="font-body text-lg max-w-xl" style={{ color: "var(--color-text-inverse-soft)" }}>
            Découvrez quelques-uns de nos projets réalisés dans les secteurs industriels les plus exigeants du Québec et de l'Ontario.
          </p>
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="py-16" style={{ backgroundColor: "var(--color-surface-base)" }}>
        <div className="container">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-10">
            {sectorFilters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="font-body text-sm px-4 py-2 transition-all"
                style={{
                  backgroundColor: activeFilter === f ? "var(--color-brand-accent)" : "transparent",
                  color: activeFilter === f ? "var(--color-on-accent)" : "var(--color-text-muted)",
                  border: `1px solid ${activeFilter === f ? "var(--color-brand-accent)" : "var(--color-border-strong)"}`,
                  borderRadius: "2px",
                }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((project) => (
              <div
                key={project.title}
                className="group overflow-hidden flex flex-col"
                style={{ backgroundColor: "var(--color-surface-alt)", border: "1px solid var(--color-border-strong)", borderRadius: "2px" }}
              >
                <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute top-3 left-3 px-2 py-1 font-body text-xs font-bold text-site-strong uppercase tracking-wide"
                    style={{ backgroundColor: "var(--color-brand-accent)", borderRadius: "2px" }}
                  >
                    {project.sector}
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-display font-bold text-site-strong text-xl mb-2">{project.title}</h3>
                  <p className="font-body text-sm leading-relaxed flex-1" style={{ color: "var(--color-text-muted)" }}>{project.desc}</p>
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
            Démarrez votre<br />
            <span style={{ color: "var(--color-brand-accent)" }}>prochain projet</span>
          </h2>
          <p className="font-body text-base mb-8 max-w-lg mx-auto" style={{ color: "var(--color-text-muted)" }}>
            Contactez-nous pour discuter de votre projet. Notre équipe est disponible 24/7.
          </p>
          <Link href="/contact" className="btn-primary">
            Obtenir une soumission <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
