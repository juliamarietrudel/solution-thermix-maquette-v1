/**
 * Equipment Rental Page — Solutions Traitement-Thermique Inc.
 */
import Layout from "@/components/Layout";
import { siteImages } from "@/lib/siteImages";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Wrench, Zap, Thermometer, Activity, Package, Settings } from "lucide-react";

const rentalItems = [
  {
    image: siteImages.controlCases,
    icon: <Zap size={28} />,
    title: "Consoles électriques de traitement thermique",
    desc: "Consoles multi-zones pour le contrôle précis des cycles thermiques. Capacité variable selon le nombre de zones et la puissance requise. Conformes aux normes ASME.",
    specs: ["Multi-zones (jusqu'à 12 zones)", "Contrôle PID de précision", "Enregistrement des données intégré", "Conformité ASME"],
  },
  {
    image: siteImages.combustionChamber,
    icon: <Thermometer size={28} />,
    title: "Brûleurs gaz haute vélocité",
    desc: "Brûleurs à combustion gaz naturel ou propane haute vélocité pour la cuisson de réfractaires et les traitements thermiques à haute température.",
    specs: ["Gaz naturel ou propane", "Haute vélocité pour uniformité", "Contrôle de débit précis", "Disponibles en plusieurs capacités"],
  },
  {
    image: siteImages.heatTreatmentVessel,
    icon: <Wrench size={28} />,
    title: "Éléments chauffants à résistance électrique",
    desc: "Éléments chauffants flexibles en céramique ou en fibre pour le traitement thermique de pièces de toutes formes et dimensions.",
    specs: ["Éléments céramique et fibre", "Flexibles et adaptables", "Différentes puissances disponibles", "Pour toutes géométries"],
  },
  {
    image: siteImages.controlCasesAlt,
    icon: <Settings size={28} />,
    title: "Systèmes de contrôle de température",
    desc: "Systèmes de contrôle autonomes pour la gestion précise des cycles thermiques. Programmation des rampes, paliers et refroidissements.",
    specs: ["Programmation multi-segments", "Alarmes et sécurités intégrées", "Interface intuitive", "Compatible tous types de thermocouples"],
  },
  {
    image: siteImages.refractoryCuringAlt,
    icon: <Package size={28} />,
    title: "Équipements d'isolation thermique",
    desc: "Couvertures et matériaux d'isolation thermique pour maintenir les températures de traitement et réduire la consommation d'énergie.",
    specs: ["Couvertures en fibre céramique", "Différentes températures max", "Réutilisables", "Diverses dimensions disponibles"],
  },
  {
    image: siteImages.equipmentFleet,
    icon: <Activity size={28} />,
    title: "Thermocouples et systèmes d'acquisition",
    desc: "Thermocouples de type K, J et T avec systèmes d'acquisition de données pour l'enregistrement et la traçabilité des cycles thermiques.",
    specs: ["Types K, J, T", "Enregistrement numérique", "Traçabilité complète", "Rapports de conformité"],
  },
];

export default function EquipmentRental() {
  return (
    <Layout>
      {/* Hero */}
      <section
        className="py-24 relative"
        style={{
          backgroundImage: `url(${siteImages.equipmentFleet})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, var(--color-overlay-hero-strong) 60%, var(--color-overlay-hero-mid))" }} />
        <div className="container relative z-10">
          <div className="pretitle mb-3">Équipements</div>
          <h1 className="font-display font-bold text-site-inverse mb-4" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", lineHeight: 1.05 }}>
            LOUEZ NOS ÉQUIPEMENTS<br />
            <span style={{ color: "var(--color-brand-accent)" }}>DE TRAITEMENT THERMIQUE</span>
          </h1>
          <p className="font-body text-lg max-w-xl" style={{ color: "var(--color-text-inverse-soft)" }}>
            Gérez vos opérations de traitement thermique en autonomie avec nos équipements de pointe, disponibles à la location.
          </p>
        </div>
      </section>

      {/* Why rent */}
      <section className="py-16" style={{ backgroundColor: "var(--color-surface-base)" }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="pretitle mb-3">Pourquoi louer ?</div>
              <h2 className="section-title mb-6">
                La flexibilité au<br />
                <span style={{ color: "var(--color-brand-accent)" }}>service de vos projets</span>
              </h2>
              <p className="font-body text-base leading-relaxed mb-6" style={{ color: "var(--color-text-muted)" }}>
                La location d'équipements de traitement thermique est idéale pour les entrepreneurs, ateliers de fabrication et équipes de maintenance industrielle qui souhaitent gérer leurs opérations thermiques en interne, sans investir dans l'achat d'équipements coûteux.
              </p>
              <div className="flex flex-col gap-3">
                {[
                  "Pas d'investissement en capital — payez seulement ce que vous utilisez",
                  "Équipements de pointe toujours à jour",
                  "Support technique de nos experts inclus",
                  "Livraison et récupération sur votre chantier",
                  "Formation à l'utilisation disponible",
                  "Durées flexibles : journée, semaine, mois ou projet",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0" style={{ color: "var(--color-brand-accent)" }} />
                    <span className="font-body text-sm" style={{ color: "var(--color-text-body)" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="service-card p-8">
              <h3 className="font-display font-bold text-site-strong text-2xl mb-5 uppercase">Conditions de location</h3>
              <div className="flex flex-col gap-4">
                {[
                  { label: "Durée minimale", value: "1 journée" },
                  { label: "Livraison", value: "Disponible partout au Québec et en Ontario" },
                  { label: "Formation", value: "Formation à l'utilisation incluse sur demande" },
                  { label: "Support technique", value: "Disponible 24/7 pendant la période de location" },
                  { label: "Dépôt", value: "À confirmer selon l'équipement" },
                  { label: "Assurance", value: "Responsabilité du locataire pendant la période de location" },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-start gap-4 pb-3" style={{ borderBottom: "1px solid var(--color-border-strong)" }}>
                    <span className="font-body text-sm font-semibold" style={{ color: "var(--color-text-muted)" }}>{item.label}</span>
                    <span className="font-body text-sm text-right" style={{ color: "var(--color-text-body)" }}>{item.value}</span>
                  </div>
                ))}
              </div>
              <Link href="/contact" className="btn-primary mt-6 w-full justify-center">
                Demander un devis de location <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment list */}
      <section className="py-16" style={{ backgroundColor: "var(--color-surface-alt)" }}>
        <div className="container">
          <div className="pretitle mb-3">Catalogue de location</div>
          <h2 className="section-title mb-10">
            Équipements<br />
            <span style={{ color: "var(--color-brand-accent)" }}>disponibles</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {rentalItems.map((item) => (
              <div key={item.title} className="service-card overflow-hidden flex flex-col">
                <div
                  className="w-full overflow-hidden"
                  style={{ aspectRatio: "16/10", borderBottom: "1px solid var(--color-border-strong)" }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="mb-4" style={{ color: "var(--color-brand-accent)" }}>{item.icon}</div>
                <h3 className="font-display font-bold text-site-strong text-xl mb-2">{item.title}</h3>
                <p className="font-body text-sm leading-relaxed mb-4 flex-1" style={{ color: "var(--color-text-muted)" }}>{item.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {item.specs.map((spec) => (
                    <span
                      key={spec}
                      className="font-body text-xs px-2 py-0.5"
                      style={{ backgroundColor: "var(--color-surface-contrast)", border: "1px solid var(--color-border-strong)", color: "var(--color-text-muted)", borderRadius: "2px" }}
                    >
                      {spec}
                    </span>
                  ))}
                </div>
                <Link href="/contact" className="flex items-center gap-1 font-body text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-brand-accent)" }}>
                  Demander un devis <ArrowRight size={12} />
                </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16" style={{ backgroundColor: "var(--color-surface-base)", borderTop: "1px solid var(--color-border-strong)" }}>
        <div className="container text-center">
          <h2 className="section-title mb-4">
            Prêt à louer ?<br />
            <span style={{ color: "var(--color-brand-accent)" }}>Contactez-nous.</span>
          </h2>
          <p className="font-body text-base mb-8 max-w-lg mx-auto" style={{ color: "var(--color-text-muted)" }}>
            Notre équipe vous conseillera sur les équipements adaptés à votre projet et vous préparera un devis personnalisé.
          </p>
          <Link href="/contact" className="btn-primary">
            Demander un devis de location <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
