import { useState, useEffect, useRef } from "react";

const translations = {
  fr: {
    nav: { home: "Accueil", catalog: "Catalogue", simulator: "Simulateur", testimonials: "Témoignages", contact: "Contact" },
    hero: {
      title: "Importez votre véhicule en toute sécurité",
      subtitle: "La 1ère plateforme d'importation automobile sécurisée du Burkina Faso",
      cta: "Voir les véhicules",
      cta2: "Simuler un coût"
    },
    features: {
      title: "Pourquoi BF Auto Market ?",
      items: [
        { icon: "🔍", title: "Large catalogue vérifié", desc: "Des milliers d'annonces sélectionnées et vérifiées par nos experts à travers l'Europe, l'Asie et l'Amérique" },
        { icon: "🛡️", title: "Sécurité maximale", desc: "Paiement escrow, vérification VIN, inspection 270 points, garantie 7 jours" },
        { icon: "💰", title: "Coût transparent", desc: "Prix véhicule + transport + douane 20% + TVA 18% + transit = zéro surprise" },
        { icon: "🚚", title: "Transitaires certifiés", desc: "Partenaires vérifiés avec historique de livraisons et avis clients" },
        { icon: "📱", title: "Suivi GPS en temps réel", desc: "Suivez votre véhicule depuis l'Europe jusqu'à Ouagadougou" },
        { icon: "🤖", title: "Assistance IA", desc: "Notre assistant intelligent vous guide de A à Z dans votre achat" }
      ]
    },
    catalog: {
      title: "Catalogue Véhicules",
      subtitle: "Trouvez le véhicule parfait parmi nos annonces vérifiées",
      search: "Rechercher une marque, un modèle...",
      filter: "Filtrer",
      all: "Tous",
      price: "Prix total estimé",
      year: "Année",
      km: "Kilométrage",
      fuel: "Carburant",
      details: "Voir détails",
      from: "Depuis",
      delivery: "Livraison ~45 jours"
    },
    simulator: {
      title: "Simulateur de Coût d'Importation",
      subtitle: "Calculez le coût total de votre importation, sans surprise",
      vehiclePrice: "Prix du véhicule (EUR)",
      origin: "Pays d'origine",
      vehicleType: "Type de véhicule",
      transport: "Transport maritime",
      customs: "Droits de douane (20%)",
      tva: "TVA (18%)",
      transit: "Transit local",
      insurance: "Assurance transport",
      commission: "Commission BF Auto Market",
      total: "COÛT TOTAL ESTIMÉ",
      calculate: "Calculer",
      disclaimer: "* Estimation indicative. Le coût final peut varier selon le véhicule exact et les conditions du marché."
    },
    testimonials: {
      title: "Ils nous font confiance",
      subtitle: "Découvrez les témoignages de nos clients satisfaits"
    },
    howItWorks: {
      title: "Comment ça marche ?",
      steps: [
        { num: "01", title: "Choisissez", desc: "Parcourez notre catalogue ou dites-nous ce que vous cherchez" },
        { num: "02", title: "Simulez", desc: "Obtenez le coût total transparent de votre importation" },
        { num: "03", title: "Sécurisez", desc: "Paiement escrow — votre argent est protégé jusqu'à la livraison" },
        { num: "04", title: "Recevez", desc: "Votre véhicule livré à Ouagadougou, clé en main" }
      ]
    },
    contact: {
      title: "Contactez-nous",
      subtitle: "Disponibles 7j/7 pour vous accompagner",
      whatsapp: "Écrire sur WhatsApp",
      email: "contact@bfautomarket.com",
      address: "Ouagadougou, Burkina Faso"
    },
    footer: {
      desc: "La plateforme d'importation automobile sécurisée du Burkina Faso",
      links: "Liens rapides",
      legal: "Mentions légales",
      privacy: "Politique de confidentialité",
      terms: "Conditions générales",
      rights: "© 2026 BF Auto Market. Tous droits réservés."
    }
  },
  en: {
    nav: { home: "Home", catalog: "Catalog", simulator: "Simulator", testimonials: "Testimonials", contact: "Contact" },
    hero: {
      title: "Import your vehicle safely",
      subtitle: "The 1st secure car import platform in Burkina Faso",
      cta: "Browse vehicles",
      cta2: "Simulate cost"
    },
    features: {
      title: "Why BF Auto Market?",
      items: [
        { icon: "🔍", title: "Large verified catalog", desc: "Thousands of listings selected and verified by our experts across Europe, Asia and America" },
        { icon: "🛡️", title: "Maximum security", desc: "Escrow payment, VIN check, 270-point inspection, 7-day warranty" },
        { icon: "💰", title: "Transparent cost", desc: "Vehicle price + shipping + customs 20% + VAT 18% + transit = zero surprise" },
        { icon: "🚚", title: "Certified forwarders", desc: "Verified partners with delivery history and client reviews" },
        { icon: "📱", title: "Real-time GPS tracking", desc: "Track your vehicle from Europe to Ouagadougou" },
        { icon: "🤖", title: "AI Assistance", desc: "Our smart assistant guides you from A to Z" }
      ]
    },
    catalog: {
      title: "Vehicle Catalog",
      subtitle: "Find the perfect vehicle from our verified listings",
      search: "Search brand, model...",
      filter: "Filter",
      all: "All",
      price: "Estimated total price",
      year: "Year",
      km: "Mileage",
      fuel: "Fuel",
      details: "View details",
      from: "From",
      delivery: "Delivery ~45 days"
    },
    simulator: {
      title: "Import Cost Simulator",
      subtitle: "Calculate the total cost of your import, no surprises",
      vehiclePrice: "Vehicle price (EUR)",
      origin: "Country of origin",
      vehicleType: "Vehicle type",
      transport: "Maritime transport",
      customs: "Customs duties (20%)",
      tva: "VAT (18%)",
      transit: "Local transit",
      insurance: "Transport insurance",
      commission: "BF Auto Market commission",
      total: "ESTIMATED TOTAL COST",
      calculate: "Calculate",
      disclaimer: "* Indicative estimate. Final cost may vary depending on the exact vehicle and market conditions."
    },
    testimonials: {
      title: "They trust us",
      subtitle: "Discover testimonials from our satisfied customers"
    },
    howItWorks: {
      title: "How does it work?",
      steps: [
        { num: "01", title: "Choose", desc: "Browse our catalog or tell us what you're looking for" },
        { num: "02", title: "Simulate", desc: "Get the transparent total cost of your import" },
        { num: "03", title: "Secure", desc: "Escrow payment — your money is protected until delivery" },
        { num: "04", title: "Receive", desc: "Your vehicle delivered to Ouagadougou, turnkey" }
      ]
    },
    contact: {
      title: "Contact us",
      subtitle: "Available 7 days a week to assist you",
      whatsapp: "Write on WhatsApp",
      email: "contact@bfautomarket.com",
      address: "Ouagadougou, Burkina Faso"
    },
    footer: {
      desc: "The secure car import platform of Burkina Faso",
      links: "Quick links",
      legal: "Legal notice",
      privacy: "Privacy policy",
      terms: "Terms & conditions",
      rights: "© 2026 BF Auto Market. All rights reserved."
    }
  }
};

const vehicles = [
  { id: 1, brand: "Toyota", model: "Hilux", year: 2021, km: 45000, fuel: "Diesel", price: 18500, origin: "Belgique", img: "🚙", color: "#2d5a27", type: "SUV/Pick-up" },
  { id: 2, brand: "Mercedes", model: "Classe C 200", year: 2020, km: 62000, fuel: "Essence", price: 22000, origin: "Allemagne", img: "🚗", color: "#1a1a2e", type: "Berline" },
  { id: 3, brand: "Peugeot", model: "3008", year: 2022, km: 28000, fuel: "Diesel", price: 19500, origin: "France", img: "🚙", color: "#16213e", type: "SUV/Pick-up" },
  { id: 4, brand: "BMW", model: "X3 xDrive", year: 2021, km: 38000, fuel: "Diesel", price: 28000, origin: "Allemagne", img: "🚙", color: "#0f3460", type: "SUV/Pick-up" },
  { id: 5, brand: "Renault", model: "Duster", year: 2023, km: 15000, fuel: "Essence", price: 14000, origin: "France", img: "🚙", color: "#e94560", type: "SUV/Pick-up" },
  { id: 6, brand: "Volkswagen", model: "Golf 8", year: 2022, km: 31000, fuel: "Essence", price: 16500, origin: "Allemagne", img: "🚗", color: "#533483", type: "Berline" },
  { id: 7, brand: "Toyota", model: "Land Cruiser", year: 2019, km: 78000, fuel: "Diesel", price: 35000, origin: "Japon", img: "🚙", color: "#205375", type: "SUV/Pick-up" },
  { id: 8, brand: "Hyundai", model: "Tucson", year: 2022, km: 22000, fuel: "Essence", price: 17500, origin: "France", img: "🚙", color: "#2b2d42", type: "SUV/Pick-up" },
  { id: 9, brand: "Nissan", model: "Navara", year: 2021, km: 52000, fuel: "Diesel", price: 21000, origin: "Belgique", img: "🚙", color: "#8d6b94", type: "SUV/Pick-up" },
];

const testimonials = [
  { name: "Moussa K.", city: "Ouagadougou", text: "J'ai importé ma Hilux depuis la Belgique en 45 jours. Coût total transparent. Aucune mauvaise surprise !", rating: 5, vehicle: "Toyota Hilux 2021" },
  { name: "Aminata D.", city: "Bobo-Dioulasso", text: "La diaspora peut enfin envoyer un véhicule fiable à la famille. Le suivi GPS m'a rassurée tout le long.", rating: 5, vehicle: "Peugeot 3008" },
  { name: "Ibrahim S.", city: "Paris (Diaspora)", text: "Le simulateur de coûts m'a permis de comparer avec les intermédiaires classiques. J'ai économisé 800 000 FCFA !", rating: 5, vehicle: "Mercedes Classe C" },
  { name: "Fatou O.", city: "Ouagadougou", text: "Le paiement escrow m'a donné confiance. Mon argent était protégé jusqu'à la réception du véhicule.", rating: 4, vehicle: "Renault Duster" },
];

const formatCFA = (n) => new Intl.NumberFormat("fr-FR").format(Math.round(n)) + " FCFA";
const formatEUR = (n) => new Intl.NumberFormat("fr-FR").format(Math.round(n)) + " €";
const eurToCfa = 655.957;

export default function BFAutoMarket() {
  const [lang, setLang] = useState("fr");
  const [activeSection, setActiveSection] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const [simPrice, setSimPrice] = useState(18000);
  const [simOrigin, setSimOrigin] = useState("france");
  const [simType, setSimType] = useState("suv");
  const [simResult, setSimResult] = useState(null);
  const [animatedSection, setAnimatedSection] = useState(new Set(["home"]));
  const t = translations[lang];

  const sectionRefs = {
    home: useRef(null),
    catalog: useRef(null),
    simulator: useRef(null),
    testimonials: useRef(null),
    contact: useRef(null),
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimatedSection((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.15 }
    );
    Object.values(sectionRefs).forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    sectionRefs[id]?.current?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const filteredVehicles = vehicles.filter((v) => {
    const matchSearch = `${v.brand} ${v.model}`.toLowerCase().includes(searchQuery.toLowerCase());
    const matchType = filterType === "all" || v.type === filterType;
    return matchSearch && matchType;
  });

  const calculateCost = () => {
    const transportCosts = {
      france: { suv: 1800, berline: 1500 },
      allemagne: { suv: 2000, berline: 1700 },
      belgique: { suv: 1600, berline: 1400 },
      japon: { suv: 2800, berline: 2500 },
      usa: { suv: 3200, berline: 2900 },
    };
    const transport = transportCosts[simOrigin]?.[simType] || 1800;
    const customs = simPrice * 0.20;
    const tvaBase = simPrice + customs;
    const tva = tvaBase * 0.18;
    const transit = 350;
    const insurance = simPrice * 0.02;
    const commission = Math.max(150, Math.min(1200, simPrice * 0.03));
    const total = simPrice + transport + customs + tva + transit + insurance + commission;
    setSimResult({ transport, customs, tva, transit, insurance, commission, total });
  };

  const isVisible = (id) => animatedSection.has(id);

  return (
    <div style={{ fontFamily: "'Outfit', 'Segoe UI', sans-serif", background: "#faf9f6", color: "#1a1a2e", minHeight: "100vh", overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@700;800;900&display=swap" rel="stylesheet" />
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --navy: #1b3a5c;
          --gold: #c9a84c;
          --gold-light: #f0e6c8;
          --dark: #0d1b2a;
          --bg: #faf9f6;
          --card: #ffffff;
          --text: #1a1a2e;
          --text-light: #6b7280;
          --green: #22c55e;
          --radius: 16px;
        }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideInLeft { from { opacity: 0; transform: translateX(-60px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes slideInRight { from { opacity: 0; transform: translateX(60px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.8rem, 4vw, 2.8rem);
          font-weight: 800;
          color: var(--navy);
          text-align: center;
          margin-bottom: 0.5rem;
        }
        .section-subtitle {
          text-align: center;
          color: var(--text-light);
          font-size: 1.05rem;
          margin-bottom: 3rem;
          font-weight: 300;
        }
        .gold-line {
          width: 60px;
          height: 4px;
          background: var(--gold);
          margin: 1rem auto 1.5rem;
          border-radius: 2px;
        }
        .btn-primary {
          background: var(--gold);
          color: var(--dark);
          border: none;
          padding: 14px 32px;
          border-radius: 50px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s;
          font-family: 'Outfit', sans-serif;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .btn-primary:hover { background: #b8933f; transform: translateY(-2px); box-shadow: 0 8px 25px rgba(201,168,76,0.35); }
        .btn-secondary {
          background: transparent;
          color: white;
          border: 2px solid rgba(255,255,255,0.5);
          padding: 12px 28px;
          border-radius: 50px;
          font-weight: 500;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s;
          font-family: 'Outfit', sans-serif;
        }
        .btn-secondary:hover { border-color: var(--gold); color: var(--gold); }
        .card {
          background: var(--card);
          border-radius: var(--radius);
          overflow: hidden;
          transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
          border: 1px solid rgba(0,0,0,0.05);
        }
        .card:hover { transform: translateY(-6px); box-shadow: 0 20px 50px rgba(0,0,0,0.1); }
        .whatsapp-float {
          position: fixed;
          bottom: 24px;
          right: 24px;
          width: 60px;
          height: 60px;
          background: #25D366;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          color: white;
          cursor: pointer;
          box-shadow: 0 4px 20px rgba(37,211,102,0.4);
          z-index: 1000;
          animation: pulse 2s infinite;
          text-decoration: none;
          border: none;
        }
        .nav-link {
          color: rgba(255,255,255,0.8);
          text-decoration: none;
          font-weight: 500;
          font-size: 0.9rem;
          cursor: pointer;
          transition: color 0.3s;
          background: none;
          border: none;
          font-family: 'Outfit', sans-serif;
          padding: 8px 0;
        }
        .nav-link:hover { color: var(--gold); }
        input, select {
          width: 100%;
          padding: 14px 18px;
          border: 2px solid #e5e7eb;
          border-radius: 12px;
          font-size: 1rem;
          font-family: 'Outfit', sans-serif;
          transition: border-color 0.3s;
          background: white;
          color: #1a1a2e;
        }
        input:focus, select:focus { outline: none; border-color: var(--gold); }
        .lang-btn {
          background: none;
          border: 1px solid rgba(255,255,255,0.3);
          color: rgba(255,255,255,0.7);
          padding: 4px 10px;
          border-radius: 6px;
          cursor: pointer;
          font-size: 0.8rem;
          font-family: 'Outfit', sans-serif;
          transition: all 0.3s;
        }
        .lang-btn.active { background: var(--gold); color: var(--dark); border-color: var(--gold); font-weight: 600; }
        .lang-btn:hover { border-color: var(--gold); color: var(--gold); }
        .filter-chip {
          padding: 8px 20px;
          border-radius: 50px;
          border: 2px solid #e5e7eb;
          background: white;
          cursor: pointer;
          font-family: 'Outfit', sans-serif;
          font-size: 0.9rem;
          transition: all 0.3s;
          color: var(--text-light);
          font-weight: 500;
        }
        .filter-chip.active { background: var(--navy); color: white; border-color: var(--navy); }
        .filter-chip:hover { border-color: var(--navy); }
        .star { color: var(--gold); }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
          .mobile-menu { display: none !important; }
        }
      `}</style>

      {/* NAVBAR */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 999,
        background: "rgba(13,27,42,0.95)", backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(201,168,76,0.15)"
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => scrollTo("home")}>
            <div style={{ width: 38, height: 38, background: "var(--gold)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16, color: "var(--dark)" }}>BF</div>
            <span style={{ color: "white", fontWeight: 700, fontSize: "1.1rem", letterSpacing: "-0.5px" }}>Auto Market</span>
          </div>
          <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: 28 }}>
            {Object.entries(t.nav).map(([key, label]) => (
              <button key={key} className="nav-link" onClick={() => scrollTo(key)}>{label}</button>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {["fr", "en"].map((l) => (
              <button key={l} className={`lang-btn ${lang === l ? "active" : ""}`} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)} style={{
            background: "none", border: "none", color: "white", fontSize: 24, cursor: "pointer", display: "none",
            flexDirection: "column", gap: 5, padding: 8
          }}>
            <span style={{ width: 24, height: 2, background: "white", borderRadius: 2, transition: "0.3s", transform: menuOpen ? "rotate(45deg) translate(5px,5px)" : "none" }} />
            <span style={{ width: 24, height: 2, background: "white", borderRadius: 2, transition: "0.3s", opacity: menuOpen ? 0 : 1 }} />
            <span style={{ width: 24, height: 2, background: "white", borderRadius: 2, transition: "0.3s", transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
          </button>
        </div>
        {menuOpen && (
          <div className="mobile-menu" style={{ background: "var(--dark)", padding: "16px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
            {Object.entries(t.nav).map(([key, label]) => (
              <button key={key} className="nav-link" onClick={() => scrollTo(key)} style={{ textAlign: "left" }}>{label}</button>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="home" ref={sectionRefs.home} style={{
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        background: `linear-gradient(135deg, #0d1b2a 0%, #1b3a5c 50%, #0d1b2a 100%)`,
        position: "relative", overflow: "hidden", paddingTop: 68
      }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.06 }}>
          {[...Array(20)].map((_, i) => (
            <div key={i} style={{
              position: "absolute",
              width: 200 + Math.random() * 200,
              height: 200 + Math.random() * 200,
              borderRadius: "50%",
              border: "1px solid rgba(201,168,76,0.3)",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: "translate(-50%, -50%)",
            }} />
          ))}
        </div>
        <div style={{ textAlign: "center", padding: "40px 24px", position: "relative", zIndex: 2, maxWidth: 800 }}>
          <div style={{
            display: "inline-block", background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.3)",
            borderRadius: 50, padding: "8px 20px", marginBottom: 28, animation: "fadeIn 1s ease"
          }}>
            <span style={{ color: "var(--gold)", fontWeight: 500, fontSize: "0.85rem", letterSpacing: 1 }}>
              🇧🇫 BURKINA FASO
            </span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.2rem, 6vw, 4rem)",
            color: "white", fontWeight: 900, lineHeight: 1.1, marginBottom: 20,
            animation: isVisible("home") ? "fadeUp 0.8s ease forwards" : "none"
          }}>
            {t.hero.title}
          </h1>
          <p style={{
            color: "rgba(255,255,255,0.7)", fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
            maxWidth: 550, margin: "0 auto 36px", fontWeight: 300, lineHeight: 1.7,
            animation: isVisible("home") ? "fadeUp 0.8s ease 0.2s forwards" : "none",
            opacity: isVisible("home") ? undefined : 0
          }}>
            {t.hero.subtitle}
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap",
            animation: isVisible("home") ? "fadeUp 0.8s ease 0.4s forwards" : "none",
            opacity: isVisible("home") ? undefined : 0
          }}>
            <button className="btn-primary" onClick={() => scrollTo("catalog")}>{t.hero.cta} →</button>
            <button className="btn-secondary" onClick={() => scrollTo("simulator")}>{t.hero.cta2}</button>
          </div>
          <div style={{ display: "flex", gap: 40, justifyContent: "center", marginTop: 60, flexWrap: "wrap" }}>
            {[
              { val: "35 000+", label: lang === "en" ? "vehicles/year" : "véhicules/an" },
              { val: "875M €", label: lang === "en" ? "addressable market" : "marché adressable" },
              { val: "45", label: lang === "en" ? "days delivery" : "jours livraison" },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: "center", animation: isVisible("home") ? `fadeUp 0.8s ease ${0.6 + i * 0.15}s forwards` : "none", opacity: isVisible("home") ? undefined : 0 }}>
                <div style={{ color: "var(--gold)", fontSize: "1.8rem", fontWeight: 800 }}>{s.val}</div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.85rem", fontWeight: 300, marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section style={{ padding: "80px 24px", maxWidth: 1200, margin: "0 auto" }}>
        <h2 className="section-title">{t.features.title}</h2>
        <div className="gold-line" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24, marginTop: 40 }}>
          {t.features.items.map((f, i) => (
            <div key={i} className="card" style={{ padding: 32, animation: isVisible("home") ? `fadeUp 0.6s ease ${i * 0.1}s forwards` : "none" }}>
              <div style={{ fontSize: 36, marginBottom: 16 }}>{f.icon}</div>
              <h3 style={{ fontWeight: 700, fontSize: "1.1rem", color: "var(--navy)", marginBottom: 8 }}>{f.title}</h3>
              <p style={{ color: "var(--text-light)", lineHeight: 1.6, fontWeight: 300, fontSize: "0.95rem" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CATALOG */}
      <section id="catalog" ref={sectionRefs.catalog} style={{ padding: "80px 24px", background: "white" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2 className="section-title">{t.catalog.title}</h2>
          <div className="gold-line" />
          <p className="section-subtitle">{t.catalog.subtitle}</p>
          <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap", alignItems: "center" }}>
            <div style={{ flex: "1 1 300px", position: "relative" }}>
              <input
                type="text" placeholder={t.catalog.search} value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ paddingLeft: 44 }}
              />
              <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", fontSize: 18, opacity: 0.4 }}>🔍</span>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {[
                ["all", t.catalog.all],
                ["SUV/Pick-up", "SUV/Pick-up"],
                ["Berline", lang === "en" ? "Sedan" : "Berline"],
              ].map(([val, label]) => (
                <button key={val} className={`filter-chip ${filterType === val ? "active" : ""}`} onClick={() => setFilterType(val)}>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24 }}>
            {filteredVehicles.map((v, i) => (
              <div key={v.id} className="card" style={{
                animation: isVisible("catalog") ? `fadeUp 0.5s ease ${i * 0.08}s forwards` : "none",
                opacity: isVisible("catalog") ? undefined : 0
              }}>
                <div style={{
                  height: 200, background: `linear-gradient(135deg, ${v.color}, ${v.color}dd)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 80, position: "relative"
                }}>
                  {v.img}
                  <div style={{
                    position: "absolute", top: 12, left: 12,
                    background: "rgba(255,255,255,0.95)", borderRadius: 8, padding: "4px 10px",
                    fontSize: "0.75rem", fontWeight: 600, color: "var(--navy)"
                  }}>
                    {v.origin}
                  </div>
                  <div style={{
                    position: "absolute", top: 12, right: 12,
                    background: "var(--gold)", borderRadius: 8, padding: "4px 10px",
                    fontSize: "0.75rem", fontWeight: 700, color: "var(--dark)"
                  }}>
                    {v.type}
                  </div>
                </div>
                <div style={{ padding: "20px 24px" }}>
                  <h3 style={{ fontWeight: 700, fontSize: "1.15rem", color: "var(--navy)", marginBottom: 4 }}>
                    {v.brand} {v.model}
                  </h3>
                  <div style={{ display: "flex", gap: 16, color: "var(--text-light)", fontSize: "0.85rem", marginBottom: 16 }}>
                    <span>📅 {v.year}</span>
                    <span>📏 {new Intl.NumberFormat("fr-FR").format(v.km)} km</span>
                    <span>⛽ {v.fuel}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                    <div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-light)" }}>{t.catalog.price}</div>
                      <div style={{ fontWeight: 800, fontSize: "1.3rem", color: "var(--navy)" }}>
                        {formatCFA(v.price * eurToCfa)}
                      </div>
                      <div style={{ fontSize: "0.8rem", color: "var(--text-light)" }}>({formatEUR(v.price)})</div>
                    </div>
                    <button className="btn-primary" style={{ padding: "10px 20px", fontSize: "0.85rem" }}>
                      {t.catalog.details}
                    </button>
                  </div>
                  <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 6, color: "var(--green)", fontSize: "0.8rem", fontWeight: 500 }}>
                    <span>🚚</span> {t.catalog.delivery}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIMULATOR */}
      <section id="simulator" ref={sectionRefs.simulator} style={{
        padding: "80px 24px",
        background: "linear-gradient(135deg, #0d1b2a 0%, #1b3a5c 100%)"
      }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <h2 className="section-title" style={{ color: "white" }}>{t.simulator.title}</h2>
          <div className="gold-line" />
          <p className="section-subtitle" style={{ color: "rgba(255,255,255,0.6)" }}>{t.simulator.subtitle}</p>

          <div style={{
            background: "rgba(255,255,255,0.07)", backdropFilter: "blur(20px)",
            borderRadius: 20, padding: "40px 36px", border: "1px solid rgba(255,255,255,0.1)",
            animation: isVisible("simulator") ? "fadeUp 0.6s ease forwards" : "none",
            opacity: isVisible("simulator") ? undefined : 0
          }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20, marginBottom: 28 }}>
              <div>
                <label style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.85rem", display: "block", marginBottom: 8, fontWeight: 500 }}>
                  {t.simulator.vehiclePrice}
                </label>
                <input type="number" value={simPrice} onChange={(e) => setSimPrice(Number(e.target.value))}
                  style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white" }} />
              </div>
              <div>
                <label style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.85rem", display: "block", marginBottom: 8, fontWeight: 500 }}>
                  {t.simulator.origin}
                </label>
                <select value={simOrigin} onChange={(e) => setSimOrigin(e.target.value)}
                  style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white" }}>
                  <option value="france" style={{ color: "#1a1a2e" }}>🇫🇷 France</option>
                  <option value="allemagne" style={{ color: "#1a1a2e" }}>🇩🇪 Allemagne</option>
                  <option value="belgique" style={{ color: "#1a1a2e" }}>🇧🇪 Belgique</option>
                  <option value="japon" style={{ color: "#1a1a2e" }}>🇯🇵 Japon</option>
                  <option value="usa" style={{ color: "#1a1a2e" }}>🇺🇸 USA</option>
                </select>
              </div>
              <div>
                <label style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.85rem", display: "block", marginBottom: 8, fontWeight: 500 }}>
                  {t.simulator.vehicleType}
                </label>
                <select value={simType} onChange={(e) => setSimType(e.target.value)}
                  style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white" }}>
                  <option value="suv" style={{ color: "#1a1a2e" }}>SUV / Pick-up / 4x4</option>
                  <option value="berline" style={{ color: "#1a1a2e" }}>{lang === "en" ? "Sedan / Hatchback" : "Berline / Citadine"}</option>
                </select>
              </div>
            </div>
            <button className="btn-primary" onClick={calculateCost} style={{ width: "100%", justifyContent: "center", fontSize: "1.05rem", padding: 16 }}>
              {t.simulator.calculate} 🧮
            </button>

            {simResult && (
              <div style={{ marginTop: 32, animation: "fadeUp 0.5s ease" }}>
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24 }}>
                  {[
                    [t.simulator.vehiclePrice, simPrice],
                    [t.simulator.transport, simResult.transport],
                    [t.simulator.customs, simResult.customs],
                    [t.simulator.tva, simResult.tva],
                    [t.simulator.transit, simResult.transit],
                    [t.simulator.insurance, simResult.insurance],
                    [t.simulator.commission, simResult.commission],
                  ].map(([label, val], i) => (
                    <div key={i} style={{
                      display: "flex", justifyContent: "space-between", padding: "10px 0",
                      borderBottom: "1px solid rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.8)", fontSize: "0.95rem"
                    }}>
                      <span>{label}</span>
                      <span style={{ fontWeight: 600 }}>{formatEUR(val)}</span>
                    </div>
                  ))}
                  <div style={{
                    display: "flex", justifyContent: "space-between", padding: "20px 0", marginTop: 12,
                    borderTop: "2px solid var(--gold)"
                  }}>
                    <span style={{ color: "var(--gold)", fontWeight: 700, fontSize: "1.1rem" }}>{t.simulator.total}</span>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ color: "var(--gold)", fontWeight: 900, fontSize: "1.5rem" }}>{formatEUR(simResult.total)}</div>
                      <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.9rem", marginTop: 4 }}>
                        ≈ {formatCFA(simResult.total * eurToCfa)}
                      </div>
                    </div>
                  </div>
                </div>
                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.8rem", marginTop: 16, fontStyle: "italic" }}>
                  {t.simulator.disclaimer}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: "80px 24px", maxWidth: 1200, margin: "0 auto" }}>
        <h2 className="section-title">{t.howItWorks.title}</h2>
        <div className="gold-line" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 32, marginTop: 48 }}>
          {t.howItWorks.steps.map((step, i) => (
            <div key={i} style={{ textAlign: "center", position: "relative" }}>
              <div style={{
                width: 72, height: 72, borderRadius: "50%", margin: "0 auto 20px",
                background: "linear-gradient(135deg, var(--navy), #2a5a8c)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 900, fontSize: "1.4rem", color: "var(--gold)",
                fontFamily: "'Playfair Display', serif"
              }}>
                {step.num}
              </div>
              <h3 style={{ fontWeight: 700, fontSize: "1.15rem", color: "var(--navy)", marginBottom: 8 }}>{step.title}</h3>
              <p style={{ color: "var(--text-light)", lineHeight: 1.6, fontWeight: 300, fontSize: "0.9rem" }}>{step.desc}</p>
              {i < t.howItWorks.steps.length - 1 && (
                <div style={{
                  position: "absolute", top: 36, right: -16, fontSize: 20, color: "var(--gold)",
                  display: "none"
                }}>→</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" ref={sectionRefs.testimonials} style={{ padding: "80px 24px", background: "white" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2 className="section-title">{t.testimonials.title}</h2>
          <div className="gold-line" />
          <p className="section-subtitle">{t.testimonials.subtitle}</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {testimonials.map((test, i) => (
              <div key={i} className="card" style={{
                padding: 28,
                animation: isVisible("testimonials") ? `fadeUp 0.5s ease ${i * 0.12}s forwards` : "none",
                opacity: isVisible("testimonials") ? undefined : 0,
                borderLeft: "4px solid var(--gold)"
              }}>
                <div style={{ marginBottom: 16 }}>
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className="star" style={{ fontSize: 18, opacity: j < test.rating ? 1 : 0.2 }}>★</span>
                  ))}
                </div>
                <p style={{ color: "var(--text)", lineHeight: 1.7, fontWeight: 300, fontSize: "0.95rem", marginBottom: 20, fontStyle: "italic" }}>
                  "{test.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: "50%", background: "var(--navy)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "var(--gold)", fontWeight: 700, fontSize: "1rem"
                  }}>
                    {test.name.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: "var(--navy)", fontSize: "0.95rem" }}>{test.name}</div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-light)" }}>{test.city} — {test.vehicle}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" ref={sectionRefs.contact} style={{
        padding: "80px 24px",
        background: "linear-gradient(135deg, #0d1b2a 0%, #1b3a5c 100%)"
      }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <h2 className="section-title" style={{ color: "white" }}>{t.contact.title}</h2>
          <div className="gold-line" />
          <p className="section-subtitle" style={{ color: "rgba(255,255,255,0.6)" }}>{t.contact.subtitle}</p>

          <a href="https://wa.me/22600000000" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
            <button className="btn-primary" style={{
              fontSize: "1.15rem", padding: "18px 48px",
              background: "#25D366", color: "white", marginBottom: 40
            }}>
              💬 {t.contact.whatsapp}
            </button>
          </a>

          <div style={{ display: "flex", gap: 32, justifyContent: "center", flexWrap: "wrap", marginTop: 20 }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>📧</div>
              <div style={{ color: "var(--gold)", fontWeight: 500 }}>{t.contact.email}</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>📍</div>
              <div style={{ color: "var(--gold)", fontWeight: 500 }}>{t.contact.address}</div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "var(--dark)", padding: "48px 24px 24px", borderTop: "1px solid rgba(201,168,76,0.15)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 32, marginBottom: 32 }}>
          <div style={{ maxWidth: 300 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 34, height: 34, background: "var(--gold)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14, color: "var(--dark)" }}>BF</div>
              <span style={{ color: "white", fontWeight: 700 }}>Auto Market</span>
            </div>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.85rem", lineHeight: 1.7, fontWeight: 300 }}>{t.footer.desc}</p>
          </div>
          <div>
            <h4 style={{ color: "var(--gold)", fontWeight: 600, marginBottom: 16, fontSize: "0.9rem" }}>{t.footer.links}</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {Object.entries(t.nav).map(([key, label]) => (
                <button key={key} onClick={() => scrollTo(key)} style={{
                  background: "none", border: "none", color: "rgba(255,255,255,0.5)",
                  textAlign: "left", cursor: "pointer", fontFamily: "'Outfit', sans-serif",
                  fontSize: "0.85rem", padding: 0, transition: "color 0.3s"
                }}>{label}</button>
              ))}
            </div>
          </div>
          <div>
            <h4 style={{ color: "var(--gold)", fontWeight: 600, marginBottom: 16, fontSize: "0.9rem" }}>{t.footer.legal}</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[t.footer.privacy, t.footer.terms].map((item, i) => (
                <span key={i} style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.85rem" }}>{item}</span>
              ))}
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 20, textAlign: "center" }}>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.8rem", fontWeight: 300 }}>{t.footer.rights}</p>
        </div>
      </footer>

      {/* WHATSAPP FLOATING BUTTON */}
      <a href="https://wa.me/22600000000" target="_blank" rel="noopener noreferrer" className="whatsapp-float">
        💬
      </a>
    </div>
  );
}
