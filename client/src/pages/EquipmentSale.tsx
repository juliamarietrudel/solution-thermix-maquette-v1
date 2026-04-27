/**
 * Equipment Sale Page — Solutions Traitement-Thermique Inc.
 * Placeholder structured template — content to be added by client
 */
import Layout from "@/components/Layout";
import { siteImages } from "@/lib/siteImages";
import { Link } from "wouter";
import { ArrowRight, Phone, Mail, ShoppingCart, Filter } from "lucide-react";
import { useState } from "react";

const categories = ["Tous", "Consoles électriques", "Brûleurs gaz", "Éléments chauffants", "Contrôle & mesure", "Isolation"];

// Placeholder products — to be replaced with real content from client
const placeholderProducts = [
  { id: 1, category: "Consoles électriques", title: "Console électrique multi-zones", desc: "[Description à fournir par le client]", specs: [], image: siteImages.controlCases },
  { id: 2, category: "Brûleurs gaz", title: "Brûleur gaz haute vélocité", desc: "[Description à fournir par le client]", specs: [], image: siteImages.combustionChamber },
  { id: 3, category: "Éléments chauffants", title: "Éléments chauffants flexibles", desc: "[Description à fournir par le client]", specs: [], image: siteImages.heatTreatmentVessel },
  { id: 4, category: "Contrôle & mesure", title: "Système de contrôle de température", desc: "[Description à fournir par le client]", specs: [], image: siteImages.controlCasesAlt },
  { id: 5, category: "Isolation", title: "Couvertures d'isolation thermique", desc: "[Description à fournir par le client]", specs: [], image: siteImages.refractoryCuringAlt },
  { id: 6, category: "Consoles électriques", title: "Console électrique portable", desc: "[Description à fournir par le client]", specs: [], image: siteImages.equipmentFleet },
];

export default function EquipmentSale() {
  const [activeCategory, setActiveCategory] = useState("Tous");

  const filtered = activeCategory === "Tous"
    ? placeholderProducts
    : placeholderProducts.filter((p) => p.category === activeCategory);

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20" style={{ backgroundColor: "var(--color-surface-alt)", borderBottom: "1px solid var(--color-border-strong)" }}>
        <div className="container">
          <div className="pretitle mb-3">Équipements</div>
          <h1 className="font-display font-bold text-site-strong mb-4" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", lineHeight: 1.05 }}>
            ÉQUIPEMENTS<br />
            <span style={{ color: "var(--color-brand-accent)" }}>À VENDRE</span>
          </h1>
          <p className="font-body text-lg max-w-2xl" style={{ color: "var(--color-text-muted)" }}>
            Équipements de traitement thermique industriel disponibles à la vente. Catalogue en cours de mise à jour — contactez Louis pour les disponibilités et les prix actuels.
          </p>

          {/* Notice */}
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="py-16" style={{ backgroundColor: "var(--color-surface-base)" }}>
        <div className="container">
          {/* Category filters */}
          <div className="flex items-center gap-2 mb-8 flex-wrap">
            <Filter size={16} style={{ color: "var(--color-text-muted)" }} />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="font-body text-sm px-4 py-2 transition-all"
                style={{
                  backgroundColor: activeCategory === cat ? "var(--color-brand-accent)" : "transparent",
                  color: activeCategory === cat ? "var(--color-on-accent)" : "var(--color-text-muted)",
                  border: `1px solid ${activeCategory === cat ? "var(--color-brand-accent)" : "var(--color-border-strong)"}`,
                  borderRadius: "2px",
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="flex flex-col overflow-hidden"
                style={{ backgroundColor: "var(--color-surface-alt)", border: "1px solid var(--color-border-strong)", borderRadius: "2px" }}
              >
                {/* Product image */}
                <div
                  className="w-full overflow-hidden"
                  style={{ aspectRatio: "16/10", borderBottom: "1px solid var(--color-border-strong)" }}
                >
                  <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <div
                    className="inline-block mb-2 px-2 py-0.5 font-body text-xs"
                    style={{ backgroundColor: "var(--color-surface-contrast)", border: "1px solid var(--color-border-strong)", color: "var(--color-text-muted)", borderRadius: "2px" }}
                  >
                    {product.category}
                  </div>
                  <h3 className="font-display font-bold text-site-strong text-xl mb-2">{product.title}</h3>
                  <p className="font-body text-sm leading-relaxed mb-3 flex-1 italic" style={{ color: "var(--color-text-muted)" }}>
                    {product.desc}
                  </p>

                  {/* Specs placeholder */}
                  <div className="mb-4 p-3" style={{ backgroundColor: "var(--color-surface-base)", borderRadius: "2px" }}>
                    <p className="font-body text-xs italic" style={{ color: "var(--color-border-strong)" }}>
                      [Fiche technique à compléter — spécifications à fournir par le client]
                    </p>
                  </div>

                  <Link href="/contact" className="btn-primary text-xs justify-center">
                    <ShoppingCart size={14} /> Demander une soumission
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Louis */}
      <section className="py-16" style={{ backgroundColor: "var(--color-surface-alt)", borderTop: "1px solid var(--color-border-strong)" }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="pretitle mb-3">Contact vente</div>
              <h2 className="section-title mb-4">
                Contactez Louis pour<br />
                <span style={{ color: "var(--color-brand-accent)" }}>la vente d'équipements</span>
              </h2>
              <p className="font-body text-base leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
                Louis est votre point de contact dédié pour toutes les questions relatives à la vente d'équipements. Il vous accompagnera dans le choix des équipements adaptés à vos besoins et vous fournira un devis personnalisé.
              </p>
            </div>

            <div className="service-card p-8">
              <div className="flex items-center gap-4 mb-6">
                <div
                  className="w-14 h-14 flex items-center justify-center font-display font-bold text-site-strong text-xl"
                  style={{ backgroundColor: "var(--color-brand-accent)", borderRadius: "2px" }}
                >
                  L
                </div>
                <div>
                  <div className="font-display font-bold text-site-strong text-2xl">Louis</div>
                  <div className="font-body text-sm" style={{ color: "var(--color-brand-accent)" }}>Représentant commercial — Vente d'équipements</div>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <a href="mailto:Louis@solutionstraitement-thermique.ca" className="flex items-center gap-3 font-body text-sm no-underline hover:opacity-80 transition-opacity" style={{ color: "var(--color-text-muted)" }}>
                  <Mail size={16} style={{ color: "var(--color-brand-accent)" }} />
                  Louis@solutionstraitement-thermique.ca
                </a>
                <a href="tel:5147559817" className="flex items-center gap-3 font-body text-sm no-underline hover:opacity-80 transition-opacity" style={{ color: "var(--color-text-muted)" }}>
                  <Phone size={16} style={{ color: "var(--color-brand-accent)" }} />
                  514-755-9817
                </a>
              </div>
              <Link href="/contact" className="btn-primary mt-6 w-full justify-center text-sm">
                Envoyer une demande <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
