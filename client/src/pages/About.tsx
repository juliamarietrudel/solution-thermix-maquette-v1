/**
 * About Page — Solutions Traitement-Thermique Inc.
 * Design: Industrial Brutalism Refined
 */
import Layout from "@/components/Layout";
import { siteImages } from "@/lib/siteImages";
import { Link } from "wouter";
import { ArrowRight, Award, CheckCircle2, Users, Target, Shield } from "lucide-react";

const certifications = [
  "CCQ Compagnon grutier",
  "ASP Construction",
  "SIMDUT",
  "Travail en hauteur / Protection contre les chutes",
  "Espace clos (entrée et surveillance)",
  "Conduite chariot élévateur",
  "Plateformes élévatrices et nacelles",
  "Élingage et levage de charges",
  "Fit Test respiratoire",
];

const career = [
  {
    period: "2025 — aujourd'hui",
    title: "Président-directeur général",
    company: "Solutions Traitement-Thermique Inc.",
    desc: "Fondation et direction de l'entreprise. Développement de l'offre de services mobile, constitution de la flotte d'équipements et expansion au Québec et en Ontario.",
  },
  {
    period: "Avant 2025",
    title: "Directeur des opérations — Traitement thermique",
    company: "Mequaltech",
    desc: "Direction des opérations de traitement thermique industriel. Gestion d'équipes techniques sur chantiers complexes.",
  },
  {
    period: "2015 — 2022",
    title: "Grutier compagnon",
    company: "Local 905 International",
    desc: "Opérations de grues mobiles et grues à tour sur chantiers industriels majeurs. Certification CCQ Compagnon grutier.",
  },
  {
    period: "2005 — 2012",
    title: "Technicien contremaître — Levage et traitement thermique",
    company: "SMT Services Mobiles Inc.",
    desc: "Formation et expertise de terrain en traitement thermique mobile et levage industriel. 7 années d'expérience opérationnelle intensive.",
  },
];

const values = [
  {
    icon: <Shield size={28} />,
    title: "Sécurité",
    desc: "La sécurité de nos techniciens et de votre chantier est notre priorité absolue. Toutes nos opérations respectent les normes les plus strictes.",
  },
  {
    icon: <Award size={28} />,
    title: "Expertise",
    desc: "23+ années d'expérience terrain dans les environnements industriels les plus critiques : raffineries, centrales, mines.",
  },
  {
    icon: <Target size={28} />,
    title: "Mobilité",
    desc: "Nous nous déplaçons sur votre chantier. Pas de transport de pièces, pas de délais inutiles. Votre production reprend plus vite.",
  },
  {
    icon: <CheckCircle2 size={28} />,
    title: "Fiabilité",
    desc: "Intervention garantie en 8 heures, disponibilité 24/7, conformité ASME. Vous pouvez compter sur nous quand ça compte.",
  },
];

export default function About() {
  return (
    <Layout>
      {/* Hero */}
      <section
        className="py-24 relative"
        style={{
          backgroundImage: `url(${siteImages.heatTreatmentVessel})`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      >
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, var(--color-overlay-hero-strong) 60%, var(--color-overlay-hero-mid))" }} />
        <div className="container relative z-10">
          <div className="pretitle mb-4">À propos</div>
          <h1 className="font-display font-bold text-site-inverse mb-4" style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", lineHeight: 1.05 }}>
            23 ANS D'EXPERTISE<br />
            <span style={{ color: "var(--color-brand-accent)" }}>AU SERVICE DE L'INDUSTRIE</span>
          </h1>
          <p className="font-body text-lg max-w-xl" style={{ color: "var(--color-text-inverse-soft)" }}>
            Solutions Traitement-Thermique Inc. est fondée sur une conviction simple : les meilleurs résultats se font sur le terrain, pas en usine.
          </p>
        </div>
      </section>

      {/* Histoire */}
      <section className="py-20" style={{ backgroundColor: "var(--color-surface-base)" }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="pretitle mb-3">Notre histoire</div>
              <h2 className="section-title mb-6">
                Né du terrain,<br />
                <span style={{ color: "var(--color-brand-accent)" }}>construit pour le terrain</span>
              </h2>
              <div className="flex flex-col gap-4 font-body text-base leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
                <p>
                  Solutions Traitement-Thermique Inc. est le fruit de plus de deux décennies d'expérience accumulée dans les environnements industriels les plus exigeants du Québec et de l'Ontario. Fondée par Guillaume Lescard-Larivière, l'entreprise est née d'une vision claire : offrir un service de traitement thermique industriel véritablement mobile, réactif et sans compromis sur la qualité.
                </p>
                <p>
                  Après avoir travaillé comme technicien, grutier compagnon et directeur des opérations pour les plus grands acteurs du secteur, Guillaume a fondé Solutions Traitement-Thermique avec la conviction que les entreprises industrielles méritent un partenaire qui se déplace jusqu'à elles — pas l'inverse.
                </p>
                <p>
                  Aujourd'hui, l'entreprise dessert les secteurs de la pétrochimie, des mines, de l'énergie, des pâtes et papiers et de la fabrication lourde, avec une capacité d'intervention en moins de 8 heures et une disponibilité 24/7 pour les urgences.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {values.map((v) => (
                <div key={v.title} className="service-card p-6 flex gap-5">
                  <div className="shrink-0 mt-1" style={{ color: "var(--color-brand-accent)" }}>{v.icon}</div>
                  <div>
                    <h3 className="font-display font-bold text-site-strong text-xl mb-1">{v.title}</h3>
                    <p className="font-body text-sm leading-relaxed" style={{ color: "var(--color-text-muted)" }}>{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Direction — Guillaume */}
      <section className="py-20" style={{ backgroundColor: "var(--color-surface-alt)" }}>
        <div className="container">
          <div className="pretitle mb-3">Direction</div>
          <h2 className="section-title mb-12">
            Notre équipe de<br />
            <span style={{ color: "var(--color-brand-accent)" }}>direction</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            {/* Photo + info */}
            <div className="lg:col-span-2">
              <div className="relative mb-6">
                <img
                  src={siteImages.liftingStructure}
                  alt="Guillaume Lescard-Larivière — PDG Solutions Traitement-Thermique Inc."
                  className="w-full object-cover"
                  style={{ borderRadius: "2px", aspectRatio: "3/4", maxHeight: "480px", objectPosition: "top" }}
                />
                <div
                  className="absolute bottom-0 left-0 right-0 p-5"
                  style={{ background: "linear-gradient(to top, var(--color-overlay-hero-strong), transparent)" }}
                >
                  <div className="font-display font-bold text-site-inverse text-2xl">Guillaume Lescard-Larivière</div>
                  <div className="font-body text-sm font-semibold" style={{ color: "var(--color-text-inverse-soft)" }}>Président-directeur général</div>
                </div>
              </div>

              {/* Louis */}
              <div className="service-card p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-10 h-10 flex items-center justify-center font-display font-bold text-site-strong"
                    style={{ backgroundColor: "var(--color-border-strong)", borderRadius: "2px" }}
                  >
                    L
                  </div>
                  <div>
                    <div className="font-display font-bold text-site-strong text-lg">Louis</div>
                    <div className="font-body text-xs" style={{ color: "var(--color-brand-accent)" }}>Représentant commercial</div>
                  </div>
                </div>
                <p className="font-body text-sm leading-relaxed mb-3" style={{ color: "var(--color-text-muted)" }}>
                  Premier point de contact pour toutes vos demandes de soumissions et estimations. Louis vous accompagne dans l'évaluation de vos besoins et la planification de vos projets.
                </p>
                <a href="mailto:Louis@solutionstraitement-thermique.ca" className="font-body text-xs" style={{ color: "var(--color-brand-accent)" }}>
                  Louis@solutionstraitement-thermique.ca
                </a>
              </div>

              {/* Équipe technique */}
              <div className="service-card p-6 mt-4">
                <div className="flex items-center gap-3 mb-3">
                  <Users size={20} style={{ color: "var(--color-brand-accent)" }} />
                  <div className="font-display font-bold text-site-strong text-lg">Équipe technique</div>
                </div>
                <p className="font-body text-sm leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
                  Notre équipe de techniciens certifiés est disponible pour intervenir sur vos chantiers 24/7. Profils additionnels à confirmer avec le client.
                </p>
                <p className="font-body text-xs mt-2 italic" style={{ color: "var(--color-border-strong)" }}>
                  [À confirmer avec le client — photos et bios à fournir]
                </p>
              </div>
            </div>

            {/* Bio + parcours */}
            <div className="lg:col-span-3">
              <div className="font-body text-base leading-relaxed mb-8" style={{ color: "var(--color-text-muted)" }}>
                <p className="mb-4">
                  Avec plus de <strong className="text-site-strong">23 ans d'expérience</strong> dans les environnements industriels critiques — raffineries, centrales énergétiques, fabrication lourde — Guillaume Lescard-Larivière est l'un des experts les plus expérimentés en traitement thermique industriel mobile au Québec.
                </p>
                <p className="mb-4">
                  Son parcours exceptionnel, allant du travail de terrain comme technicien jusqu'à la direction des opérations des plus grandes entreprises du secteur, lui confère une compréhension unique des défis auxquels font face les équipes de maintenance et de construction industrielle.
                </p>
                <p>
                  Ses compétences techniques couvrent la mécanique générale et industrielle, les systèmes au gaz naturel et propane, l'électricité et la plomberie de chantier, la machinerie lourde et agricole, ainsi que le diagnostic et l'électronique automobile avancée.
                </p>
              </div>

              {/* Parcours */}
              <div className="mb-8">
                <h3 className="font-display font-bold text-site-strong text-2xl mb-6 uppercase">Parcours professionnel</h3>
                <div className="relative">
                  <div className="absolute left-0 top-0 bottom-0 w-px" style={{ backgroundColor: "var(--color-border-strong)" }} />
                  <div className="flex flex-col gap-8 pl-8">
                    {career.map((item) => (
                      <div key={item.title} className="relative">
                        <div
                          className="absolute -left-8 top-1.5 w-3 h-3 rounded-full border-2"
                          style={{ backgroundColor: "var(--color-brand-accent)", borderColor: "var(--color-brand-accent)" }}
                        />
                        <div className="pretitle mb-1">{item.period}</div>
                        <div className="font-display font-bold text-site-strong text-xl mb-0.5">{item.title}</div>
                        <div className="font-body text-sm font-semibold mb-2" style={{ color: "var(--color-brand-accent)" }}>{item.company}</div>
                        <p className="font-body text-sm leading-relaxed" style={{ color: "var(--color-text-muted)" }}>{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Certifications */}
              <div>
                <h3 className="font-display font-bold text-site-strong text-2xl mb-4 uppercase">Certifications</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {certifications.map((cert) => (
                    <div key={cert} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="mt-0.5 shrink-0" style={{ color: "var(--color-brand-accent)" }} />
                      <span className="font-body text-sm" style={{ color: "var(--color-text-body)" }}>{cert}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-4" style={{ backgroundColor: "var(--color-accent-soft)", border: "1px solid var(--color-accent-soft-border)", borderRadius: "2px" }}>
                  <p className="font-body text-sm" style={{ color: "var(--color-text-muted)" }}>
                    <strong className="text-site-strong">Conformité normative :</strong> Procédures conformes aux normes ASME et aux exigences clients spécifiques. Traçabilité complète des cycles thermiques.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16" style={{ backgroundColor: "var(--color-surface-base)", borderTop: "1px solid var(--color-border-strong)" }}>
        <div className="container text-center">
          <h2 className="section-title mb-4">
            Prêt à travailler avec<br />
            <span style={{ color: "var(--color-brand-accent)" }}>les meilleurs ?</span>
          </h2>
          <p className="font-body text-base mb-8 max-w-lg mx-auto" style={{ color: "var(--color-text-muted)" }}>
            Contactez-nous pour discuter de votre projet. Notre équipe est disponible 24/7.
          </p>
          <Link href="/contact" className="btn-primary">
            Demander une soumission <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
