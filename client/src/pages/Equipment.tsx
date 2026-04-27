/**
 * Equipment Overview Page — Solutions Traitement-Thermique Inc.
 */
import Layout from "@/components/Layout";
import { Link } from "wouter";
import { ArrowRight, Wrench, ShoppingCart } from "lucide-react";

export default function Equipment() {
  return (
    <Layout>
      <section className="py-20" style={{ backgroundColor: "var(--color-surface-alt)", borderBottom: "1px solid var(--color-border-strong)" }}>
        <div className="container">
          <div className="pretitle mb-3">Équipements</div>
          <h1 className="font-display font-bold text-site-strong mb-4" style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", lineHeight: 1.05 }}>
            LOCATION &amp;<br />
            <span style={{ color: "var(--color-brand-accent)" }}>VENTE D'ÉQUIPEMENTS</span>
          </h1>
          <p className="font-body text-lg max-w-2xl" style={{ color: "var(--color-text-muted)" }}>
            Que vous souhaitiez louer nos équipements pour gérer vos opérations en autonomie ou acquérir du matériel de traitement thermique, nous avons la solution.
          </p>
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: "var(--color-surface-base)" }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/equipements/location" className="service-card p-10 block no-underline group">
              <div className="mb-5" style={{ color: "var(--color-brand-accent)" }}><Wrench size={40} /></div>
              <h2 className="font-display font-bold text-site-strong text-3xl mb-3">Location d'équipement</h2>
              <p className="font-body text-base leading-relaxed mb-6" style={{ color: "var(--color-text-muted)" }}>
                Louez nos équipements de traitement thermique pour gérer vos opérations en autonomie. Consoles électriques, brûleurs gaz, éléments chauffants et plus.
              </p>
              <div className="flex items-center gap-2 font-body text-sm font-semibold uppercase tracking-wide" style={{ color: "var(--color-brand-accent)" }}>
                Voir les équipements disponibles <ArrowRight size={14} />
              </div>
            </Link>

            <Link href="/equipements/vente" className="service-card p-10 block no-underline group">
              <div className="mb-5" style={{ color: "var(--color-brand-accent)" }}><ShoppingCart size={40} /></div>
              <h2 className="font-display font-bold text-site-strong text-3xl mb-3">Vente d'équipements</h2>
              <p className="font-body text-base leading-relaxed mb-6" style={{ color: "var(--color-text-muted)" }}>
                Équipements de traitement thermique industriel à vendre. Catalogue en cours de mise à jour — contactez Louis pour les disponibilités actuelles.
              </p>
              <div className="flex items-center gap-2 font-body text-sm font-semibold uppercase tracking-wide" style={{ color: "var(--color-brand-accent)" }}>
                Voir le catalogue <ArrowRight size={14} />
              </div>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
