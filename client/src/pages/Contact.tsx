/**
 * Contact Page — Solutions Traitement-Thermique Inc.
 * Full submission form + contact info + addresses
 */
import Layout from "@/components/Layout";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

const serviceOptions = [
  "PWHT (Post Weld Heat Treatment)",
  "Préchauffage",
  "Stress relief / Détente des contraintes",
  "Revenu",
  "Normalisation",
  "Vieillissement",
  "Mise en solution",
  "Trempe à l'air",
  "Cuisson de bétons réfractaires",
  "Frettage à chaud (shrink fitting)",
  "Cuisson de peinture industrielle",
  "Cémentation à chaud",
  "Test de dureté sur chantier (Telebrineller / Alpha Dur)",
  "Instrumentation et contrôle qualité",
  "Levage lourd et gréage industriel",
  "Location d'équipement",
  "Vente d'équipement",
  "Autre / À préciser",
];

const delayOptions = [
  "Urgence — Intervention dans les 24 heures",
  "Cette semaine",
  "Ce mois-ci",
  "Projet planifié",
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    nom: "",
    entreprise: "",
    telephone: "",
    courriel: "",
    service: "",
    localisation: "",
    delai: "",
    description: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to a backend endpoint
    setSubmitted(true);
  };

  const inputStyle = {
    backgroundColor: "var(--color-surface-alt)",
    border: "1px solid var(--color-border-strong)",
    color: "var(--color-text-strong)",
    borderRadius: "2px",
    padding: "0.75rem 1rem",
    width: "100%",
    fontFamily: "'IBM Plex Sans', sans-serif",
    fontSize: "0.875rem",
    outline: "none",
    transition: "border-color 0.2s ease",
  };

  const labelStyle = {
    fontFamily: "'IBM Plex Sans', sans-serif",
    fontSize: "0.75rem",
    fontWeight: 600,
    letterSpacing: "0.05em",
    textTransform: "uppercase" as const,
    color: "var(--color-text-muted)",
    display: "block",
    marginBottom: "0.5rem",
  };

  return (
    <Layout>
      {/* Emergency banner */}
      <div style={{ backgroundColor: "var(--color-brand-accent)" }} className="py-4">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-site-raised animate-pulse" />
            <span className="font-display font-bold text-site-strong text-lg tracking-wide uppercase">
              Urgence 24/7 — Appelez directement
            </span>
          </div>
          <a
            href="tel:5147559817"
            className="flex items-center gap-2 font-display font-bold text-site-strong text-2xl tracking-wide hover:opacity-80 transition-opacity"
          >
            <Phone size={22} />
            514-755-9817
          </a>
        </div>
      </div>

      {/* Hero */}
      <section className="py-16" style={{ backgroundColor: "var(--color-surface-alt)", borderBottom: "1px solid var(--color-border-strong)" }}>
        <div className="container">
          <div className="pretitle mb-3">Contact</div>
          <h1 className="font-display font-bold text-site-strong mb-4" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", lineHeight: 1.05 }}>
            DEMANDEZ UNE<br />
            <span style={{ color: "var(--color-brand-accent)" }}>SOUMISSION RAPIDE</span>
          </h1>
          <p className="font-body text-lg max-w-2xl" style={{ color: "var(--color-text-muted)" }}>
            Remplissez le formulaire ci-dessous et notre équipe vous contactera dans les plus brefs délais. Pour les urgences, appelez directement le 514-755-9817.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-16" style={{ backgroundColor: "var(--color-surface-base)" }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div
                  className="p-10 text-center"
                  style={{ backgroundColor: "var(--color-surface-alt)", border: "1px solid var(--color-border-strong)", borderRadius: "2px" }}
                >
                  <CheckCircle2 size={48} className="mx-auto mb-4" style={{ color: "var(--color-brand-accent)" }} />
                  <h2 className="font-display font-bold text-site-strong text-3xl mb-3">Demande envoyée !</h2>
                  <p className="font-body text-base" style={{ color: "var(--color-text-muted)" }}>
                    Merci pour votre demande. Notre équipe vous contactera dans les plus brefs délais. Pour les urgences, appelez le{" "}
                    <a href="tel:5147559817" className="font-semibold" style={{ color: "var(--color-brand-accent)" }}>514-755-9817</a>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div
                    className="p-8"
                    style={{ backgroundColor: "var(--color-surface-alt)", border: "1px solid var(--color-border-strong)", borderRadius: "2px" }}
                  >
                    <h2 className="font-display font-bold text-site-strong text-2xl mb-6 uppercase">Formulaire de soumission</h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                      <div>
                        <label style={labelStyle}>Nom complet *</label>
                        <input
                          type="text"
                          name="nom"
                          required
                          value={form.nom}
                          onChange={handleChange}
                          placeholder="Jean Tremblay"
                          style={inputStyle}
                          onFocus={(e) => (e.target.style.borderColor = "var(--color-brand-accent)")}
                          onBlur={(e) => (e.target.style.borderColor = "var(--color-border-strong)")}
                        />
                      </div>
                      <div>
                        <label style={labelStyle}>Entreprise *</label>
                        <input
                          type="text"
                          name="entreprise"
                          required
                          value={form.entreprise}
                          onChange={handleChange}
                          placeholder="Nom de votre entreprise"
                          style={inputStyle}
                          onFocus={(e) => (e.target.style.borderColor = "var(--color-brand-accent)")}
                          onBlur={(e) => (e.target.style.borderColor = "var(--color-border-strong)")}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                      <div>
                        <label style={labelStyle}>Téléphone *</label>
                        <input
                          type="tel"
                          name="telephone"
                          required
                          value={form.telephone}
                          onChange={handleChange}
                          placeholder="514-555-0000"
                          style={inputStyle}
                          onFocus={(e) => (e.target.style.borderColor = "var(--color-brand-accent)")}
                          onBlur={(e) => (e.target.style.borderColor = "var(--color-border-strong)")}
                        />
                      </div>
                      <div>
                        <label style={labelStyle}>Courriel *</label>
                        <input
                          type="email"
                          name="courriel"
                          required
                          value={form.courriel}
                          onChange={handleChange}
                          placeholder="vous@entreprise.com"
                          style={inputStyle}
                          onFocus={(e) => (e.target.style.borderColor = "var(--color-brand-accent)")}
                          onBlur={(e) => (e.target.style.borderColor = "var(--color-border-strong)")}
                        />
                      </div>
                    </div>

                    <div className="mb-5">
                      <label style={labelStyle}>Type de service recherché</label>
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        style={{ ...inputStyle, appearance: "none" as const }}
                        onFocus={(e) => (e.target.style.borderColor = "var(--color-brand-accent)")}
                        onBlur={(e) => (e.target.style.borderColor = "var(--color-border-strong)")}
                      >
                        <option value="">— Sélectionnez un service —</option>
                        {serviceOptions.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                      <div>
                        <label style={labelStyle}>Localisation du chantier</label>
                        <input
                          type="text"
                          name="localisation"
                          value={form.localisation}
                          onChange={handleChange}
                          placeholder="Ville, Province"
                          style={inputStyle}
                          onFocus={(e) => (e.target.style.borderColor = "var(--color-brand-accent)")}
                          onBlur={(e) => (e.target.style.borderColor = "var(--color-border-strong)")}
                        />
                      </div>
                      <div>
                        <label style={labelStyle}>Délai souhaité</label>
                        <select
                          name="delai"
                          value={form.delai}
                          onChange={handleChange}
                          style={{ ...inputStyle, appearance: "none" as const }}
                          onFocus={(e) => (e.target.style.borderColor = "var(--color-brand-accent)")}
                          onBlur={(e) => (e.target.style.borderColor = "var(--color-border-strong)")}
                        >
                          <option value="">— Sélectionnez un délai —</option>
                          {delayOptions.map((d) => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="mb-6">
                      <label style={labelStyle}>Description du projet</label>
                      <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Décrivez votre projet, les pièces concernées, les normes applicables, toute information pertinente..."
                        style={{ ...inputStyle, resize: "vertical" as const }}
                        onFocus={(e) => (e.target.style.borderColor = "var(--color-brand-accent)")}
                        onBlur={(e) => (e.target.style.borderColor = "var(--color-border-strong)")}
                      />
                    </div>

                    <button type="submit" className="btn-primary w-full justify-center text-sm">
                      <Send size={16} /> Envoyer ma demande
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Contact sidebar */}
            <div className="flex flex-col gap-5">
              {/* Direct contacts */}
              <div className="service-card p-6">
                <h3 className="font-display font-bold text-site-strong text-xl mb-5 uppercase">Coordonnées directes</h3>
                <div className="flex flex-col gap-4">
                  <a href="tel:5147559817" className="flex items-start gap-3 no-underline group">
                    <Phone size={18} className="mt-0.5 shrink-0" style={{ color: "var(--color-brand-accent)" }} />
                    <div>
                      <div className="font-body text-xs font-semibold uppercase tracking-wide mb-0.5" style={{ color: "var(--color-text-muted)" }}>Téléphone principal</div>
                      <div className="font-display font-bold text-site-strong text-xl group-hover:text-thermal transition-colors">514-755-9817</div>
                    </div>
                  </a>

                  <div style={{ borderTop: "1px solid var(--color-border-strong)" }} className="pt-4">
                    <div className="font-body text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: "var(--color-text-muted)" }}>Courriels</div>
                    <div className="flex flex-col gap-3">
                      <a href="mailto:info@solutionstraitement-thermique.ca" className="flex items-start gap-2 no-underline group">
                        <Mail size={14} className="mt-0.5 shrink-0" style={{ color: "var(--color-brand-accent)" }} />
                        <div>
                          <div className="font-body text-xs" style={{ color: "var(--color-text-muted)" }}>Général</div>
                          <div className="font-body text-xs font-medium group-hover:text-thermal transition-colors break-all" style={{ color: "var(--color-text-strong)" }}>info@solutionstraitement-thermique.ca</div>
                        </div>
                      </a>
                      <a href="mailto:Guillaume@solutionstraitement-thermique.ca" className="flex items-start gap-2 no-underline group">
                        <Mail size={14} className="mt-0.5 shrink-0" style={{ color: "var(--color-brand-accent)" }} />
                        <div>
                          <div className="font-body text-xs" style={{ color: "var(--color-text-muted)" }}>Guillaume (Direction)</div>
                          <div className="font-body text-xs font-medium group-hover:text-thermal transition-colors break-all" style={{ color: "var(--color-text-strong)" }}>Guillaume@solutionstraitement-thermique.ca</div>
                        </div>
                      </a>
                      <a href="mailto:Louis@solutionstraitement-thermique.ca" className="flex items-start gap-2 no-underline group">
                        <Mail size={14} className="mt-0.5 shrink-0" style={{ color: "var(--color-brand-accent)" }} />
                        <div>
                          <div className="font-body text-xs" style={{ color: "var(--color-text-muted)" }}>Louis (Commercial)</div>
                          <div className="font-body text-xs font-medium group-hover:text-thermal transition-colors break-all" style={{ color: "var(--color-text-strong)" }}>Louis@solutionstraitement-thermique.ca</div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Addresses */}
              <div className="service-card p-6">
                <h3 className="font-display font-bold text-site-strong text-xl mb-5 uppercase">Adresses</h3>
                <div className="flex flex-col gap-5">
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="mt-0.5 shrink-0" style={{ color: "var(--color-brand-accent)" }} />
                    <div>
                      <div className="font-body text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "var(--color-text-muted)" }}>Trois-Rivières</div>
                      <div className="font-body text-sm" style={{ color: "var(--color-text-strong)" }}>
                        1-300 Boulevard J. Réal Desrosiers<br />
                        Trois-Rivières, QC, G8V 2R9
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="mt-0.5 shrink-0" style={{ color: "var(--color-brand-accent)" }} />
                    <div>
                      <div className="font-body text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "var(--color-text-muted)" }}>Yamachiche</div>
                      <div className="font-body text-sm" style={{ color: "var(--color-text-strong)" }}>
                        131 Desaulniers<br />
                        Yamachiche, QC, G0X 3L0
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Availability */}
              <div className="service-card p-6">
                <h3 className="font-display font-bold text-site-strong text-xl mb-4 uppercase">Disponibilité</h3>
                <div className="flex flex-col gap-3">
                  {[
                    { icon: <Clock size={16} />, label: "Disponibilité", value: "24/7 — 365 jours/an" },
                    { icon: <CheckCircle2 size={16} />, label: "Délai d'intervention", value: "8 heures" },
                    { icon: <CheckCircle2 size={16} />, label: "Travail continu", value: "Jusqu'à 40 heures" },
                    { icon: <MapPin size={16} />, label: "Zones desservies", value: "Québec & Ontario" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <span style={{ color: "var(--color-brand-accent)" }}>{item.icon}</span>
                      <div>
                        <div className="font-body text-xs" style={{ color: "var(--color-text-muted)" }}>{item.label}</div>
                        <div className="font-body text-sm font-semibold" style={{ color: "var(--color-text-strong)" }}>{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map section */}
      <section className="py-16" style={{ backgroundColor: "var(--color-surface-alt)", borderTop: "1px solid var(--color-border-strong)" }}>
        <div className="container">
          <div className="pretitle mb-3">Zones desservies</div>
          <h2 className="section-title mb-8">
            Québec &amp; Ontario —<br />
            <span style={{ color: "var(--color-brand-accent)" }}>Partout sur votre chantier</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              className="overflow-hidden"
              style={{ borderRadius: "2px", border: "1px solid var(--color-border-strong)", height: "300px" }}
            >
              <iframe
                title="Trois-Rivières"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2758.123456789!2d-72.5423!3d46.3432!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cc8a1a1a1a1a1a1%3A0x1234567890abcdef!2s1-300+Boul.+J.+R%C3%A9al+Desrosiers%2C+Trois-Rivi%C3%A8res%2C+QC!5e0!3m2!1sfr!2sca!4v1234567890"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div
              className="overflow-hidden"
              style={{ borderRadius: "2px", border: "1px solid var(--color-border-strong)", height: "300px" }}
            >
              <iframe
                title="Yamachiche"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2758.123456789!2d-72.8234!3d46.2567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cc8a1a1a1a1a1a1%3A0x1234567890abcdef!2s131+Desaulniers%2C+Yamachiche%2C+QC!5e0!3m2!1sfr!2sca!4v1234567890"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <p className="font-body text-sm mt-4 text-center" style={{ color: "var(--color-text-muted)" }}>
            Nous intervenons partout au Québec et en Ontario. Notre service est 100% mobile.
          </p>
        </div>
      </section>
    </Layout>
  );
}
