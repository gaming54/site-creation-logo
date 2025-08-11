import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, PenTool, Contact, CreditCard, Sparkles, ChevronRight, CheckCircle2, Mail, Phone, Instagram, Facebook, Star } from "lucide-react";

// =============================
// ⚙️ Configuration rapide
// Modifiez ces variables pour personnaliser votre boutique
// =============================
const CONFIG = {
  brand: "Studio Logo & Carte",
  baseline: "Identité visuelle premium pour créateurs d'entreprise",
  email: "contact@votrestudio.com",
  phone: "+33 6 12 34 56 78",
  socials: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
  },
  // Placez ici vos liens Stripe Checkout ou Paypal
  paymentLinks: {
    logoEssentiel: "#", // ex: https://buy.stripe.com/... 
    logoPro: "#",
    carteVisite: "#",
  },
};

// =============================
// 🧩 Composants utilitaires
// =============================
const Container = ({ children, className = "" }) => (
  <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

const SectionTitle = ({ kicker, title, subtitle }) => (
  <div className="text-center mb-10">
    {kicker && (
      <span className="inline-block text-xs font-semibold tracking-widest uppercase bg-black/5 rounded-full px-3 py-1 mb-3">
        {kicker}
      </span>
    )}
    <h2 className="text-3xl md:text-4xl font-bold leading-tight">
      {title}
    </h2>
    {subtitle && (
      <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">{subtitle}</p>
    )}
  </div>
);

const Badge = ({ children }) => (
  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100">
    <CheckCircle2 className="w-3.5 h-3.5" /> {children}
  </span>
);

const Feature = ({ icon: Icon, title, desc }) => (
  <div className="p-5 rounded-2xl bg-white/60 backdrop-blur shadow-sm border border-black/5">
    <div className="w-11 h-11 rounded-xl bg-black text-white grid place-items-center mb-4">
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="font-semibold text-lg">{title}</h3>
    <p className="text-muted-foreground mt-1.5 text-sm">{desc}</p>
  </div>
);

const PriceCard = ({ title, price, period, features, cta, popular }) => (
  <div className={`relative flex flex-col rounded-2xl border shadow-sm overflow-hidden ${popular ? "border-black shadow-lg" : "border-black/10"}`}>
    {popular && (
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black text-white text-xs font-semibold px-3 py-1 rounded-full">
        Populaire
      </div>
    )}
    <div className="p-6 bg-white">
      <h3 className="text-lg font-semibold mb-1">{title}</h3>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-bold">{price}</span>
        <span className="text-muted-foreground">/{period}</span>
      </div>
      <ul className="mt-4 space-y-2 text-sm">
        {features.map((f, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 mt-0.5" />
            <span className="text-muted-foreground">{f}</span>
          </li>
        ))}
      </ul>
    </div>
    <div className="p-6 pt-0 mt-auto">
      <a href={cta.href} target={cta.href.startsWith("http") ? "_blank" : undefined} className="group inline-flex items-center justify-center w-full rounded-xl bg-black text-white px-4 py-2.5 font-medium hover:opacity-90">
        {cta.label}
        <ChevronRight className="w-4 h-4 ml-1 transition -translate-x-0 group-hover:translate-x-0.5" />
      </a>
    </div>
  </div>
);

const Testimonial = ({ name, role, quote }) => (
  <div className="p-6 rounded-2xl bg-white/60 backdrop-blur shadow-sm border border-black/5">
    <div className="flex items-center gap-1 text-amber-500 mb-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-current" />
      ))}
    </div>
    <p className="text-sm text-muted-foreground">“{quote}”</p>
    <div className="mt-4 text-sm font-medium">{name}</div>
    <div className="text-xs text-muted-foreground">{role}</div>
  </div>
);

// =============================
// 🏪 Page principale
// =============================
export default function BoutiqueLogoCarte() {
  const [form, setForm] = useState({ nom: "", email: "", message: "" });
  const mailto = useMemo(() => {
    const subject = encodeURIComponent("Demande de devis – " + CONFIG.brand);
    const body = encodeURIComponent(`Bonjour,\n\nJe souhaite commander un service.\n\nNom: ${form.nom}\nEmail: ${form.email}\n\nMessage:\n${form.message}\n\nMerci !`);
    return `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
  }, [form]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-black/5">
        <Container className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2 font-semibold">
            <div className="w-8 h-8 rounded-xl bg-black text-white grid place-items-center">
              <PenTool className="w-4 h-4" />
            </div>
            <span>{CONFIG.brand}</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#services" className="hover:opacity-70">Services</a>
            <a href="#packs" className="hover:opacity-70">Tarifs</a>
            <a href="#portfolio" className="hover:opacity-70">Portfolio</a>
            <a href="#process" className="hover:opacity-70">Process</a>
            <a href="#faq" className="hover:opacity-70">FAQ</a>
            <a href="#contact" className="hover:opacity-70">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="#packs" className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-black text-white px-4 py-2 text-sm font-medium hover:opacity-90">
              <ShoppingCart className="w-4 h-4" /> Commander
            </a>
          </div>
        </Container>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <Container className="py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <Badge>100% sur-mesure</Badge>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight mt-4">
                Logos mémorables & cartes de visite qui donnent confiance
              </h1>
              <p className="text-muted-foreground mt-4 max-w-xl">
                {CONFIG.baseline}. Nous créons une identité claire, élégante et prête à vendre – livrables pro, droits d'utilisation inclus.
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                <a href="#packs" className="inline-flex items-center gap-2 rounded-xl bg-black text-white px-5 py-3 font-medium">
                  Voir les packs <ChevronRight className="w-4 h-4" />
                </a>
                <a href="#portfolio" className="inline-flex items-center gap-2 rounded-xl bg-white border border-black/10 px-5 py-3 font-medium">
                  Portfolio
                </a>
              </div>
              <div className="flex items-center gap-4 mt-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2"><Sparkles className="w-4 h-4" /> Délai moyen : 3–5 jours</div>
                <div className="flex items-center gap-2"><CreditCard className="w-4 h-4" /> Paiement sécurisé</div>
              </div>
            </div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative">
              <div className="aspect-[4/3] rounded-3xl bg-white shadow-xl border border-black/5 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1200&auto=format&fit=crop" alt="Mockups logo et cartes de visite" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-black rounded-3xl rotate-6 shadow-2xl hidden md:block" />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-black rounded-3xl -rotate-6 shadow-2xl hidden md:block" />
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Services */}
      <section id="services" className="py-16 md:py-24">
        <Container>
          <SectionTitle kicker="Services" title="Ce que nous faisons" subtitle="Des offres simples et efficaces pour lancer votre marque rapidement." />
          <div className="grid md:grid-cols-3 gap-6">
            <Feature icon={PenTool} title="Création de logo" desc="3 pistes créatives, 2 allers-retours, livraison fichiers .SVG, .PNG, .PDF, charte express." />
            <Feature icon={CreditCard} title="Design carte de visite" desc="Recto/verso, préparation à l'impression, maquette réaliste, fichier prêt-impression." />
            <Feature icon={Contact} title="Conseil identité" desc="Accompagnement naming, couleurs & typographies, guide d'utilisation rapide." />
          </div>
        </Container>
      </section>

      {/* Pricing */}
      <section id="packs" className="py-16 md:py-24 bg-white border-y border-black/5">
        <Container>
          <SectionTitle kicker="Tarifs" title="Des packs clairs, sans surprise" subtitle="Facturation simple et sécurisée. Possibilité de paiement en 2x sur demande." />
          <div className="grid md:grid-cols-3 gap-6">
            <PriceCard
              title="Logo Essentiel"
              price="249€"
              period="projet"
              features={[
                "1 piste + 1 révision",
                "Pack fichiers (SVG/PNG/PDF)",
                "Guide d'utilisation (1 page)",
                "Délai 3–5 jours",
              ]}
              cta={{ label: "Commander", href: CONFIG.paymentLinks.logoEssentiel }}
            />
            <PriceCard
              title="Logo Pro"
              price="449€"
              period="projet"
              features={[
                "3 pistes + 2 révisions",
                "Charte logo express (3–5 pages)",
                "Fichiers source inclus",
                "Délai 5–7 jours",
              ]}
              cta={{ label: "Commander", href: CONFIG.paymentLinks.logoPro }}
              popular
            />
            <PriceCard
              title="Carte de visite"
              price="99€"
              period="lot de 1 design"
              features={[
                "Recto/verso personnalisé",
                "Prêt pour imprimeur",
                "Maquette 3D réaliste",
                "Livraison 48–72h",
              ]}
              cta={{ label: "Commander", href: CONFIG.paymentLinks.carteVisite }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-4 text-center">* Les prix n'incluent pas l'impression physique des cartes.</p>
        </Container>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="py-16 md:py-24">
        <Container>
          <SectionTitle kicker="Portfolio" title="Quelques réalisations" subtitle="Un aperçu de la qualité et de la diversité de nos styles." />
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {["photo-1545239351-1141bd82e8a6","photo-1520975916090-3105956dac38","photo-1529336953121-ad5a0d43d0f2","photo-1535713875002-d1d0cf377fde","photo-1521747116042-5a810fda9664","photo-1515378791036-0648a3ef77b2"].map((id, i) => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden border border-black/5 bg-white shadow-sm">
                <img src={`https://images.unsplash.com/${id}?q=80&w=1200&auto=format&fit=crop`} alt="Projet design" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section id="process" className="py-16 md:py-24 bg-white border-y border-black/5">
        <Container>
          <SectionTitle kicker="Process" title="Comment ça se passe ?" subtitle="Un parcours simple et transparent pour avancer vite." />
          <ol className="grid md:grid-cols-4 gap-6 list-none counter-reset-step">
            {[
              { t: "Brief", d: "On définit vos objectifs, goûts et contraintes." },
              { t: "Création", d: "Explorations visuelles et premières pistes." },
              { t: "Affinage", d: "Allers-retours jusqu'à validation finale." },
              { t: "Livraison", d: "Fichiers optimisés + mini-guide d'usage." },
            ].map((s, i) => (
              <li key={i} className="p-5 rounded-2xl bg-white/60 backdrop-blur shadow-sm border border-black/5">
                <div className="w-10 h-10 rounded-xl bg-black text-white grid place-items-center mb-3 font-semibold">{i + 1}</div>
                <div className="font-semibold">{s.t}</div>
                <div className="text-sm text-muted-foreground mt-1">{s.d}</div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Avis clients */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionTitle kicker="Avis" title="Ils nous font confiance" />
          <div className="grid md:grid-cols-3 gap-6">
            <Testimonial name="Lina D." role="Créatrice – beauté" quote="Super accompagnement, résultat pro et rapide. Mon logo fait l'unanimité !" />
            <Testimonial name="Adam R." role="Consultant" quote="Méthode claire, identité cohérente. Les cartes de visite sont top." />
            <Testimonial name="Nora S." role="Boutique artisanale" quote="Excellent rapport qualité/prix. Fichiers impeccables pour l'imprimeur." />
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 md:py-24 bg-white border-y border-black/5">
        <Container>
          <SectionTitle kicker="FAQ" title="Questions fréquentes" />
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { q: "Combien d'allers-retours sont inclus ?", a: "Selon le pack choisi (1 à 2 révisions). Des retouches supplémentaires sont possibles sur devis." },
              { q: "Puis-je obtenir les fichiers source ?", a: "Oui, inclus dans le pack Logo Pro. En option pour Logo Essentiel." },
              { q: "Faites-vous l'impression des cartes ?", a: "Nous livrons des fichiers prêts-impression et pouvons recommander un imprimeur partenaire." },
              { q: "Quels délais ?", a: "Logo Essentiel 3–5 jours, Logo Pro 5–7 jours, carte de visite 48–72h, selon réactivité." },
            ].map((item, i) => (
              <div key={i} className="p-5 rounded-2xl bg-white/60 backdrop-blur shadow-sm border border-black/5">
                <div className="font-medium">{item.q}</div>
                <div className="text-sm text-muted-foreground mt-1.5">{item.a}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 md:py-24">
        <Container>
          <SectionTitle kicker="Contact" title="Parlons de votre projet" subtitle="Un besoin précis ? Demandez un devis gratuit en 24h." />
          <div className="grid md:grid-cols-5 gap-6">
            <div className="md:col-span-3 p-6 rounded-2xl bg-white shadow-sm border border-black/5">
              <form onSubmit={(e)=>{e.preventDefault(); window.location.href = mailto;}} className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Nom</label>
                  <input value={form.nom} onChange={(e)=>setForm({...form, nom:e.target.value})} placeholder="Votre nom" className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black/20" />
                </div>
                <div>
                  <label className="text-sm font-medium">Email</label>
                  <input type="email" value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} placeholder="vous@exemple.com" className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black/20" />
                </div>
                <div>
                  <label className="text-sm font-medium">Message</label>
                  <textarea value={form.message} onChange={(e)=>setForm({...form, message:e.target.value})} placeholder="Parlez-nous de votre entreprise, vos inspirations, vos besoins…" rows={5} className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black/20" />
                </div>
                <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-black text-white px-5 py-3 font-medium">
                  <Mail className="w-4 h-4" /> Envoyer la demande
                </button>
              </form>
            </div>
            <div className="md:col-span-2 p-6 rounded-2xl bg-white shadow-sm border border-black/5">
              <div className="flex items-center gap-2 text-sm"><Mail className="w-4 h-4" /> {CONFIG.email}</div>
              <div className="flex items-center gap-2 text-sm mt-2"><Phone className="w-4 h-4" /> {CONFIG.phone}</div>
              <div className="flex items-center gap-3 mt-4">
                <a href={CONFIG.socials.instagram} className="inline-flex items-center gap-2 text-sm hover:opacity-70"><Instagram className="w-4 h-4" /> Instagram</a>
                <a href={CONFIG.socials.facebook} className="inline-flex items-center gap-2 text-sm hover:opacity-70"><Facebook className="w-4 h-4" /> Facebook</a>
              </div>
              <div className="mt-6 p-4 rounded-xl bg-emerald-50 text-emerald-800 text-sm border border-emerald-100">
                <b>Tip :</b> remplacez les liens de paiement dans <code>CONFIG.paymentLinks</code> par vos URL Stripe/PayPal, et les réseaux sociaux par vos profils.
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-black/5 bg-white">
        <Container className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2 font-semibold">
            <div className="w-7 h-7 rounded-lg bg-black text-white grid place-items-center">
              <PenTool className="w-4 h-4" />
            </div>
            <span>{CONFIG.brand}</span>
          </div>
          <div className="text-muted-foreground">© {new Date().getFullYear()} — Tous droits réservés.</div>
          <div className="flex items-center gap-3">
            <a href="#faq" className="hover:opacity-70">Conditions</a>
            <span>·</span>
            <a href="#contact" className="hover:opacity-70">Support</a>
          </div>
        </Container>
      </footer>
    </div>
  );
}
