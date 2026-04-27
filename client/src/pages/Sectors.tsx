/**
 * Sectors Page — Solutions Traitement-Thermique Inc.
 */
import Layout from "@/components/Layout";
import { siteImages } from "@/lib/siteImages";
import { Link } from "wouter";
import {
  ArrowRight,
  Building2,
  Droplets,
  Factory,
  FlaskConical,
  HardHat,
  Pickaxe,
  Star,
  TrainFront,
  Wrench,
  Zap,
} from "lucide-react";

const sectors = [
  {
    icon: <Factory size={32} />,
    title: "Pâtes et papiers",
    desc: "Maintenance des équipements de séchage, traitement thermique des composants de presses et rouleaux, levage de cylindres et équipements lourds. Intervention rapide pour minimiser les arrêts de production.",
  },
  {
    icon: <FlaskConical size={32} />,
    title: "Pétrochimie et raffineries",
    desc: "PWHT sur pipelines et appareils sous pression, cuisson de réfractaires dans les fours de raffinage, test de dureté sur chantier, levage de composants lourds en environnement à haut risque.",
  },
  {
    icon: <Wrench size={32} />,
    title: "Fabrication mécano-soudée",
    desc: "Traitement thermique post-soudage pour structures et équipements fabriqués sur mesure, frettage à chaud pour assemblages de précision, contrôle qualité et conformité aux normes de soudage.",
  },
  {
    icon: <Pickaxe size={32} />,
    title: "Mines et métallurgie",
    desc: "Traitement thermique d'équipements miniers, levage lourd de composants massifs, cémentation pour pièces soumises à l'usure intensive, intervention en environnement souterrain et de surface.",
  },
  {
    icon: <Zap size={32} />,
    title: "Énergie (centrales)",
    desc: "Maintenance et réparation d'équipements de centrales thermiques, cuisson de réfractaires dans les chaudières, PWHT sur tuyauteries haute pression, levage de turbines et générateurs.",
  },
  {
    icon: <Droplets size={32} />,
    title: "Énergie hydroélectrique",
    desc: "Traitement thermique de composants de turbines hydrauliques, levage et manutention d'équipements lourds dans les centrales hydroélectriques, maintenance préventive et corrective.",
  },
  {
    icon: <Building2 size={32} />,
    title: "Mécanique de bâtiment et grandes usines",
    desc: "Traitement thermique pour la construction et la maintenance d'équipements industriels lourds, levage de structures et composants, frettage à chaud pour assemblages mécaniques.",
  },
  {
    icon: <TrainFront size={32} />,
    title: "Transport",
    desc: "Maintenance d'équipements ferroviaires et de transport lourd, traitement thermique de composants structuraux, levage et manutention de matériel roulant et d'équipements de transport.",
  },
  {
    icon: <HardHat size={32} />,
    title: "Appareils de levage",
    desc: "Fabrication et maintenance d'appareils de levage, traitement thermique de composants structuraux, gréage et levage de grues et équipements de manutention, certification et conformité.",
  },
  {
    icon: <Factory size={32} />,
    title: "Sidérurgie",
    desc: "Traitement thermique de produits sidérurgiques, normalisation et recuit d'aciers, levage de lingots et de composants lourds, maintenance d'équipements de production d'acier.",
  },
];

export default function Sectors() {
  return (
    <Layout>
      {/* Hero */}
      <section
        className="py-24 relative"
        style={{
          backgroundImage: `url(${siteImages.liftingStructure})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, var(--color-overlay-hero-strong) 55%, var(--color-overlay-hero-soft))" }} />
        <div className="container relative z-10">
          <div className="pretitle mb-3">Secteurs d'activités</div>
          <h1 className="font-display font-bold text-site-inverse mb-4" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", lineHeight: 1.05 }}>
            INDUSTRIES QUE<br />
            <span style={{ color: "var(--color-brand-accent)" }}>NOUS DESSERVONS</span>
          </h1>
          <p className="font-body text-lg max-w-xl" style={{ color: "var(--color-text-inverse-soft)" }}>
            De la pétrochimie aux pâtes et papiers, en passant par l'énergie et les mines, nous intervenons dans les secteurs industriels les plus exigeants du Québec et de l'Ontario.
          </p>
        </div>
      </section>

      {/* Sectors grid */}
      <section className="py-16" style={{ backgroundColor: "var(--color-surface-base)" }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {sectors.map((sector) => (
              <div key={sector.title} className="service-card p-7 flex gap-5">
                <div className="shrink-0" style={{ color: "var(--color-brand-accent)" }}>{sector.icon}</div>
                <div>
                  <h2 className="font-display font-bold text-site-strong text-2xl mb-2">{sector.title}</h2>
                  <p className="font-body text-sm leading-relaxed" style={{ color: "var(--color-text-muted)" }}>{sector.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials placeholder */}
      <section className="py-16" style={{ backgroundColor: "var(--color-surface-alt)" }}>
        <div className="container">
          <div className="pretitle mb-3">Témoignages</div>
          <h2 className="section-title mb-8">
            Ce que disent<br />
            <span style={{ color: "var(--color-brand-accent)" }}>nos clients</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <div key={i} className="service-card p-6">
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map((s) => (
                    <Star key={s} size={16} fill="currentColor" style={{ color: "var(--color-brand-accent)" }} />
                  ))}
                </div>
                <p className="font-body text-sm leading-relaxed italic mb-4" style={{ color: "var(--color-text-muted)" }}>
                  [Témoignage client à confirmer avec le client — à remplacer par un vrai témoignage]
                </p>
                <div>
                  <div className="font-display font-bold text-site-strong text-base">[Nom du client]</div>
                  <div className="font-body text-xs" style={{ color: "var(--color-brand-accent)" }}>[Titre, Entreprise]</div>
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
            Discutons de<br />
            <span style={{ color: "var(--color-brand-accent)" }}>votre secteur</span>
          </h2>
          <p className="font-body text-base mb-8 max-w-lg mx-auto" style={{ color: "var(--color-text-muted)" }}>
            Chaque secteur a ses exigences spécifiques. Contactez-nous pour discuter de vos besoins particuliers.
          </p>
          <Link href="/contact" className="btn-primary">
            Nous contacter <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
