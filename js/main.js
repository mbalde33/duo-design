/* ==========================================================
   DUO DESIGN – Script principal
   ➜ Remplissez le bloc CONFIG avec vos vraies coordonnées.
   ========================================================== */
const CONFIG = {
  whatsapp: "41000000000",            // format international sans "+" ni espaces, ex. 41791234567
  telephoneAffiche: "+41 00 000 00 00",
  email: "DuoDesign775@gmail.com",
  instagram: "https://www.instagram.com/duodesign",
  instagramAffiche: "@duodesign",
  responsable: "Responsable légal : à compléter"
};

{
/* ---------- Outils ---------- */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const wa = (msg = "") => `https://wa.me/${CONFIG.whatsapp}${msg ? "?text=" + encodeURIComponent(msg) : ""}`;

/* ---------- Polices de l'aperçu ---------- */
const FONTS = {
  manuscrite: { label: "Manuscrite", family: "Caveat, cursive", weight: 700, style: "normal", k: 0.46 },
  moderne: { label: "Moderne", family: "'Archivo Black', 'Arial Black', sans-serif", weight: 400, style: "normal", k: 0.72 },
  elegante: { label: "Élégante", family: "'Playfair Display', Georgia, serif", weight: 600, style: "italic", k: 0.5 }
};

/* Texte SVG qui se réduit tout seul pour tenir dans la largeur max */
function txt(t, font, x, y, max, base, fill, extra = "") {
  const f = FONTS[font];
  const size = Math.min(base, max / Math.max(1, t.length * f.k));
  return `<text x="${x}" y="${y}" data-max="${max}" text-anchor="middle" dominant-baseline="middle" font-family="${f.family}" font-weight="${f.weight}" font-style="${f.style}" font-size="${size.toFixed(1)}" fill="${fill}" ${extra}>${esc(t)}</text>`;
}

/* ---------- Dessins des objets (SVG) ---------- */
const OBJETS = {
  gourde: {
    nom: "Gourde gravée", tech: "Gravure laser", fond: "#e3f3e1",
    svg: (t, f, c = {}) => `<svg viewBox="0 0 400 340" role="img" aria-label="Gourde gravée « ${esc(t)} »">
      <ellipse cx="200" cy="322" rx="70" ry="10" fill="rgba(23,19,14,.18)"/>
      <rect x="170" y="14" width="60" height="44" rx="10" fill="#c98a4b" stroke="#17130e" stroke-width="4"/>
      <rect x="176" y="20" width="10" height="32" rx="4" fill="#f2c08a"/>
      <path d="M168 58h64v18c20 8 32 22 32 42v186a18 18 0 0 1-18 18h-92a18 18 0 0 1-18-18V118c0-20 12-34 32-42z" fill="${c.corps || "#1d1b19"}" stroke="#17130e" stroke-width="4"/>
      <rect x="150" y="110" width="10" height="190" rx="5" fill="rgba(255,255,255,.12)"/>
      ${txt(t, f, 0, 0, 170, 54, c.encre || "#e8c15c", `transform="translate(206 212) rotate(-90)"`)}
    </svg>`
  },
  mug: {
    nom: "Mug personnalisé", tech: "Sublimation", fond: "#d6ecd2",
    svg: (t, f, c = {}) => `<svg viewBox="0 0 400 340" role="img" aria-label="Mug personnalisé « ${esc(t)} »">
      <ellipse cx="180" cy="300" rx="110" ry="12" fill="rgba(23,19,14,.18)"/>
      <path d="M282 120h22a40 40 0 0 1 0 80h-22" fill="none" stroke="#17130e" stroke-width="22"/>
      <path d="M282 120h22a40 40 0 0 1 0 80h-22" fill="none" stroke="${c.corps || "#ffffff"}" stroke-width="12"/>
      <path d="M72 80h214v178a36 36 0 0 1-36 36H108a36 36 0 0 1-36-36z" fill="${c.corps || "#ffffff"}" stroke="#17130e" stroke-width="4"/>
      <ellipse cx="179" cy="80" rx="107" ry="12" fill="#e9e3d6" stroke="#17130e" stroke-width="4"/>
      <path d="M132 40c-8 12 8 16 0 28M180 34c-8 12 8 16 0 28M228 40c-8 12 8 16 0 28" stroke="rgba(23,19,14,.35)" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="120" cy="250" r="8" fill="#e8c766"/><circle cx="240" cy="128" r="6" fill="#d8b24a"/><path d="M110 128l5 10 11 2-8 7 2 11-10-5-10 5 2-11-8-7 11-2z" fill="#e8c766"/>
      ${txt(t, f, 179, 192, 170, 58, c.encre || "#7e4625")}
    </svg>`
  },
  medaille: {
    nom: "Médaille pour animal", tech: "Gravure laser", fond: "#c8e7c5",
    svg: (t, f, c = {}) => `<svg viewBox="0 0 400 340" role="img" aria-label="Médaille gravée « ${esc(t)} »">
      <circle cx="200" cy="44" r="24" fill="none" stroke="#9a9488" stroke-width="9"/>
      <circle cx="200" cy="186" r="128" fill="#17130e"/>
      <circle cx="200" cy="180" r="124" fill="${c.corps || "#e8b93d"}" stroke="#17130e" stroke-width="4"/>
      <circle cx="200" cy="180" r="104" fill="none" stroke="rgba(23,19,14,.25)" stroke-width="3"/>
      <circle cx="200" cy="72" r="10" fill="#fff" stroke="#17130e" stroke-width="4"/>
      <g fill="rgba(23,19,14,.75)"><ellipse cx="200" cy="248" rx="15" ry="12"/><circle cx="180" cy="230" r="6"/><circle cx="193" cy="222" r="6"/><circle cx="207" cy="222" r="6"/><circle cx="220" cy="230" r="6"/></g>
      ${txt(t, f, 200, 172, 190, 60, c.encre || "#3a2a0c")}
    </svg>`
  },
  tshirt: {
    nom: "T-shirt imprimé", tech: "Impression DTF", fond: "#f2faf1",
    svg: (t, f, c = {}) => `<svg viewBox="0 0 400 340" role="img" aria-label="T-shirt imprimé « ${esc(t)} »">
      <path d="M140 26l-74 38-48 78 56 30 24-40v188h204V132l24 40 56-30-48-78-74-38c-6 26-30 42-60 42s-54-16-60-42z" fill="${c.corps || "#ffffff"}" stroke="#17130e" stroke-width="4" stroke-linejoin="round"/>
      <path d="M150 30c8 20 28 32 50 32s42-12 50-32" fill="none" stroke="#17130e" stroke-width="4"/>
      <circle cx="200" cy="200" r="54" fill="${c.motif || "#c8e7c5"}" opacity=".9"/>
      <path d="M200 168l9 19 21 3-15 15 4 21-19-10-19 10 4-21-15-15 21-3z" fill="#945f40"/>
      ${txt(t, f, 200, 128, 170, 46, c.encre || "#17130e")}
    </svg>`
  },
  plaque: {
    nom: "Plaque en bois", tech: "Gravure laser", fond: "#d6ecd2",
    svg: (t, f, c = {}) => `<svg viewBox="0 0 400 340" role="img" aria-label="Plaque en bois gravée « ${esc(t)} »">
      <defs><linearGradient id="bois" x1="0" x2="1"><stop offset="0" stop-color="#d79a5c"/><stop offset=".5" stop-color="#e8b47a"/><stop offset="1" stop-color="#c8864a"/></linearGradient></defs>
      <ellipse cx="200" cy="292" rx="160" ry="12" fill="rgba(23,19,14,.18)"/>
      <rect x="34" y="70" width="332" height="200" rx="20" fill="url(#bois)" stroke="#17130e" stroke-width="4"/>
      <path d="M50 110c60-10 120 14 180 0s90-8 120 4M50 236c70 8 120-12 190 0s80 6 110-4M60 172c40-6 60 8 100 2" fill="none" stroke="rgba(110,60,20,.28)" stroke-width="3"/>
      <circle cx="62" cy="96" r="6" fill="#6b4520"/><circle cx="338" cy="96" r="6" fill="#6b4520"/>
      <path d="M120 238l40-34 26 20 30-26 64 40" fill="none" stroke="#5a3514" stroke-width="5" stroke-linejoin="round"/>
      ${txt(t, f, 200, 162, 280, 64, c.encre || "#4a2a0d")}
    </svg>`
  },
  ardoise: {
    nom: "Ardoise gravée", tech: "Gravure laser", fond: "#e3f3e1",
    svg: (t, f, c = {}) => `<svg viewBox="0 0 400 340" role="img" aria-label="Ardoise gravée « ${esc(t)} »">
      <ellipse cx="200" cy="300" rx="150" ry="12" fill="rgba(23,19,14,.18)"/>
      <path d="M58 52h284l18 18v206l-18 18H58l-18-18V70z" fill="#2f3337" stroke="#17130e" stroke-width="4"/>
      <path d="M70 90c80 6 180-6 260 2M70 250c90-6 170 6 260-2" stroke="rgba(255,255,255,.08)" stroke-width="6" fill="none"/>
      <path d="M200 236c-14-12-38-28-38-46 0-12 10-20 20-20 8 0 14 4 18 10 4-6 10-10 18-10 10 0 20 8 20 20 0 18-24 34-38 46z" fill="none" stroke="#e9e5dc" stroke-width="3"/>
      ${txt(t, f, 200, 130, 260, 62, c.encre || "#f1ede4")}
    </svg>`
  },
  boule: {
    nom: "Boule de Noël", tech: "Gravure laser", fond: "#d6ecd2",
    svg: (t, f, c = {}) => `<svg viewBox="0 0 400 340" role="img" aria-label="Boule de Noël « ${esc(t)} »">
      <path d="M200 6v30" stroke="#17130e" stroke-width="4"/>
      <rect x="178" y="34" width="44" height="30" rx="6" fill="#e8b93d" stroke="#17130e" stroke-width="4"/>
      <circle cx="200" cy="190" r="128" fill="${c.corps || "#945f40"}" stroke="#17130e" stroke-width="4"/>
      <path d="M86 150c70 26 158 26 228 0M84 234c72 26 160 26 232 0" stroke="rgba(255,255,255,.35)" stroke-width="6" fill="none"/>
      <circle cx="150" cy="120" r="18" fill="rgba(255,255,255,.35)"/>
      ${txt(t, f, 200, 194, 200, 56, c.encre || "#ffffff")}
    </svg>`
  },
  porteCle: {
    nom: "Porte-clés", tech: "Gravure ou sublimation", fond: "#f2faf1",
    svg: (t, f, c = {}) => `<svg viewBox="0 0 400 340" role="img" aria-label="Porte-clés « ${esc(t)} »">
      <circle cx="120" cy="80" r="44" fill="none" stroke="#9a9488" stroke-width="10"/>
      <path d="M150 112l26 26" stroke="#9a9488" stroke-width="10"/>
      <rect x="150" y="130" width="210" height="130" rx="34" fill="${c.corps || "#c8e7c5"}" stroke="#17130e" stroke-width="4" transform="rotate(-8 255 195)"/>
      <circle cx="180" cy="152" r="10" fill="#fff" stroke="#17130e" stroke-width="4"/>
      ${txt(t, f, 0, 0, 160, 50, c.encre || "#17130e", `transform="translate(262 204) rotate(-8)"`)}
    </svg>`
  },
  verre: {
    nom: "Verre gravé", tech: "Gravure laser", fond: "#c8e7c5",
    svg: (t, f, c = {}) => `<svg viewBox="0 0 400 340" role="img" aria-label="Verre gravé « ${esc(t)} »">
      <ellipse cx="200" cy="318" rx="80" ry="10" fill="rgba(23,19,14,.2)"/>
      <path d="M118 20h164l-10 120a72 72 0 0 1-144 0z" fill="rgba(255,255,255,.55)" stroke="#17130e" stroke-width="4"/>
      <path d="M130 96h140l-4 44a66 66 0 0 1-132 0z" fill="rgba(140,20,60,.55)"/>
      <path d="M200 212v86M146 306h108" stroke="#17130e" stroke-width="8" stroke-linecap="round"/>
      ${txt(t, f, 200, 62, 140, 40, c.encre || "#17130e")}
    </svg>`
  }
};

/* Couleurs du texte dans l'aperçu (null = couleur d'origine de l'objet) */
const COULEURS = [
  { nom: "Couleur d'origine", c: null, vue: "conic-gradient(#e8c15c 0 33%, #ffffff 0 66%, #17130e 0)" },
  { nom: "Doré", c: "#d9a521" },
  { nom: "Noir", c: "#17130e" },
  { nom: "Blanc", c: "#ffffff" },
  { nom: "Vert pastel", c: "#8fc58a" },
  { nom: "Chocolat", c: "#7e4625" },
  { nom: "Argenté", c: "#b9bec4" }
];

/* Objets proposés dans l'aperçu */
const ESSAI = ["gourde", "mug", "medaille", "tshirt", "plaque", "ardoise"];

/* Créations affichées dans la galerie (catégories : gravure, textile, objets, evenements) */
const CREATIONS = [
  { o: "gourde", t: "Margaux", f: "manuscrite", cat: "gravure", texte: "Prénom ou logo gravé à vie sur une gourde isotherme." },
  { o: "mug", t: "Super Papa", f: "moderne", cat: "objets", texte: "Photo, message ou dessin, résistant au lave-vaisselle." },
  { o: "tshirt", t: "Team Léo", f: "moderne", cat: "textile", texte: "Vos couleurs et votre visuel en impression DTF." },
  { o: "medaille", t: "Oslo", f: "elegante", cat: "gravure", texte: "Nom et numéro gravés pour retrouver votre compagnon." },
  { o: "plaque", t: "Chez Nous", f: "elegante", cat: "gravure", texte: "Plaque de maison, panneau déco ou citation sur bois." },
  { o: "ardoise", t: "Bon appétit", f: "manuscrite", cat: "gravure", texte: "Dessous de plat, menu ou déco en ardoise naturelle." },
  { o: "boule", t: "Noël 2026", f: "manuscrite", cat: "evenements", texte: "Boules et décorations aux prénoms de toute la famille." },
  { o: "verre", t: "Les mariés", f: "elegante", cat: "evenements", texte: "Verres, flûtes et souvenirs pour le grand jour." },
  { o: "tshirt", t: "Votre logo", f: "moderne", cat: "textile", c: { corps: "#17130e", motif: "#945f40", encre: "#c8e7c5" }, texte: "Tenues d'équipe et vêtements de travail à votre image." },
  { o: "porteCle", t: "Mimi", f: "manuscrite", cat: "objets", texte: "Petit cadeau, grand effet : bois, métal ou couleur." },
  { o: "mug", t: "Mamie d'amour", f: "manuscrite", cat: "objets", c: { encre: "#17130e" }, texte: "Le cadeau qui fait plaisir tous les matins." },
  { o: "plaque", t: "Bienvenue", f: "manuscrite", cat: "evenements", texte: "Panneau de bienvenue, plan de table, décoration de fête." }
];
const PHOTOS = [
  {"f": "flute-michel", "t": "Flûte gravée au prénom", "c": "gravure", "p": "Flûte gravée", "x": "Gravure laser"},
  {"f": "gravure-collection", "t": "Créations gravées au laser", "c": "gravure", "p": "Objet gravé au laser", "x": "Gravure laser"},
  {"f": "flute-logo", "t": "Flûte gravée avec logo", "c": "gravure", "p": "Flûte gravée", "x": "Gravure laser"},
  {"f": "flutes-luxe", "t": "Flûtes personnalisées de luxe", "c": "evenements", "p": "Flûtes personnalisées", "x": "Gravure laser"},
  {"f": "verres-mariage", "t": "Verres de mariage gravés", "c": "evenements", "p": "Verres gravés pour mariage", "x": "Gravure laser"},
  {"f": "plaques-alu", "t": "Plaques en aluminium gravées", "c": "gravure", "p": "Plaque aluminium gravée", "x": "Gravure laser"},
  {"f": "cartes-bois", "t": "Cartes de visite en bois", "c": "gravure", "p": "Cartes de visite en bois", "x": "Gravure laser"},
  {"f": "cartes-matieres", "t": "Cartes de visite bois, métal, plexi", "c": "gravure", "p": "Cartes de visite gravées", "x": "Gravure laser"},
  {"f": "carte-decoupe", "t": "Carte de visite découpée", "c": "gravure", "p": "Cartes de visite en bois", "x": "Gravure laser"},
  {"f": "medailles-cles", "t": "Médailles et porte-clés gravés", "c": "gravure", "p": "Médaille pour animal", "x": "Gravure laser"},
  {"f": "presentoir-marche", "t": "Présentoir en bois sur mesure", "c": "gravure", "p": "Présentoir en bois", "x": "Gravure laser"},
  {"f": "presentoir-bijoux", "t": "Présentoir à bijoux gravé", "c": "gravure", "p": "Présentoir en bois", "x": "Gravure laser"},
  {"f": "boules-prenoms", "t": "Boules de Noël aux prénoms", "c": "evenements", "p": "Boules de Noël personnalisées", "x": "Gravure laser"},
  {"f": "boule-duodesign", "t": "Boule de Noël découpée", "c": "evenements", "p": "Boules de Noël personnalisées", "x": "Gravure laser"},
  {"f": "boules-sapin", "t": "Décorations de sapin personnalisées", "c": "evenements", "p": "Boules de Noël personnalisées", "x": "Gravure laser"},
  {"f": "papeterie", "t": "Papeterie et faire-part", "c": "evenements", "p": "Faire-part et papeterie", "x": "Conseillez-moi"},
  {"f": "planche-vache", "t": "Planche en bois gravée", "c": "planches", "p": "Planche à découper gravée", "x": "Gravure laser"},
  {"f": "planches-gravees", "t": "Planches à découper gravées", "c": "planches", "p": "Planche à découper gravée", "x": "Gravure laser"},
  {"f": "planche-parrain", "t": "Planche « Parrain » gravée", "c": "planches", "p": "Planche à découper gravée", "x": "Gravure laser"},
  {"f": "planches-photo", "t": "Planches en verre avec vos photos", "c": "planches", "p": "Planche en verre personnalisée", "x": "Sublimation"},
  {"f": "planche-street", "t": "Planche en verre street art", "c": "planches", "p": "Planche en verre personnalisée", "x": "Sublimation"},
  {"f": "planche-lac", "t": "Planche en verre paysage", "c": "planches", "p": "Planche en verre personnalisée", "x": "Sublimation"},
  {"f": "planche-plage", "t": "Planche en verre photo", "c": "planches", "p": "Planche en verre personnalisée", "x": "Sublimation"},
  {"f": "planche-graffiti", "t": "Planche en verre graffiti", "c": "planches", "p": "Planche en verre personnalisée", "x": "Sublimation"},
  {"f": "sublimation", "t": "Gourdes, mugs et cadeaux", "c": "sublimation", "p": "Gourde ou mug personnalisé", "x": "Sublimation"},
  {"f": "gourdes", "t": "Gourdes personnalisables", "c": "sublimation", "p": "Gourde personnalisée", "x": "Sublimation"},
  {"f": "mug-girafe", "t": "Mug humoristique", "c": "sublimation", "p": "Mug personnalisé", "x": "Sublimation"},
  {"f": "mug-canard", "t": "Mug « Gaz »", "c": "sublimation", "p": "Mug personnalisé", "x": "Sublimation"},
  {"f": "mug-retraite", "t": "Mug spécial retraite", "c": "sublimation", "p": "Mug personnalisé", "x": "Sublimation"},
  {"f": "presse-mug", "t": "Mugs et gobelets au logo", "c": "sublimation", "p": "Mugs avec logo", "x": "Sublimation"},
  {"f": "objets-cadeaux", "t": "Tote bag, peluche, coussin, casquette", "c": "sublimation", "p": "Objets personnalisés", "x": "Conseillez-moi"},
  {"f": "transat", "t": "Transat avec votre photo", "c": "sublimation", "p": "Transat personnalisé", "x": "Sublimation"},
  {"f": "dtf-lion", "t": "Impression DTF haute couleur", "c": "textile", "p": "T-shirt imprimé", "x": "Impression DTF"},
  {"f": "dtf-imprimante", "t": "Transferts DTF prêts à presser", "c": "textile", "p": "T-shirt imprimé", "x": "Impression DTF"},
  {"f": "tshirt-princess", "t": "T-shirt enfant « Princess »", "c": "textile", "p": "T-shirt imprimé", "x": "Impression DTF"},
  {"f": "tshirt-perso", "t": "Votre t-shirt personnalisé", "c": "textile", "p": "T-shirt imprimé", "x": "Impression DTF"},
  {"f": "tshirt-lion", "t": "T-shirts lion couronné", "c": "textile", "p": "T-shirt imprimé", "x": "Impression DTF"},
  {"f": "tshirt-poing", "t": "T-shirts poing coloré", "c": "textile", "p": "T-shirt imprimé", "x": "Impression DTF"},
  {"f": "tshirt-battement", "t": "T-shirts « battement de cœur »", "c": "textile", "p": "T-shirt imprimé", "x": "Impression DTF"},
  {"f": "tshirt-gramophone", "t": "T-shirt gramophone", "c": "textile", "p": "T-shirt imprimé", "x": "Impression DTF"},
  {"f": "tshirts-art", "t": "T-shirts illustrés", "c": "textile", "p": "T-shirt imprimé", "x": "Impression DTF"},
  {"f": "tshirt-photo", "t": "T-shirt avec photo", "c": "textile", "p": "T-shirt imprimé", "x": "Impression DTF"},
  {"f": "adn-suisse", "t": "T-shirt « C'est dans mon ADN »", "c": "textile", "p": "T-shirt ADN drapeau", "x": "Impression DTF"},
  {"f": "adn-senegal", "t": "T-shirt ADN Sénégal", "c": "textile", "p": "T-shirt ADN drapeau", "x": "Impression DTF"},
  {"f": "adn-haiti", "t": "T-shirt ADN Haïti", "c": "textile", "p": "T-shirt ADN drapeau", "x": "Impression DTF"},
  {"f": "adn-italie", "t": "T-shirt ADN Italie", "c": "textile", "p": "T-shirt ADN drapeau", "x": "Impression DTF"},
  {"f": "adn-venezuela", "t": "T-shirt ADN Venezuela", "c": "textile", "p": "T-shirt ADN drapeau", "x": "Impression DTF"},
  {"f": "tshirt-logo-or", "t": "T-shirt logo doré", "c": "textile", "p": "T-shirt imprimé", "x": "Impression DTF"},
  {"f": "tshirt-logo-couleur", "t": "T-shirt logo coloré", "c": "textile", "p": "T-shirt imprimé", "x": "Impression DTF"},
  {"f": "rasclaat-noir", "t": "T-shirt Rasclaat 876", "c": "textile", "p": "T-shirt imprimé", "x": "Impression DTF"},
  {"f": "debardeur-camo", "t": "Débardeur camouflage imprimé", "c": "textile", "p": "Débardeur imprimé", "x": "Impression DTF"},
  {"f": "sweat-rasclaat", "t": "Sweat à capuche imprimé", "c": "textile", "p": "Sweat imprimé", "x": "Impression DTF"},
  {"f": "sweat-standout", "t": "Sweat « Stand out »", "c": "textile", "p": "Sweat imprimé", "x": "Impression DTF"},
  {"f": "sweat-boutique", "t": "Sweat illustré", "c": "textile", "p": "Sweat imprimé", "x": "Impression DTF"},
  {"f": "sweat-couronne", "t": "Sweat brodé Duo Design", "c": "textile", "p": "Sweat avec logo", "x": "Impression DTF"},
  {"f": "veste-lion", "t": "Veste lion couronné", "c": "textile", "p": "Veste imprimée", "x": "Impression DTF"},
  {"f": "veste-enfant", "t": "Veste illustrée", "c": "textile", "p": "Veste imprimée", "x": "Impression DTF"},
  {"f": "tote-christine", "t": "Tote bag au prénom", "c": "textile", "p": "Tote bag personnalisé", "x": "Impression DTF"},
  {"f": "tote-lion", "t": "Tote bag illustré", "c": "textile", "p": "Tote bag personnalisé", "x": "Impression DTF"},
  {"f": "tote-bresil", "t": "Tote bag drapeau", "c": "textile", "p": "Tote bag personnalisé", "x": "Impression DTF"},
  {"f": "tote-dame", "t": "Tote bag élégant", "c": "textile", "p": "Tote bag personnalisé", "x": "Impression DTF"},
  {"f": "polo-noir", "t": "Polo confection maison", "c": "textile", "p": "Polo personnalisé", "x": "Conseillez-moi"},
  {"f": "polo-bordeaux", "t": "Polo bordeaux", "c": "textile", "p": "Polo personnalisé", "x": "Conseillez-moi"},
  {"f": "polo-rouge", "t": "Polo rouge et marine", "c": "textile", "p": "Polo personnalisé", "x": "Conseillez-moi"},
  {"f": "polo-jaune", "t": "Polo jaune et marine", "c": "textile", "p": "Polo personnalisé", "x": "Conseillez-moi"},
  {"f": "polo-violet", "t": "Polo violet", "c": "textile", "p": "Polo personnalisé", "x": "Conseillez-moi"},
  {"f": "polo-jean", "t": "Polo et jean marqué", "c": "textile", "p": "Polo personnalisé", "x": "Conseillez-moi"},
  {"f": "jeans", "t": "Jeans gravés au laser", "c": "textile", "p": "Jean gravé au laser", "x": "Gravure laser"},
  {"f": "jeans-atelier", "t": "Jeans en confection artisanale", "c": "textile", "p": "Jean personnalisé", "x": "Conseillez-moi"},
  {"f": "atelier", "t": "L'atelier Duo Design", "c": "atelier", "p": "Création sur mesure", "x": "Conseillez-moi"},
  {"f": "atelier-tout", "t": "Toutes nos techniques", "c": "atelier", "p": "Création sur mesure", "x": "Conseillez-moi"},
  {"f": "presse-chaleur", "t": "Presse à chaud en action", "c": "atelier", "p": "T-shirt imprimé", "x": "Impression DTF"},
  {"f": "boutique", "t": "Pour particuliers, événements, entreprises", "c": "atelier", "p": "Création sur mesure", "x": "Conseillez-moi"},
  {"f": "vitrine", "t": "Stickers et signalétique de vitrine", "c": "atelier", "p": "Stickers vitrine", "x": "Conseillez-moi"},
  {"f": "vinyle", "t": "Découpe vinyle", "c": "atelier", "p": "Stickers et flex", "x": "Conseillez-moi"},
  {"f": "decoupe-tissu", "t": "Découpe laser du tissu", "c": "atelier", "p": "Confection sur mesure", "x": "Gravure laser"},
  {"f": "couture-mesure", "t": "Confection sur mesure", "c": "atelier", "p": "Confection sur mesure", "x": "Conseillez-moi"},
  {"f": "couture", "t": "Couture à l'atelier", "c": "atelier", "p": "Confection sur mesure", "x": "Conseillez-moi"},
  {"f": "univers", "t": "Notre univers", "c": "atelier", "p": "Création sur mesure", "x": "Conseillez-moi"},
  {"f": "services", "t": "Tous nos services", "c": "atelier", "p": "Création sur mesure", "x": "Conseillez-moi"}
];
const CATS = { tout: "Tout", gravure: "Gravure laser", textile: "Textile & DTF", sublimation: "Sublimation", planches: "Planches", evenements: "Événements & Noël", atelier: "L'atelier" };
const PAR_PAGE = 12;

const TECH = [
  { titre: "Gravure laser", img: "gravure-collection", bg: "#e3f3e1", texte: "Un marquage net, précis et indélébile sur bois, verre, ardoise, plexiglas et bien d'autres supports.", tags: ["Bois", "Verre", "Ardoise", "Plexiglas"],
    ico: '<path d="M18 6h12v10l-4 6h-4l-4-6z"/><path d="M24 22v6"/><path d="M24 31l-3 5M24 31l3 5M24 31v6"/><rect x="6" y="38" width="36" height="5" rx="1.5"/>' },
  { titre: "Impression DTF", img: "dtf-lion", bg: "#f2faf1", texte: "Des couleurs éclatantes qui tiennent au lavage, pour t-shirts, sweats, sacs et textiles.", tags: ["T-shirts", "Sweats", "Tote bags", "Tabliers"],
    ico: '<path d="M17 6l-9 5-4 10 6 3 3-5v23h22V19l3 5 6-3-4-10-9-5c-1 3-4 5-7 5s-6-2-7-5z"/><circle cx="24" cy="27" r="5"/>' },
  { titre: "Sublimation", img: "sublimation", bg: "#d6ecd2", texte: "Vos photos et motifs intégrés dans la matière : mugs, gourdes, coussins, porte-clés…", tags: ["Mugs", "Gourdes", "Coussins", "Accessoires"],
    ico: '<path d="M8 16h26v18a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8z"/><path d="M34 20h3a5 5 0 0 1 0 10h-3"/><path d="M15 4c-2 3 2 5 0 8M22 4c-2 3 2 5 0 8M29 4c-2 3 2 5 0 8"/>' },
  { titre: "Sur mesure", img: "couture-mesure", bg: "#ffffff", texte: "Une idée qui ne rentre dans aucune case ? On l'imagine avec vous, de A à Z.", tags: ["Décoration", "Événements", "Cadeaux", "Idées folles"],
    ico: '<path d="M24 4l4.5 11.5L40 20l-11.5 4.5L24 36l-4.5-11.5L8 20l11.5-4.5z"/><path d="M38 34l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z"/>' }
];

const OCCASIONS = [
  { nom: "Anniversaire", txt: "Prénom, âge, date : le cadeau qu'on garde.", bg: "#f2faf1", ico: '<path d="M8 22h32v18H8z"/><path d="M4 40h40"/><path d="M16 22v-6M24 22v-6M32 22v-6"/><path d="M16 12c-2-3 2-5 0-8M24 12c-2-3 2-5 0-8M32 12c-2-3 2-5 0-8"/>' },
  { nom: "Mariage", txt: "Plan de table, panneaux, cadeaux invités.", bg: "#ffffff", ico: '<circle cx="18" cy="28" r="10"/><circle cx="30" cy="28" r="10"/><path d="M26 6l4 6 4-6-4-3z"/>' },
  { nom: "Noël", txt: "Boules gravées, mugs, cadeaux sous le sapin.", bg: "#e3f3e1", ico: '<path d="M24 4l12 16h-6l10 14H8l10-14h-6z"/><path d="M24 34v8"/>' },
  { nom: "Naissance", txt: "Plaque de naissance, souvenirs, faire-part.", bg: "#e3f3e1", ico: '<circle cx="24" cy="18" r="10"/><path d="M10 44c2-10 8-14 14-14s12 4 14 14"/><circle cx="20" cy="17" r="1.5"/><circle cx="28" cy="17" r="1.5"/>' },
  { nom: "Entreprise", txt: "Logo sur textile, goodies, cadeaux clients.", bg: "#f2faf1", ico: '<rect x="6" y="16" width="36" height="26" rx="3"/><path d="M18 16v-6h12v6"/><path d="M6 28h36"/>' },
  { nom: "Pour faire plaisir", txt: "Parce qu'il n'y a pas besoin de raison.", bg: "#ffffff", ico: '<path d="M24 40S6 30 6 18a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 12-18 22-18 22z"/>' }
];

const CHOIX = {
  perso: { type: "checkbox", items: ["Prénom", "Photo", "Logo", "Texte", "Date", "Illustration"] },
  style: { type: "checkbox", items: ["Moderne", "Élégant", "Chic", "Minimaliste", "Original", "Romantique", "Humoristique"] },
  couleurs: { type: "checkbox", items: ["Tons naturels", "Pastel", "Couleurs vives", "Noir et blanc", "Doré", "Argenté"] },
  finition: { type: "radio", items: ["Classique", "Brillante", "Mate", "Effet bois", "Effet métallisé"] }
};

const REMISES = [
  { tag: "Quantité", bg: "#e3f3e1", txt: "Des tarifs préférentiels pour les commandes groupées ou les grandes quantités." },
  { tag: "Pros", bg: "#d6ecd2", txt: "Des conditions spéciales pour les entreprises, associations et revendeurs." },
  { tag: "Promos", bg: "#c8e7c5", txt: "Ponctuellement, des réductions et offres spéciales sur une sélection de créations." },
  { tag: "Fidélité", bg: "#ffffff", txt: "Des avantages pour nos clients réguliers. Merci de revenir nous voir !" }
];

const FAQ = [
  ["Peut-on commander une seule pièce ?", "Oui, bien sûr. Nous réalisons des pièces uniques comme des petites et moyennes séries, pour les particuliers comme pour les pros."],
  ["Puis-je envoyer ma propre photo ou mon logo ?", "Oui. Envoyez-le en bonne qualité (photo nette, ou logo en PNG, SVG ou PDF). Si besoin, nous retravaillons le fichier."],
  ["Est-ce que je vois le résultat avant la fabrication ?", "Toujours. Vous recevez une maquette à valider. Rien n'est fabriqué sans votre accord."],
  ["Quels sont les délais ?", "En général quelques jours pour une pièce, selon le produit et la quantité. Pour une date précise (mariage, anniversaire, Noël), indiquez-la : on s'organise."],
  ["Faut-il venir à l'atelier ?", "Non. Tout se fait à distance par WhatsApp ou e-mail. Vous récupérez votre commande à Aigle ou vous la recevez par la poste."],
  ["L'impression sur textile tient-elle au lavage ?", "Oui. L'impression DTF est souple et résistante. Lavez le vêtement à l'envers, à 30 °C, et évitez le sèche-linge."],
  ["Comment puis-je payer ?", "Par TWINT, par virement bancaire ou en espèces lors du retrait. Pour les commandes personnalisées, un acompte de 30 % est demandé à la validation ; le solde de 70 % est à régler avant l'expédition ou lors du retrait."],
  ["Livrez-vous à l'étranger ?", "Oui, nous expédions en Suisse et à l'international. Les frais de livraison sont communiqués avant la confirmation. Pour l'étranger, des droits de douane peuvent s'ajouter."],
  ["Puis-je retourner un produit personnalisé ?", "Un produit personnalisé n'est ni repris ni échangé pour un simple changement d'avis. En cas de défaut, d'erreur de notre part ou de non-conformité, nous trouvons une solution : réparation, remplacement ou remboursement."],
  ["Combien ça coûte ?", "Le prix dépend du support, de la technique et de la quantité. Le devis est gratuit et sans engagement."]
];

/* ---------- Ajuste la taille des textes SVG ---------- */
function ajuster(root = document) {
  $$("text[data-max]", root).forEach(el => {
    try {
      const max = +el.dataset.max;
      let size = parseFloat(el.getAttribute("font-size"));
      const w = el.getComputedTextLength();
      if (w > max) el.setAttribute("font-size", (size * max / w).toFixed(1));
      else if (w < max * 0.6 && el.dataset.base) el.setAttribute("font-size", Math.min(+el.dataset.base, size * (max * 0.85) / w).toFixed(1));
    } catch (e) { /* rien */ }
  });
}

/* ---------- Coordonnées ---------- */
function coordonnees() {
  const salut = "Bonjour Duo Design ! J'aimerais avoir des informations sur vos créations personnalisées.";
  $$("[data-wa]").forEach(a => { a.href = wa(salut); a.target = "_blank"; a.rel = "noopener"; });
  $$("[data-mail]").forEach(a => { a.href = `mailto:${CONFIG.email}`; });
  $$("[data-insta]").forEach(a => { a.href = CONFIG.instagram; });
  $$("[data-phone-text]").forEach(el => { el.textContent = CONFIG.telephoneAffiche; });
  $$("[data-email-text]").forEach(el => { el.textContent = CONFIG.email; });
  $$("[data-insta-text]").forEach(el => { el.textContent = CONFIG.instagramAffiche; });
  $$("[data-legal]").forEach(el => { el.textContent = CONFIG.responsable; });
  $("#year").textContent = new Date().getFullYear();
}

/* ---------- Menu ---------- */
function menu() {
  const b = $("#burger"), nav = $("#nav"), top = $("#top");
  const fermer = () => { nav.classList.remove("open"); b.setAttribute("aria-expanded", "false"); document.body.classList.remove("locked"); };
  b.addEventListener("click", () => {
    const o = nav.classList.toggle("open");
    b.setAttribute("aria-expanded", String(o));
    document.body.classList.toggle("locked", o);
  });
  $$("a", nav).forEach(a => a.addEventListener("click", fermer));
  document.addEventListener("keydown", e => { if (e.key === "Escape") fermer(); });
  const onScroll = () => top.classList.toggle("is-scrolled", scrollY > 30);
  onScroll(); addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- Bandeau ---------- */
function bandeau() {
  const mots = ["Gravure laser", "Impression DTF", "Sublimation", "Bois", "Verre", "Ardoise", "Plexiglas", "Textile", "Mugs", "Gourdes", "Cadeaux uniques"];
  const ligne = mots.map(m => `<span>${m}</span><i>★</i>`).join("");
  $("#bandTrack").innerHTML = ligne + ligne;
  const mots2 = ["Anniversaire", "Mariage", "Naissance", "Noël", "Entreprise", "Baptême", "Fête", "Pour faire plaisir"];
  const l2 = mots2.map(m => `<span>${m}</span><i>♥</i>`).join("");
  $("#bandTrack2").innerHTML = l2 + l2;
}

/* ---------- Aperçu en direct ---------- */
const essai = { objet: "gourde", font: "manuscrite", couleur: 0 };
function rendreEssai() {
  const texte = $("#tryText").value.trim() || "Votre prénom";
  const o = OBJETS[essai.objet];
  const stage = $("#stage");
  stage.style.setProperty("--stage", o.fond);
  const coul = COULEURS[essai.couleur];
  stage.innerHTML = o.svg(texte, essai.font, coul.c ? { encre: coul.c } : {});
  ajuster(stage);
  $("#tryInfo").innerHTML = `<b>${esc(o.nom)}</b> · technique : ${esc(o.tech)} · écriture ${esc(FONTS[essai.font].label.toLowerCase())} · ${esc(COULEURS[essai.couleur].nom.toLowerCase())}`;
}
const OBJETS_3D = ["tshirt", "mug"];
const nomObjet = k => OBJETS[k].nom.split(" ")[0] + (OBJETS_3D.includes(k) ? " 3D" : "");
function choisirObjet(k) {
  const avant = essai.objet, etait3D = OBJETS_3D.includes(avant), est3D = OBJETS_3D.includes(k);
  essai.objet = k;
  $$("#pickProduct button, #crTabs button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.k === k)));
  const studio = $("#essayer .studio"), box = $("#cr3dBox");
  if (est3D) {
    if (!etait3D) {
      const t = $("#tryText").value.trim();
      if (t) { cr.d.devant.texte = t; cr.d.mug.texte = t; }
    }
    studio.hidden = true; box.hidden = false;
    crChoisirProduit(k);
  } else {
    if (etait3D) {
      const t = (cr.d[crCle()].texte || "").trim();
      if (t) $("#tryText").value = t.slice(0, 18);
    }
    box.hidden = true; studio.hidden = false;
    rendreEssai();
  }
  if (avant !== k && (etait3D !== est3D)) $("#essayer").scrollIntoView({ behavior: "smooth", block: "start" });
}
function boutons(id, liste, cle, label) {
  const box = $(id);
  box.innerHTML = liste.map(k => `<button type="button" data-k="${k}" aria-pressed="${essai[cle] === k}">${label(k)}</button>`).join("");
  box.addEventListener("click", e => {
    const btn = e.target.closest("button"); if (!btn) return;
    if (cle === "objet") { choisirObjet(btn.dataset.k); return; }
    essai[cle] = btn.dataset.k;
    $$("button", box).forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
    rendreEssai();
  });
}
function initEssai() {
  boutons("#pickProduct", ESSAI, "objet", nomObjet);
  boutons("#pickFont", Object.keys(FONTS), "font", k => FONTS[k].label);
  const sw = $("#pickColor");
  sw.innerHTML = COULEURS.map((c, i) => `<button type="button" data-i="${i}" aria-label="${c.nom}" title="${c.nom}" aria-pressed="${i === 0}" style="--c:${c.vue || c.c}"></button>`).join("");
  sw.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    essai.couleur = +b.dataset.i;
    $$("button", sw).forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    rendreEssai();
  });
  $("#tryText").addEventListener("input", rendreEssai);
  $("#tryOrder").addEventListener("click", () => {
    const o = OBJETS[essai.objet];
    const texte = $("#tryText").value.trim();
    preremplir(o.nom, "", texte ? `Texte : « ${texte} », écriture ${FONTS[essai.font].label.toLowerCase()}, couleur ${COULEURS[essai.couleur].nom.toLowerCase()}.` : "", o.tech);
  });
  rendreEssai();
}

/* ---------- Techniques, galerie, occasions, FAQ ---------- */
function techniques() {
  $("#techGrid").innerHTML = TECH.map(t => `
    <article class="tcard rv" style="--bg:${t.bg}">
      <img class="tcard__img" src="assets/galerie/${t.img}.webp" alt="${t.titre}" loading="lazy">
      <div class="tcard__ico"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${t.ico}</svg></div>
      <h3>${t.titre}</h3><p>${t.texte}</p>
      <ul class="tags">${t.tags.map(x => `<li>${x}</li>`).join("")}</ul>
    </article>`).join("");
}

function galerie() {
  const grille = $("#grid"), plus = $("#more");
  let filtre = "tout", montres = PAR_PAGE;
  const compte = k => k === "tout" ? PHOTOS.length : PHOTOS.filter(p => p.c === k).length;
  $("#filters").innerHTML = Object.entries(CATS).map(([k, v], i) => `<button type="button" role="tab" data-f="${k}" aria-selected="${i === 0}">${v} <small>${compte(k)}</small></button>`).join("");
  const rendre = () => {
    const liste = PHOTOS.map((p, i) => ({ ...p, i })).filter(p => filtre === "tout" || p.c === filtre);
    grille.innerHTML = liste.slice(0, montres).map(p => `
      <button type="button" class="ph on" data-i="${p.i}" aria-label="Voir : ${esc(p.t)}">
        <img src="assets/galerie/${p.f}.webp" alt="${esc(p.t)}" loading="lazy">
        <span class="ph__cap"><b>${esc(p.t)}</b><small>${esc(CATS[p.c])}</small></span>
      </button>`).join("");
    plus.hidden = liste.length <= montres;
    plus.textContent = `Voir plus de réalisations (${liste.length - montres})`;
  };
  $("#filters").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#filters button").forEach(x => x.setAttribute("aria-selected", String(x === b)));
    filtre = b.dataset.f; montres = PAR_PAGE; rendre();
  });
  plus.addEventListener("click", () => { montres += PAR_PAGE; rendre(); });

  // Grande image
  const box = $("#lightbox"); let cur = 0, vue = [];
  const montrer = i => {
    cur = i; const p = PHOTOS[vue[cur]];
    $("#lbImg").src = `assets/galerie/${p.f}.webp`; $("#lbImg").alt = p.t;
    $("#lbTitre").textContent = p.t; $("#lbCat").textContent = `${CATS[p.c]} · ${p.x}`;
  };
  grille.addEventListener("click", e => {
    const c = e.target.closest(".ph"); if (!c) return;
    vue = PHOTOS.map((p, i) => i).filter(i => filtre === "tout" || PHOTOS[i].c === filtre);
    montrer(vue.indexOf(+c.dataset.i));
    box.showModal ? box.showModal() : box.setAttribute("open", "");
  });
  $("#lbPrev").addEventListener("click", () => montrer((cur - 1 + vue.length) % vue.length));
  $("#lbNext").addEventListener("click", () => montrer((cur + 1) % vue.length));
  $("#lbClose").addEventListener("click", () => box.close());
  box.addEventListener("click", e => { if (e.target === box) box.close(); });
  box.addEventListener("keydown", e => { if (e.key === "ArrowLeft") $("#lbPrev").click(); if (e.key === "ArrowRight") $("#lbNext").click(); });
  $("#lbOrder").addEventListener("click", () => {
    const p = PHOTOS[vue[cur]]; box.close();
    preremplir(p.p, "", `Je voudrais un modèle comme « ${p.t} » vu sur le site.`, p.x);
  });
  rendre();
}

function occasions() {
  $("#occGrid").innerHTML = OCCASIONS.map(o => `
    <button type="button" class="rv" style="--bg:${o.bg}" data-occ="${o.nom}">
      <span class="occ__ico"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${o.ico}</svg></span>
      <span><strong>${o.nom}</strong><small>${o.txt}</small></span>
    </button>`).join("");
  $("#occGrid").addEventListener("click", e => {
    const b = e.target.closest("button"); if (b) preremplir("", b.dataset.occ);
  });
}

function choix() {
  $$("[data-chips]").forEach(box => {
    const c = CHOIX[box.dataset.chips];
    box.innerHTML = c.items.map(v => `<label><input type="${c.type}" name="${box.dataset.chips}" value="${v}"><span>${v}</span></label>`).join("");
  });
}

function remises() {
  $("#dealsGrid").innerHTML = REMISES.map(r => `<div class="deal rv"><span class="deal__tag" style="--bg:${r.bg}">${r.tag}</span><p>${r.txt}</p></div>`).join("");
}

function faq() {
  $("#faqList").innerHTML = FAQ.map(([q, r]) => `<details class="rv"><summary>${q}</summary><p>${r}</p></details>`).join("");
}

/* ---------- Formulaire de devis ---------- */
function preremplir(produit, occasion, idee, technique, quantite) {
  const f = $("#devisForm");
  if (!f) {
    try { sessionStorage.setItem("devisPre", JSON.stringify([produit, occasion, idee, technique, quantite])); } catch (e) {}
    location.href = "devis.html";
    return;
  }
  if (quantite) f.quantite.value = quantite;
  if (produit) f.produit.value = produit;
  if (occasion) f.occasion.value = occasion;
  if (idee) f.message.value = idee;
  if (technique) {
    const r = $$('input[name="technique"]', f).find(x => technique.startsWith(x.value));
    if (r) r.checked = true;
  }
  $("#devis").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => f.prenom.focus({ preventScroll: true }), 700);
}

function message(f) {
  const d = new FormData(f);
  const tous = (n) => d.getAll(n).join(", ");
  const date = d.get("date") ? new Date(d.get("date") + "T12:00").toLocaleDateString("fr-CH", { day: "numeric", month: "long", year: "numeric" }) : "";
  const nom = [d.get("prenom").trim(), d.get("nom").trim()].filter(Boolean).join(" ");
  const l = ["Bonjour Duo Design ! ✨", `Je m'appelle ${nom} et j'aimerais un devis.`, ""];
  const ajout = (label, val) => { if (val && String(val).trim()) l.push(`${label} : ${String(val).trim()}`); };
  l.push("— Ma création —");
  ajout("🎁 Produit", d.get("produit"));
  ajout("🔢 Quantité", d.get("quantite") || 1);
  ajout("📏 Dimensions", d.get("dimensions"));
  ajout("🛠️ Technique", d.get("technique"));
  ajout("✏️ Personnalisation", tous("perso"));
  ajout("💬 Texte / message", d.get("message"));
  l.push("", "— Mes préférences —");
  ajout("🎨 Style", tous("style"));
  ajout("🌈 Couleurs", tous("couleurs"));
  ajout("✨ Finition", d.get("finition"));
  ajout("🎉 Occasion", d.get("occasion"));
  l.push("", "— Budget et réception —");
  ajout("💰 Budget", d.get("budget"));
  ajout("📅 Réception souhaitée", date);
  ajout("📦 Livraison", d.get("livraison"));
  ajout("💡 Autres envies", d.get("envies"));
  l.push("", "— Mes coordonnées —");
  ajout("📧 E-mail", d.get("email"));
  ajout("📞 Téléphone", d.get("tel"));
  l.push(`🔔 Nouveautés et offres : ${d.get("nouveautes") ? "oui, je veux être informé(e)" : "non merci"}`);
  return l.join("\n");
}

function formulaire() {
  const f = $("#devisForm");
  const dl = $("#produits");
  if (dl) dl.innerHTML = [...new Set(PHOTOS.map(p => p.p).concat(Object.values(OBJETS).map(o => o.nom)))].map(n => `<option value="${esc(n)}">`).join("");
  const t = new Date();
  f.date.min = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
  f.addEventListener("input", e => { if (e.target.value.trim()) e.target.classList.remove("bad"); });
  f.addEventListener("submit", e => {
    e.preventDefault();
    let premier = null;
    ["prenom", "produit", "message"].forEach(n => {
      const vide = !f[n].value.trim();
      f[n].classList.toggle("bad", vide);
      if (vide && !premier) premier = f[n];
    });
    $("#formError").textContent = premier ? "Merci de remplir les champs marqués d'une étoile (*)." : "";
    if (premier) { premier.focus(); return; }
    window.open(wa(message(f)), "_blank", "noopener");
  });
  $("#mailLink").addEventListener("click", e => {
    e.preventDefault();
    const corps = f.prenom.value.trim() && f.produit.value.trim() ? message(f) : "Bonjour Duo Design,\n\nJ'aimerais un devis pour : \n\nMerci !";
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Demande de devis – Duo Design")}&body=${encodeURIComponent(corps)}`;
  });
}

/* ---------- Mentions légales ---------- */
function mentions() {
  const d = $("#legal");
  $("#openLegal").addEventListener("click", e => { e.preventDefault(); d.showModal ? d.showModal() : d.setAttribute("open", ""); });
  $("#closeLegal").addEventListener("click", () => d.close ? d.close() : d.removeAttribute("open"));
  d.addEventListener("click", e => { if (e.target === d) d.close(); });
}

/* ---------- Apparition au défilement ---------- */
function apparitions() {
  const els = $$(".rv");
  if (!("IntersectionObserver" in window)) { els.forEach(el => el.classList.add("on")); return; }
  const obs = new IntersectionObserver(list => list.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("on"); obs.unobserve(en.target); }
  }), { threshold: .1 });
  els.forEach(el => obs.observe(el));
}

/* ---------- Atelier 3D : t-shirt sur mannequin et mug ---------- */
const CR_COULEURS_TSHIRT = ["#ffffff", "#1d1d1f", "#7a1220", "#d62828", "#f77f00", "#f6c1cc", "#f4d35e", "#7bc043", "#1d5fbf", "#6c8ebf", "#1b4d2e", "#2b2364", "#9a9a9a", "#945f40", "#c8e7c5"];
const CR_COULEURS_MUG = ["#ffffff", "#2e8b57", "#1d6fd1", "#f2c230", "#d62828", "#1d1d1f", "#f6c1cc", "#945f40"];
const CR_TAILLES = ["XS", "S", "M", "L", "XL", "XXL", "Enfant"];
const CR_MOTIFS = {
  coeur: '<path d="M50 88S8 62 8 34a21 21 0 0 1 42-6 21 21 0 0 1 42 6c0 28-42 54-42 54z" fill="#d62828"/>',
  couronne: '<path d="M10 75l8-45 20 22 12-32 12 32 20-22 8 45z" fill="#d9a521" stroke="#7a5a10" stroke-width="3"/><rect x="10" y="75" width="80" height="12" rx="3" fill="#d9a521"/>',
  montagne: '<path d="M4 86l30-50 14 20 16-30 32 60z" fill="#1f3b2d"/><path d="M48 26l-7 12 7-2 7 4z" fill="#fff"/><circle cx="78" cy="22" r="8" fill="#f4b400"/>',
  etoile: '<path d="M50 6l12 28 30 3-23 20 7 30-26-16-26 16 7-30L8 37l30-3z" fill="#f4b400" stroke="#9a6b00" stroke-width="3"/>',
  suisse: '<rect x="8" y="8" width="84" height="84" rx="10" fill="#d52b1e"/><path d="M41 22h18v19h19v18H59v19H41V59H22V41h19z" fill="#fff"/>',
  patte: '<g fill="#3b2416"><ellipse cx="50" cy="66" rx="20" ry="16"/><circle cx="24" cy="44" r="9"/><circle cx="40" cy="28" r="9"/><circle cx="60" cy="28" r="9"/><circle cx="76" cy="44" r="9"/></g>'
};
const CR_NOMS_MOTIFS = { coeur: "Cœur", couronne: "Couronne", montagne: "Montagne", etoile: "Étoile", suisse: "Suisse", patte: "Patte" };

const crDesignVide = (couleurTexte = "#1f1b14") => ({ texte: "", font: "Caveat", couleurTexte, taille: 56, texteY: 72, img: null, imgNom: "", imgTaille: 55, imgY: 38 });
const cr = {
  prod: "tshirt", side: "devant", couleur: "#ffffff", couleurMug: "#2e8b57", taille: "M",
  rot: 0, auto: true, vise: null,
  d: { devant: { ...crDesignVide(), texte: "Duo Design" }, dos: crDesignVide(), mug: { ...crDesignVide(), texte: "Votre prénom", taille: 62, texteY: 70 } }
};
const crCle = () => cr.prod === "mug" ? "mug" : cr.side;

/* Textures (le design est peint à plat puis enroulé autour du modèle) */
const TEX_W = 1024, TEX_H = 512;
const crTex = document.createElement("canvas"); crTex.width = TEX_W; crTex.height = TEX_H;
const crTctx = crTex.getContext("2d", { willReadFrequently: true });
let crPix = null;

function crPeindreDesign(ctx, d, cx, top, w, h) {
  if (d.img) {
    const s = w * d.imgTaille / 100, r = d.img.width / d.img.height;
    const iw = r >= 1 ? s : s * r, ih = r >= 1 ? s / r : s;
    ctx.drawImage(d.img, cx - iw / 2, top + h * d.imgY / 100 - ih / 2, iw, ih);
  }
  if (d.texte) {
    ctx.fillStyle = d.couleurTexte; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    let fs = d.taille * (w / 300);
    const style = d.font === "Playfair Display" ? "italic 700 " : (d.font === "Caveat" ? "700 " : "400 ");
    ctx.font = `${style}${fs}px "${d.font}", Georgia, serif`;
    const mw = ctx.measureText(d.texte).width;
    if (mw > w * 1.05) { fs *= (w * 1.05) / mw; ctx.font = `${style}${fs}px "${d.font}", Georgia, serif`; }
    ctx.fillText(d.texte, cx, top + h * d.texteY / 100);
  }
}

function crConstruireTexture() {
  const c = crTctx;
  if (cr.prod === "tshirt") {
    c.fillStyle = cr.couleur; c.fillRect(0, 0, TEX_W, TEX_H);
    // devant : centre de la texture ; dos : sur les deux bords (raccord)
    crPeindreDesign(c, cr.d.devant, TEX_W * 0.5, TEX_H * 0.1, TEX_W * 0.22, TEX_H * 0.62);
    c.save(); c.beginPath(); c.rect(0, 0, TEX_W, TEX_H); c.clip();
    crPeindreDesign(c, cr.d.dos, 0, TEX_H * 0.1, TEX_W * 0.22, TEX_H * 0.62);
    crPeindreDesign(c, cr.d.dos, TEX_W, TEX_H * 0.1, TEX_W * 0.22, TEX_H * 0.62);
    c.restore();
  } else {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, TEX_W, TEX_H);
    crPeindreDesign(c, cr.d.mug, TEX_W * 0.5, TEX_H * 0.08, TEX_W * 0.34, TEX_H * 0.84);
  }
  crPix = c.getImageData(0, 0, TEX_W, TEX_H).data;
}

/* Rendu 3D maison : chaque ligne du modèle est un cercle, on retrouve l'angle de chaque pixel visible */
const crCan = $("#cr3d");
const crCtx = crCan ? crCan.getContext("2d") : null;
let crImg = null;

function crProfilBuste(v) { // rayon du buste selon la hauteur (0 = épaules, 1 = bas du t-shirt)
  const pts = [[0, .5], [.05, .86], [.12, 1], [.3, 1], [.55, .9], [.8, .93], [1, .97]];
  for (let i = 1; i < pts.length; i++) if (v <= pts[i][0]) {
    const [a, ra] = pts[i - 1], [b, rb] = pts[i], t = (v - a) / (b - a), s = t * t * (3 - 2 * t);
    return ra + (rb - ra) * s;
  }
  return pts[pts.length - 1][1];
}

function crCylindre(img, W, cx, y0, hauteur, rayonDe, vTex0, vTex1, rot, ombre) {
  const data = img.data;
  for (let y = 0; y < hauteur; y++) {
    const v = y / hauteur, r = rayonDe(v), ty = Math.min(TEX_H - 1, Math.floor((vTex0 + v * (vTex1 - vTex0)) * TEX_H));
    const py = y0 + y; if (py < 0 || py >= img.height) continue;
    const xr = Math.floor(r);
    for (let x = -xr; x <= xr; x++) {
      const s = x / r; if (s <= -1 || s >= 1) continue;
      const beta = Math.asin(s);
      let u = ((beta - rot) / (2 * Math.PI) + 0.5) % 1; if (u < 0) u += 1;
      const ti = (ty * TEX_W + Math.floor(u * TEX_W)) * 4;
      const c = Math.cos(beta);
      const lum = Math.min(1.12, (0.42 + 0.58 * c + 0.18 * Math.max(0, -s) * c) * ombre(v));
      const pi = (py * W + cx + x) * 4;
      data[pi] = Math.min(255, crPix[ti] * lum); data[pi + 1] = Math.min(255, crPix[ti + 1] * lum); data[pi + 2] = Math.min(255, crPix[ti + 2] * lum); data[pi + 3] = 255;
    }
  }
}

function crDessiner() {
  if (!crCtx || !crPix) return;
  const W = crCan.width, H = crCan.height, k = W / 360, c = crCtx;
  c.clearRect(0, 0, W, H);
  if (!crImg || crImg.width !== W) crImg = c.createImageData(W, H);
  crImg.data.fill(0);
  const rot = cr.rot;
  if (cr.prod === "tshirt") {
    const cx = Math.round(W / 2), top = Math.round(96 * k), ht = Math.round(250 * k), R = 104 * k;
    // manches : derrière ou devant le buste selon la rotation
    const manche = (cote, avant) => {
      const a = rot + cote * Math.PI / 2, z = Math.cos(a), sx = Math.sin(a);
      if ((z > 0) !== avant) return;
      const x = cx + sx * R * 0.93, y = top + 18 * k, vis = Math.abs(sx);
      c.save(); c.translate(x, y); c.rotate(sx * 0.42);
      const lw = 30 * k * (0.45 + 0.55 * vis), lh = 62 * k;
      const g = c.createLinearGradient(-lw, 0, lw, 0);
      g.addColorStop(0, crAssombrir(cr.couleur, .72)); g.addColorStop(.5, crAssombrir(cr.couleur, z > 0 ? 1.02 : .85)); g.addColorStop(1, crAssombrir(cr.couleur, .68));
      c.fillStyle = g;
      c.beginPath(); c.moveTo(-lw * .7, 0); c.lineTo(lw * .7, 0); c.lineTo(lw, lh); c.quadraticCurveTo(0, lh + 8 * k, -lw, lh); c.closePath(); c.fill();
      // ouverture de la manche
      c.beginPath(); c.ellipse(0, lh + 2 * k, lw * .95, (4 + 10 * (1 - vis)) * k, 0, 0, Math.PI * 2); c.fillStyle = crAssombrir(cr.couleur, .55); c.fill();
      c.restore();
    };
    // socle et pied
    c.fillStyle = "#3a2a20"; c.fillRect(cx - 5 * k, top + ht - 4 * k, 10 * k, 90 * k);
    c.beginPath(); c.ellipse(cx, top + ht + 88 * k, 70 * k, 13 * k, 0, 0, Math.PI * 2); c.fillStyle = "#2b1d15"; c.fill();
    manche(1, false); manche(-1, false);
    crCylindre(crImg, W, cx, top, ht, v => R * crProfilBuste(v), 0, 1, rot, v => 1 - 0.18 * Math.max(0, v - .85) / .15);
    const tmp = document.createElement("canvas"); tmp.width = W; tmp.height = H; tmp.getContext("2d").putImageData(crImg, 0, 0);
    c.drawImage(tmp, 0, 0);
    manche(1, true); manche(-1, true);
    // cou du mannequin et col
    const g = c.createLinearGradient(cx - 26 * k, 0, cx + 26 * k, 0); g.addColorStop(0, "#c9a27c"); g.addColorStop(.5, "#ecd3b4"); g.addColorStop(1, "#b88d65");
    c.fillStyle = g; c.beginPath(); c.moveTo(cx - 24 * k, top + 6 * k); c.lineTo(cx - 20 * k, top - 46 * k); c.quadraticCurveTo(cx, top - 58 * k, cx + 20 * k, top - 46 * k); c.lineTo(cx + 24 * k, top + 6 * k); c.fill();
    c.beginPath(); c.ellipse(cx, top - 50 * k, 20 * k, 6 * k, 0, 0, Math.PI * 2); c.fillStyle = "#a87c55"; c.fill();
    c.beginPath(); c.ellipse(cx, top + 6 * k, 30 * k, 9 * k, 0, 0, Math.PI); c.lineWidth = 5 * k; c.strokeStyle = crAssombrir(cr.couleur, .75); c.stroke();
  } else {
    const cx = Math.round(W / 2), top = Math.round(130 * k), ht = Math.round(210 * k), R = 100 * k;
    const ah = rot - Math.PI / 2, zh = Math.cos(ah), xh = Math.sin(ah);
    const anse = () => {
      c.save(); c.translate(cx + xh * (R + 22 * k), top + ht / 2); c.scale(Math.max(.15, Math.abs(xh)), 1);
      c.beginPath(); c.ellipse(0, 0, 34 * k, 62 * k, 0, 0, Math.PI * 2); c.lineWidth = 20 * k; c.strokeStyle = crAssombrir(cr.couleurMug, zh > 0 ? 1 : .7); c.stroke(); c.restore();
    };
    c.beginPath(); c.ellipse(cx, top + ht + 10 * k, R * 1.05, 16 * k, 0, 0, Math.PI * 2); c.fillStyle = "rgba(40,22,10,.18)"; c.fill();
    if (zh <= 0) anse();
    crCylindre(crImg, W, cx, top, ht, () => R, 0, 1, rot, () => 1);
    const tmp = document.createElement("canvas"); tmp.width = W; tmp.height = H; tmp.getContext("2d").putImageData(crImg, 0, 0);
    c.drawImage(tmp, 0, 0);
    // bas arrondi et bord
    c.beginPath(); c.ellipse(cx, top + ht, R, 14 * k, 0, 0, Math.PI); c.fillStyle = "#d9d6d0"; c.fill();
    c.beginPath(); c.ellipse(cx, top, R, 18 * k, 0, 0, Math.PI * 2); c.fillStyle = cr.couleurMug; c.fill();
    c.beginPath(); c.ellipse(cx, top + 3 * k, R - 9 * k, 13 * k, 0, 0, Math.PI * 2); c.fillStyle = crAssombrir(cr.couleurMug, .6); c.fill();
    c.beginPath(); c.ellipse(cx, top, R, 18 * k, 0, 0, Math.PI * 2); c.lineWidth = 3 * k; c.strokeStyle = "rgba(255,255,255,.7)"; c.stroke();
    if (zh > 0) anse();
  }
}

function crAssombrir(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.round(((n >> 16) & 255) * f)), g = Math.min(255, Math.round(((n >> 8) & 255) * f)), b = Math.min(255, Math.round((n & 255) * f));
  return `rgb(${r},${g},${b})`;
}

function crMaj() { crConstruireTexture(); crDessiner(); }

function crRemplirChamps() {
  const d = cr.d[crCle()];
  $("#crText").value = d.texte; $("#crFont").value = d.font; $("#crTextColor").value = d.couleurTexte;
  $("#crTextSize").value = d.taille; $("#crTextY").value = d.texteY; $("#crImgSize").value = d.imgTaille; $("#crImgY").value = d.imgY;
}

function crCouleurs() {
  const liste = cr.prod === "mug" ? CR_COULEURS_MUG : CR_COULEURS_TSHIRT, act = cr.prod === "mug" ? cr.couleurMug : cr.couleur;
  $("#crColorLabel").textContent = cr.prod === "mug" ? "Couleur de l'intérieur et de l'anse" : "Couleur du t-shirt";
  $("#crColors").innerHTML = liste.map(h => `<button type="button" style="--c:${h}" data-c="${h}" aria-label="Couleur ${h}" aria-pressed="${h === act}"></button>`).join("")
    + `<label class="cr__custom" title="Couleur personnalisée"><input type="color" id="crCustom" value="${act}"><span>+</span></label>`;
}

function crChoisirProduit(p) {
  cr.prod = p;
  $("#crSides").hidden = p === "mug"; $("#crSizesBox").hidden = p === "mug"; $("#crFace").hidden = p === "mug";
  $("#crTextColor").value = cr.d[crCle()].couleurTexte;
  crCouleurs(); crRemplirChamps(); crMaj();
}
function initCreer() {
  if (!crCan) return;
  const dpr = Math.min(1.5, window.devicePixelRatio || 1);
  crCan.width = Math.round(360 * dpr); crCan.height = Math.round(460 * dpr);
  crCouleurs();
  $("#crMotifs").innerHTML = Object.entries(CR_MOTIFS).map(([k, svg]) => `<button type="button" data-m="${k}" aria-label="${CR_NOMS_MOTIFS[k]}"><svg viewBox="0 0 100 100">${svg}</svg></button>`).join("") + `<button type="button" data-m="" aria-label="Aucune image" class="cr__none">Aucun</button>`;
  $("#crSizes").innerHTML = CR_TAILLES.map(t => `<label><input type="radio" name="crTaille" value="${t}" ${t === cr.taille ? "checked" : ""}><span>${t}</span></label>`).join("");
  crRemplirChamps();

  const lier = (id, cle, num) => $(id).addEventListener("input", e => { cr.d[crCle()][cle] = num ? +e.target.value : e.target.value; crMaj(); });
  lier("#crText", "texte"); lier("#crFont", "font"); lier("#crTextColor", "couleurTexte");
  lier("#crTextSize", "taille", true); lier("#crTextY", "texteY", true); lier("#crImgSize", "imgTaille", true); lier("#crImgY", "imgY", true);

  $("#crColors").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (cr.prod === "mug") cr.couleurMug = b.dataset.c; else cr.couleur = b.dataset.c;
    $$("#crColors button").forEach(x => x.setAttribute("aria-pressed", String(x === b))); crMaj();
  });
  $("#crColors").addEventListener("input", e => {
    if (e.target.id !== "crCustom") return;
    if (cr.prod === "mug") cr.couleurMug = e.target.value; else cr.couleur = e.target.value;
    $$("#crColors button").forEach(x => x.setAttribute("aria-pressed", "false")); crMaj();
  });

  $("#crMotifs").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const d = cr.d[crCle()];
    if (!b.dataset.m) { d.img = null; d.imgNom = ""; crMaj(); return; }
    const im = new Image();
    im.onload = () => { d.img = im; d.imgNom = `motif ${CR_NOMS_MOTIFS[b.dataset.m]}`; crMaj(); };
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="400" height="400">${CR_MOTIFS[b.dataset.m]}</svg>`);
  });
  $("#crFile").addEventListener("change", e => {
    const f = e.target.files && e.target.files[0]; if (!f) return;
    const lecteur = new FileReader();
    lecteur.onload = () => { const im = new Image(); im.onload = () => { const d = cr.d[crCle()]; d.img = im; d.imgNom = `image « ${f.name} »`; crMaj(); }; im.src = lecteur.result; };
    lecteur.readAsDataURL(f); e.target.value = "";
  });

  const versRot = (cible) => { cr.vise = cible; cr.auto = false; $("#crSpin").setAttribute("aria-pressed", "false"); };
  const tabs = $("#crTabs");
  tabs.innerHTML = ESSAI.map(k => `<button type="button" data-k="${k}" aria-pressed="${k === cr.prod}">${nomObjet(k)}</button>`).join("");
  tabs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) choisirObjet(b.dataset.k); });
  $$("#crSides button").forEach(b => b.addEventListener("click", () => {
    cr.side = b.dataset.side;
    $$("#crSides button").forEach(x => x.setAttribute("aria-selected", String(x === b)));
    crRemplirChamps(); versRot(cr.side === "dos" ? Math.PI : 0);
  }));
  $("#crFace").addEventListener("click", () => {
    const dos = Math.cos(cr.rot) > 0;
    versRot(dos ? Math.PI : 0); $("#crFace").textContent = dos ? "Voir le devant" : "Voir le dos";
  });
  $("#crSpin").addEventListener("click", () => { cr.auto = !cr.auto; cr.vise = null; $("#crSpin").setAttribute("aria-pressed", String(cr.auto)); });
  $("#crLeft").addEventListener("click", () => versRot(cr.rot - Math.PI / 4));
  $("#crRight").addEventListener("click", () => versRot(cr.rot + Math.PI / 4));

  // glisser pour tourner
  let x0 = null, r0 = 0;
  crCan.addEventListener("pointerdown", e => { x0 = e.clientX; r0 = cr.rot; cr.auto = false; cr.vise = null; $("#crSpin").setAttribute("aria-pressed", "false"); crCan.setPointerCapture(e.pointerId); });
  crCan.addEventListener("pointermove", e => { if (x0 === null) return; cr.rot = r0 + (e.clientX - x0) / 90; crDessiner(); });
  crCan.addEventListener("pointerup", () => { x0 = null; });
  crCan.addEventListener("pointercancel", () => { x0 = null; });

  // animation (seulement si l'atelier est visible)
  let visible = false;
  new IntersectionObserver(l => { visible = l[0].isIntersecting; }).observe(crCan);
  const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduit) cr.auto = false, $("#crSpin").setAttribute("aria-pressed", "false");
  let avant = performance.now();
  const boucle = t => {
    const dt = Math.min(50, t - avant); avant = t;
    if (visible) {
      if (cr.auto) { cr.rot += dt * 0.0007; crDessiner(); }
      else if (cr.vise !== null) {
        let diff = cr.vise - cr.rot; diff = Math.atan2(Math.sin(diff), Math.cos(diff));
        if (Math.abs(diff) < 0.01) { cr.rot = cr.vise; cr.vise = null; } else cr.rot += diff * Math.min(1, dt * 0.008);
        crDessiner();
      }
    }
    requestAnimationFrame(boucle);
  };
  requestAnimationFrame(boucle);

  $("#crDownload").addEventListener("click", e => {
    try { e.currentTarget.href = crCan.toDataURL("image/png"); } catch (err) { e.preventDefault(); }
  });
  $("#crOrder").addEventListener("click", () => {
    const desc = (nom, d) => {
      const p = [];
      if (d.texte) p.push(`texte « ${d.texte} » (police ${$("#crFont").querySelector(`option[value="${d.font}"]`).textContent.toLowerCase()}, couleur ${d.couleurTexte})`);
      if (d.imgNom) p.push(d.imgNom);
      return p.length ? `${nom} : ${p.join(", ")}` : "";
    };
    const qte = +$("#crQty").value || 1;
    let produit, idee;
    if (cr.prod === "mug") {
      produit = "Mug personnalisé";
      idee = [`Mug intérieur et anse couleur ${cr.couleurMug}`, desc("Design", cr.d.mug)].filter(Boolean).join(". ");
    } else {
      cr.taille = ($('input[name="crTaille"]:checked') || {}).value || "M";
      produit = "T-shirt personnalisé";
      idee = [`T-shirt couleur ${cr.couleur}, taille ${cr.taille}`, desc("Devant", cr.d.devant), desc("Dos", cr.d.dos)].filter(Boolean).join(". ");
    }
    preremplir(produit, "", idee + ". (Créé avec l'atelier 3D du site)", cr.prod === "mug" ? "Sublimation" : "Impression DTF", qte);
  });

  crMaj();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(crMaj);
}

/* ---------- Accueil : prénoms qui changent ---------- */
function accueil() {
  const noms = ["Léa", "Noah", "Mamie", "Emma", "Papa", "Zoé", "Team", "Hugo"];
  const mug = $("#floatMug"), tag = $("#floatTag");
  let i = 0;
  const dessiner = () => {
    mug.innerHTML = OBJETS.mug.svg(noms[i % noms.length], "manuscrite");
    tag.innerHTML = OBJETS.medaille.svg(noms[(i + 3) % noms.length], "elegante");
    ajuster(mug); ajuster(tag);
  };
  dessiner();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  setInterval(() => {
    mug.classList.add("swap"); tag.classList.add("swap");
    setTimeout(() => { i++; dessiner(); mug.classList.remove("swap"); tag.classList.remove("swap"); }, 260);
  }, 2600);
}

/* ---------- Compteurs ---------- */
function compteurs() {
  const els = $$("[data-count]");
  if (!els.length || !("IntersectionObserver" in window)) return;
  const obs = new IntersectionObserver(list => list.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, fin = +el.dataset.count, suf = el.dataset.suffix || "";
    let n = 0; obs.unobserve(el);
    const pas = () => { n = Math.min(fin, n + Math.ceil(fin / 20)); el.textContent = n + suf; if (n < fin) requestAnimationFrame(pas); };
    pas();
  }), { threshold: .5 });
  els.forEach(el => obs.observe(el));
}

/* ---------- Pages : onglet actif et devis reçu d'une autre page ---------- */
function pageActive() {
  const ici = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";
  $$(".nav a, .foot__nav a").forEach(a => {
    const cible = (a.getAttribute("href") || "").split("#")[0].replace(/\.html$/, "");
    if (cible && cible === ici && !a.classList.contains("btn")) a.setAttribute("aria-current", "page");
  });
}
function devisRecu() {
  let d = null;
  try { d = JSON.parse(sessionStorage.getItem("devisPre") || "null"); sessionStorage.removeItem("devisPre"); } catch (e) {}
  if (d) setTimeout(() => preremplir(...d), 150);
}

/* ---------- Démarrage ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const si = (sel, fn) => { if (!sel || $(sel)) { try { fn(); } catch (e) { console.error(e); } } };
  si(null, coordonnees);
  si("#nav", menu);
  si(null, pageActive);
  si("#bandTrack", bandeau);
  si("#techGrid", techniques);
  si("#grid", galerie);
  si("#occGrid", occasions);
  si("[data-preset]", () => $$("[data-preset]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); preremplir(a.dataset.preset, a.dataset.occasion); })));
  si("#faqList", faq);
  si("[data-chips]", choix);
  si("#dealsGrid", remises);
  si("#pickProduct", initEssai);
  si("#cr3d", initCreer);
  si("#floatMug", accueil);
  si(null, compteurs);
  si("#devisForm", formulaire);
  si("#devisForm", devisRecu);
  si("#legal", mentions);
  si(null, apparitions);
  si(null, () => ajuster());
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ajuster());
});
}
