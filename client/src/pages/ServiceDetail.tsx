/**
 * Service Detail Page — Solutions Traitement-Thermique Inc.
 * Dynamic page for all service sub-pages
 */
import Layout from "@/components/Layout";
import { siteImages } from "@/lib/siteImages";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";

type ServiceData = {
  title: string;
  subtitle: string;
  heroImg: string;
  intro: string;
  description: string;
  applications: string[];
  advantages: string[];
  equipment: string[];
  norms: string[];
  faq: { q: string; a: string }[];
  badge?: string;
};

const serviceData: Record<string, ServiceData> = {
  "traitement-thermique": {
    title: "Traitement thermique des aciers",
    subtitle: "PWHT, préchauffage, stress relief et plus",
    heroImg: siteImages.heatTreatmentVessel,
    intro: "Solutions Traitement-Thermique offre une gamme complète de procédés de traitement thermique des aciers, réalisés directement sur votre chantier par des techniciens certifiés.",
    description: `Le traitement thermique des aciers est une étape critique dans la fabrication et la maintenance des équipements industriels. Nos techniciens maîtrisent l'ensemble des procédés thermiques requis pour garantir l'intégrité mécanique de vos assemblages soudés et de vos composants structuraux.

**PWHT (Post Weld Heat Treatment)** : Le traitement thermique post-soudage est appliqué après les opérations de soudage pour réduire les contraintes résiduelles, améliorer la ductilité et prévenir la fissuration à froid. Procédure conforme aux normes ASME et aux spécifications clients.

**Préchauffage** : Appliqué avant le soudage sur les aciers à haute teneur en carbone et les aciers alliés, le préchauffage prévient la fissuration à froid en ralentissant le refroidissement de la zone affectée thermiquement.

**Stress relief / Détente des contraintes** : Relaxation des contraintes résiduelles induites par le soudage, l'usinage ou la mise en forme. Améliore la stabilité dimensionnelle et réduit le risque de fissuration différée.

**Revenu** : Ajustement des propriétés mécaniques post-trempe pour obtenir l'équilibre optimal entre dureté et ténacité selon les exigences de service.

**Normalisation** : Affinage de la structure du grain et homogénéisation des propriétés mécaniques après forgeage ou laminage à chaud.

**Vieillissement** : Durcissement structural des alliages d'aluminium et aciers par précipitation contrôlée des phases durcissantes.

**Mise en solution** : Traitement préparatoire avant le durcissement structural pour dissoudre les phases de précipitation dans la matrice.

**Trempe à l'air** : Refroidissement uniforme pour pièces de grande dimension, réduit les risques de déformation et de fissuration par rapport à la trempe à l'eau ou à l'huile.`,
    applications: [
      "Pipelines et tuyauteries industrielles",
      "Appareils sous pression et réservoirs",
      "Structures mécano-soudées",
      "Équipements de raffinerie",
      "Composants de centrales énergétiques",
      "Équipements miniers",
    ],
    advantages: [
      "Intervention directement sur votre chantier — aucun transport de pièces",
      "Disponibilité 24/7 pour les urgences",
      "Intervention garantie en 8 heures",
      "Techniciens certifiés avec 23+ ans d'expérience",
      "Acquisition de données et rapports de conformité en temps réel",
      "Conformité ASME et exigences clients",
    ],
    equipment: [
      "Consoles électriques de traitement thermique",
      "Éléments chauffants à résistance électrique (céramique et flexibles)",
      "Systèmes de contrôle de température multi-zones",
      "Thermocouples et systèmes d'acquisition de données",
      "Équipements d'isolation thermique",
    ],
    norms: ["ASME Section IX", "AWS D1.1", "NBIC (National Board Inspection Code)", "Exigences clients spécifiques"],
    faq: [
      {
        q: "Quelle est la différence entre PWHT et stress relief ?",
        a: "Le PWHT (Post Weld Heat Treatment) est spécifiquement appliqué après le soudage pour réduire les contraintes résiduelles et améliorer les propriétés mécaniques de la zone soudée. Le stress relief peut être appliqué à n'importe quel moment du cycle de fabrication pour réduire les contraintes résiduelles induites par diverses opérations (soudage, usinage, formage).",
      },
      {
        q: "Combien de temps dure un traitement PWHT typique ?",
        a: "La durée dépend de l'épaisseur de la pièce, du type d'acier et des exigences normatives. Un cycle PWHT typique comprend la montée en température (1-3°C/min), le maintien à température (1 heure par pouce d'épaisseur, minimum 1 heure) et le refroidissement contrôlé. Pour une pièce standard, comptez 8 à 24 heures.",
      },
      {
        q: "Pouvez-vous intervenir sur des pièces déjà installées ?",
        a: "Oui, c'est précisément notre spécialité. Nous nous déplaçons sur votre chantier avec tout l'équipement nécessaire pour réaliser le traitement thermique in situ, sans démonter ni transporter vos équipements.",
      },
      {
        q: "Fournissez-vous des rapports de conformité ?",
        a: "Absolument. Nous fournissons des chartes de température enregistrées, des rapports de conformité aux normes applicables et toute la documentation requise pour vos dossiers de qualité.",
      },
    ],
  },

  "procedes-specialises": {
    title: "Procédés thermiques spécialisés",
    subtitle: "Frettage à chaud, cuisson de réfractaires, cémentation",
    heroImg: siteImages.refractoryCuring,
    intro: "En complément de nos services de traitement thermique standard, nous offrons des procédés spécialisés adaptés aux besoins les plus exigeants de l'industrie.",
    description: `**Cuisson de bétons réfractaires** : La cuisson des bétons réfractaires est une étape critique pour garantir la durabilité et les performances des revêtements réfractaires dans les fours, chaudières et équipements haute température. Nous utilisons des équipements mobiles de combustion gaz haute vélocité ou des éléments chauffants à résistance électrique pour réaliser des cycles de cuisson précis et contrôlés.

**Frettage à chaud (Shrink Fitting)** : Le frettage à chaud est une technique d'assemblage mécanique par dilatation thermique, consistant à chauffer une pièce externe femelle (frette) pour augmenter son diamètre intérieur, permettant d'insérer une autre pièce mâle (arbre) froide. En refroidissant, la frette se rétracte et assure une liaison serrée, solide et sans déformation. Cette technique est utilisée pour les assemblages nécessitant une liaison mécanique de haute précision sans vis ni soudure.

**Cuisson de peinture industrielle** : Application de cycles thermiques contrôlés pour la polymérisation et le durcissement des revêtements industriels haute performance. Garantit une résistance chimique maximale et une protection anticorrosion optimale.

**Cémentation à chaud** : Procédé de durcissement de surface par enrichissement en carbone de la couche superficielle de l'acier. Confère une dureté de surface maximale tout en conservant un cœur tenace, idéal pour les pièces soumises à l'usure et à la fatigue.`,
    applications: [
      "Fours industriels et chaudières (cuisson réfractaires)",
      "Assemblages mécaniques de précision (frettage)",
      "Équipements soumis à l'usure intensive (cémentation)",
      "Structures peintes en environnement corrosif",
      "Turbines et équipements rotatifs",
      "Équipements de l'industrie pétrolière",
    ],
    advantages: [
      "Service mobile — intervention sur votre chantier",
      "Équipements de combustion gaz haute vélocité",
      "Contrôle précis des cycles thermiques",
      "Techniciens spécialisés avec expérience terrain",
      "Documentation et traçabilité complètes",
    ],
    equipment: [
      "Brûleurs gaz haute vélocité",
      "Éléments chauffants à résistance électrique",
      "Systèmes de contrôle de température de précision",
      "Équipements d'isolation thermique spécialisés",
    ],
    norms: ["Procédures de cuisson réfractaire selon spécifications fabricant", "Conformité aux exigences clients"],
    faq: [
      {
        q: "Qu'est-ce que le frettage à chaud exactement ?",
        a: "Le frettage à chaud est une technique d'assemblage mécanique par dilatation thermique. On chauffe la pièce externe (frette) pour dilater son alésage, on insère la pièce interne (arbre) froide, puis on laisse refroidir. La contraction de la frette crée un serrage mécanique extrêmement résistant, sans déformation ni fixation mécanique.",
      },
      {
        q: "Pourquoi cuire les bétons réfractaires ?",
        a: "La cuisson élimine l'humidité résiduelle et provoque les réactions chimiques nécessaires à la formation de la structure cristalline du réfractaire. Sans cuisson correcte, le réfractaire peut se fissurer ou s'effriter lors de la première mise en service à haute température.",
      },
      {
        q: "Quelle est la différence entre la cémentation et la trempe ?",
        a: "La cémentation enrichit la surface en carbone avant de tremper, créant une couche dure en surface avec un cœur tenace. La trempe seule durcit l'ensemble de la pièce uniformément. La cémentation est préférable pour les pièces nécessitant résistance à l'usure en surface et ténacité au cœur.",
      },
    ],
  },

  "test-durete": {
    title: "Test de dureté sur chantier",
    subtitle: "Telebrineller & Alpha Dur — Service exclusif",
    heroImg: siteImages.controlCases,
    badge: "SERVICE EXCLUSIF",
    intro: "Solutions Traitement-Thermique est l'un des seuls prestataires au Québec à offrir le test de dureté Brinell directement sur votre chantier, sans déplacer vos pièces.",
    description: `Le test de dureté est une étape de contrôle qualité indispensable après tout traitement thermique. Il permet de vérifier que les propriétés mécaniques requises ont été atteintes et que la pièce est conforme aux spécifications.

**Système Telebrineller** : L'essai Telebrineller est une méthode portable d'essai de dureté Brinell par comparaison. Un indenteur standardisé est utilisé pour créer simultanément une empreinte sur la pièce à tester et sur une barre de référence de dureté connue. La comparaison des empreintes donne la dureté relative de la pièce. Méthode reconnue et acceptée par les codes ASME et les normes industrielles.

**Système Alpha Dur** : Le système Alpha Dur est un appareil portable d'essai de dureté électronique pour aciers. Il permet des mesures rapides et précises directement sur la pièce, avec affichage numérique des résultats en unités Brinell (HB), Rockwell (HRC/HRB) ou Vickers (HV).

**Avantage concurrentiel** : Nos compétiteurs n'offrent généralement pas ce service sur chantier. Ils exigent le retour de la pièce en laboratoire pour les tests de dureté, ce qui génère des délais et des coûts supplémentaires. Nous éliminons cette contrainte en apportant nos équipements directement sur votre site.`,
    applications: [
      "Vérification post-PWHT de la dureté des soudures",
      "Contrôle qualité après traitement thermique",
      "Vérification de conformité avant remise en service",
      "Inspection d'équipements existants",
      "Contrôle de réception de matériaux",
    ],
    advantages: [
      "Test réalisé directement sur votre chantier — aucun déplacement de pièce",
      "Résultats immédiats — pas d'attente de laboratoire",
      "Économie de temps et de coûts de transport",
      "Rapport de conformité émis sur place",
      "Service que nos compétiteurs n'offrent pas",
    ],
    equipment: [
      "Système Telebrineller portable",
      "Système Alpha Dur portable",
      "Barres de référence certifiées",
      "Équipement de documentation et rapport",
    ],
    norms: ["ASTM E110", "ASME Section IX", "Normes clients spécifiques"],
    faq: [
      {
        q: "Quelle est la précision du test Telebrineller ?",
        a: "Le test Telebrineller offre une précision de ±5% sur l'échelle Brinell, ce qui est suffisant pour la grande majorité des applications industrielles et accepté par les codes ASME et les normes de soudage.",
      },
      {
        q: "Peut-on tester la dureté sur des pièces peintes ou revêtues ?",
        a: "Pour obtenir des résultats précis, la surface doit être préparée (meulage léger) pour exposer le métal de base. Nos techniciens effectuent cette préparation sur place.",
      },
      {
        q: "Fournissez-vous un rapport certifié ?",
        a: "Oui, nous émettons un rapport de test de dureté documentant les emplacements de mesure, les valeurs obtenues, les valeurs requises et la conformité aux spécifications applicables.",
      },
    ],
  },

  "instrumentation": {
    title: "Instrumentation & contrôle qualité",
    subtitle: "Thermocouples, acquisition de données, conformité ASME",
    heroImg: siteImages.controlCasesAlt,
    intro: "La précision de nos traitements thermiques repose sur une instrumentation rigoureuse. Nous installons, calibrons et exploitons des systèmes d'acquisition de données de pointe pour garantir la conformité de chaque cycle thermique.",
    description: `**Installation de thermocouples** : Nos techniciens installent les thermocouples selon les exigences normatives et les spécifications clients. L'emplacement, le type et la fixation des thermocouples sont déterminés en fonction de la géométrie de la pièce et des exigences de contrôle.

**Acquisition de données et enregistrement** : Nos systèmes d'acquisition de données enregistrent en continu les températures de tous les thermocouples pendant toute la durée du cycle thermique. Les données sont stockées et disponibles pour analyse et archivage.

**Calibration et traçabilité** : Tous nos instruments sont calibrés et traçables selon les normes applicables. Nous fournissons les certificats de calibration sur demande.

**Interprétation des chartes de température** : Nos techniciens analysent les chartes de température pour vérifier la conformité aux procédures de traitement thermique et identifier tout écart potentiel.`,
    applications: [
      "Traitement thermique post-soudage (PWHT)",
      "Cuisson de réfractaires",
      "Contrôle de procédés industriels",
      "Qualification de procédures de soudage",
      "Inspection et maintenance préventive",
    ],
    advantages: [
      "Instrumentation de précision sur chantier",
      "Enregistrement continu des données",
      "Rapports de conformité détaillés",
      "Traçabilité complète des cycles thermiques",
      "Conformité ASME et exigences clients",
    ],
    equipment: [
      "Thermocouples type K, J, T certifiés",
      "Enregistreurs de données multi-canaux",
      "Logiciels d'analyse et de rapport",
      "Équipements de calibration certifiés",
    ],
    norms: ["ASME Section IX", "AWS D1.1", "ASTM E230", "Exigences clients spécifiques"],
    faq: [
      {
        q: "Combien de thermocouples sont nécessaires pour un PWHT ?",
        a: "Le nombre de thermocouples dépend de la taille de la pièce et des exigences normatives. ASME Section IX exige généralement un minimum de thermocouples par zone de chauffage, avec des exigences spécifiques selon le code applicable.",
      },
      {
        q: "Conservez-vous les données d'enregistrement ?",
        a: "Oui, nous archivons toutes les données d'enregistrement et les rapports de conformité. Nous pouvons fournir des copies sur demande pour vos dossiers de qualité.",
      },
    ],
  },

  "levage-lourd": {
    title: "Levage lourd et gréage industriel",
    subtitle: "Grues mobiles, grues à tour, levages jusqu'à 150 tonnes",
    heroImg: siteImages.liftingStructure,
    intro: "Avec un grutier compagnon certifié CCQ (Local 905 International) à sa tête, Solutions Traitement-Thermique offre des services de levage lourd et de gréage industriel pour les opérations les plus critiques.",
    description: `**Opérations de levage avec grues mobiles** : Nos opérateurs certifiés réalisent des opérations de levage avec grues mobiles sur tous types de chantiers industriels. Capacité jusqu'à 150 tonnes.

**Opérations de levage avec grues à tour** : Pour les chantiers nécessitant une portée étendue ou un travail en hauteur, nous disposons de l'expertise pour les opérations de grues à tour.

**Gréage industriel lourd** : Planification et exécution des opérations de gréage pour les charges lourdes et volumineuses. Sélection et inspection des élingues, crochets et accessoires de levage.

**Gréage de précision** : Pour les levages nécessitant un positionnement précis ou une manipulation délicate d'équipements sensibles.

**Levages critiques en environnement à haut risque** : Notre expérience en raffineries, centrales et mines nous permet d'intervenir dans les environnements les plus contraignants avec les protocoles de sécurité les plus stricts.`,
    applications: [
      "Installation d'équipements lourds en raffinerie",
      "Remplacement de composants de centrales",
      "Levage en milieu minier",
      "Manutention d'équipements de fabrication",
      "Levages d'urgence 24/7",
    ],
    advantages: [
      "Grutier compagnon certifié CCQ Local 905 International",
      "23+ ans d'expérience en levage industriel",
      "Capacité jusqu'à 150 tonnes",
      "Disponibilité 24/7 pour les urgences",
      "Protocoles de sécurité stricts",
    ],
    equipment: [
      "Grues mobiles (capacité jusqu'à 150 tonnes)",
      "Accessoires de levage certifiés",
      "Élingues et crochets homologués",
      "Équipements de gréage de précision",
    ],
    norms: ["CCQ — Code de sécurité pour les travaux de construction", "CSST / CNESST", "Normes CSA", "Exigences clients spécifiques"],
    faq: [
      {
        q: "Quelle est la capacité maximale de levage ?",
        a: "Nous réalisons des levages jusqu'à 150 tonnes avec nos grues mobiles. Pour des charges supérieures, contactez-nous pour évaluer les options disponibles.",
      },
      {
        q: "Pouvez-vous intervenir en urgence pour un levage ?",
        a: "Oui, nous sommes disponibles 24/7 pour les levages d'urgence. Notre délai d'intervention est de 8 heures.",
      },
      {
        q: "Réalisez-vous des plans de levage ?",
        a: "Oui, pour les levages critiques, nous préparons des plans de levage détaillés incluant le calcul des charges, la sélection des équipements et les procédures de sécurité.",
      },
    ],
  },
};

export default function ServiceDetail({ params }: { params: { slug: string } }) {
  const data = serviceData[params.slug];

  if (!data) {
    return (
      <Layout>
        <div className="container py-32 text-center">
          <h1 className="section-title mb-4">Service introuvable</h1>
          <Link href="/services" className="btn-primary">Retour aux services</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero */}
      <section
        className="py-24 relative"
        style={{
          backgroundImage: `url(${data.heroImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, var(--color-overlay-hero-strong) 55%, var(--color-overlay-hero-soft))" }} />
        <div className="container relative z-10">
          {data.badge && (
            <div
              className="inline-block mb-4 px-3 py-1.5 font-body text-xs font-bold text-site-strong uppercase tracking-widest"
              style={{ backgroundColor: "var(--color-brand-accent)", borderRadius: "2px" }}
            >
              {data.badge}
            </div>
          )}
          <div className="pretitle mb-3">Services</div>
          <h1 className="font-display font-bold text-site-inverse mb-3" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", lineHeight: 1.05 }}>
            {data.title.toUpperCase()}
          </h1>
          <p className="font-body text-lg mb-6" style={{ color: "var(--color-text-inverse-soft)" }}>{data.subtitle}</p>
          <p className="font-body text-base max-w-xl" style={{ color: "var(--color-text-inverse-soft)" }}>{data.intro}</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16" style={{ backgroundColor: "var(--color-surface-base)" }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2">
              <h2 className="font-display font-bold text-site-strong text-3xl mb-6 uppercase">Description du procédé</h2>
              <div className="font-body text-base leading-relaxed space-y-4" style={{ color: "var(--color-text-muted)" }}>
                {data.description.split("\n\n").map((para, i) => {
                  if (para.startsWith("**")) {
                    const [boldPart, ...rest] = para.split("** :");
                    return (
                      <div key={i}>
                        <h3 className="font-display font-bold text-site-strong text-xl mb-2">
                          {boldPart.replace("**", "")}
                        </h3>
                        <p>{rest.join("** :")}</p>
                      </div>
                    );
                  }
                  return <p key={i}>{para}</p>;
                })}
              </div>

              {/* Applications */}
              <div className="mt-10">
                <h2 className="font-display font-bold text-site-strong text-2xl mb-5 uppercase">Applications industrielles</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {data.applications.map((app) => (
                    <div key={app} className="flex items-start gap-3">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0" style={{ color: "var(--color-brand-accent)" }} />
                      <span className="font-body text-sm" style={{ color: "var(--color-text-body)" }}>{app}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ */}
              <div className="mt-10">
                <h2 className="font-display font-bold text-site-strong text-2xl mb-6 uppercase">Questions fréquentes</h2>
                <div className="flex flex-col gap-4">
                  {data.faq.map((item) => (
                    <div key={item.q} className="service-card p-6">
                      <h3 className="font-display font-bold text-site-strong text-lg mb-2">{item.q}</h3>
                      <p className="font-body text-sm leading-relaxed" style={{ color: "var(--color-text-muted)" }}>{item.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="flex flex-col gap-6">
              {/* Advantages */}
              <div className="service-card p-6">
                <h3 className="font-display font-bold text-site-strong text-xl mb-4 uppercase">Notre approche mobile</h3>
                <div className="flex flex-col gap-3">
                  {data.advantages.map((adv) => (
                    <div key={adv} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="mt-0.5 shrink-0" style={{ color: "var(--color-brand-accent)" }} />
                      <span className="font-body text-sm" style={{ color: "var(--color-text-muted)" }}>{adv}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Equipment */}
              <div className="service-card p-6">
                <h3 className="font-display font-bold text-site-strong text-xl mb-4 uppercase">Équipements utilisés</h3>
                <div className="flex flex-col gap-2">
                  {data.equipment.map((eq) => (
                    <div key={eq} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: "var(--color-brand-accent)" }} />
                      <span className="font-body text-sm" style={{ color: "var(--color-text-muted)" }}>{eq}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Norms */}
              <div className="service-card p-6">
                <h3 className="font-display font-bold text-site-strong text-xl mb-4 uppercase">Normes respectées</h3>
                <div className="flex flex-col gap-2">
                  {data.norms.map((n) => (
                    <div key={n} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: "var(--color-brand-accent)" }} />
                      <span className="font-body text-sm" style={{ color: "var(--color-text-muted)" }}>{n}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div
                className="p-6"
                style={{ backgroundColor: "var(--color-brand-accent)", borderRadius: "2px" }}
              >
                <h3 className="font-display font-bold text-site-strong text-xl mb-2 uppercase">Demander une soumission</h3>
                <p className="font-body text-sm text-site-strong mb-4 opacity-90">
                  Notre équipe est disponible 24/7 pour évaluer votre projet.
                </p>
                <Link href="/contact" className="block text-center font-body text-sm font-bold text-thermal bg-site-raised py-3 px-4 hover:bg-secondary transition-colors" style={{ borderRadius: "2px" }}>
                  Obtenir une soumission <ArrowRight size={14} className="inline ml-1" />
                </Link>
                <a href="tel:5147559817" className="flex items-center justify-center gap-2 mt-3 font-body text-sm font-semibold text-site-strong opacity-90 hover:opacity-100">
                  <Phone size={14} /> 514-755-9817
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
