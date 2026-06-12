/**
 * FICHIER DE CONFIGURATION DU CONTENU
 * Modifiez ce fichier pour mettre à jour tous les textes du site.
 */

export const siteInfo = {
  nom: "La Réserve",
  sousTitre: "Épicerie fine",
  adresse: "994, 3e Avenue",
  ville: "Québec, QC G1L 2X1",
  quartier: "Vieux-Limoilou",
  telephone: "418-914-5061",
  telephoneHref: "tel:+14189145061",
  facebook: "https://www.facebook.com/Reserve3eAvenue",
  noteGoogle: "4,8",
  nombreAvis: "134",
  prixMin: "20",
  prixMax: "30",
};

export const horaires = [
  { jour: "Lundi", heures: "Fermé", ferme: true },
  { jour: "Mardi", heures: "10h30 – 17h30" },
  { jour: "Mercredi", heures: "10h30 – 17h30" },
  { jour: "Jeudi", heures: "10h30 – 17h30" },
  { jour: "Vendredi", heures: "10h30 – 18h00" },
  { jour: "Samedi", heures: "10h30 – 17h00" },
  { jour: "Dimanche", heures: "10h30 – 17h00" },
];

export const hero = {
  titre: "Des saveurs à découvrir",
  sousTitre: "Une épicerie fine artisanale où chaque visite est une nouvelle aventure gourmande. Laissez-vous guider.",
  cta: "Découvrir nos produits",
};

export const fromages = {
  titre: "Nos Fromages",
  sousTitre: "Plus de 170 variétés soigneusement sélectionnées",
  intro: "Chez La Réserve, nous avons fait des fromages notre passion. Avec plus de 170 variétés — du Québec, de France, d'Italie, de Suisse et d'ailleurs — notre équipe prend le temps de vous guider, de vous faire découvrir, de vous faire goûter. Chaque visite est une leçon savoureuse.",
  categories: [
    { nom: "Pâtes molles", description: "Brie, camembert, coulommiers… fondants et crémeux à souhait.", couleur: "#E8D5B0", forme: "rond" },
    { nom: "Chèvres", description: "Bûches, crottins, pyramides — la fraîcheur du terroir caprin.", couleur: "#D4C9A8", forme: "buche" },
    { nom: "Bleus", description: "Roquefort, gorgonzola, bleus québécois — caractère et profondeur.", couleur: "#C5BDA8", forme: "meule" },
    { nom: "Pâtes pressées", description: "Comté, gruyère, emmental — rois du plateau et de la fondue.", couleur: "#D9C99A", forme: "triangle" },
    { nom: "Affinés", description: "Croûtes lavées, affinés en cave — des fromages qui racontent une histoire.", couleur: "#C8B898", forme: "carre" },
    { nom: "Importations", description: "Pecorino, manchego, halloumi — le tour du monde en une bouchée.", couleur: "#BFB090", forme: "petit-rond" },
  ],
};

export const charcuteries = {
  titre: "Charcuteries Maison",
  sousTitre: "Préparées avec soin, selon des recettes artisanales",
  intro: "Notre boudin maison est devenu légendaire dans Limoilou. Mais c'est toute notre gamme de charcuteries — plus de 90 préparations — qui témoigne de notre amour du travail bien fait : pâtés, rillettes, saucissons, terrines… chaque tranche est une déclaration.",
  signature: {
    nom: "Boudin maison",
    description: "Notre fierté. Préparé selon une recette maison jalousement gardée, il est devenu l'une des raisons pour lesquelles nos clients reviennent chaque semaine.",
  },
  items: [
    { nom: "Boudin maison", type: "signature", couleur: "#7A2E2E" },
    { nom: "Pâté de campagne", type: "paté", couleur: "#8B5E3C" },
    { nom: "Rillettes maison", type: "rillettes", couleur: "#A0724A" },
    { nom: "Saucisson sec", type: "saucisson", couleur: "#6B4226" },
    { nom: "Terrine aux herbes", type: "terrine", couleur: "#7D5A3C" },
  ],
};

export const epicerie = {
  titre: "Épicerie fine & Importations",
  sousTitre: "Le meilleur d'ici et d'ailleurs",
  intro: "Des huiles d'olive de première pression, des vinaigres balsamiques d'exception, des pâtes artisanales italiennes, des condiments qui transforment n'importe quel repas… La Réserve est votre passeport gourmand.",
  categories: [
    { nom: "Huiles & Vinaigres", icone: "bouteille", couleur: "#C9A227", description: "Sélection d'huiles d'olive extra-vierge et vinaigres artisanaux" },
    { nom: "Pâtes & Risottos", icone: "bocal", couleur: "#8B7355", description: "Pâtes artisanales, risottos et céréales de qualité supérieure" },
    { nom: "Condiments", icone: "pot", couleur: "#5C6B47", description: "Moutardes, cornichons, chutneys et sauces rares" },
    { nom: "Craquelins", icone: "paquet", couleur: "#C4A882", description: "Pour accompagner vos fromages et charcuteries" },
    { nom: "Chocolats & Sucreries", icone: "boite", couleur: "#6B4226", description: "Tablettes de grand cru, confiseries artisanales" },
    { nom: "Terroir québécois", icone: "bocal-carre", couleur: "#3E6B47", description: "Produits locaux sélectionnés avec soin" },
    { nom: "Importations européennes", icone: "bouteille-ronde", couleur: "#7A2E2E", description: "Le meilleur de l'Europe directement chez vous" },
    { nom: "Épices & Herbes", icone: "petit-pot", couleur: "#8B6914", description: "Mélanges maison et épices rares du monde entier" },
  ],
};

export const tartinades = {
  titre: "Tartinades Maison",
  sousTitre: "Sucrées, salées, irrésistibles",
  intro: "Nos tartinades sont préparées en petites quantités, avec des ingrédients soigneusement choisis. Idéales pour garnir un plateau, offrir en cadeau gourmand, ou simplement se faire plaisir.",
  items: [
    {
      nom: "Pistache & Chocolat",
      description: "Une alliance gourmande entre la rondeur de la pistache torréfiée et l'amertume douce du chocolat noir.",
      couleur1: "#7A9A52",
      couleur2: "#4A3728",
      type: "piste-choco",
    },
    {
      nom: "Figue & Romarin",
      description: "La douceur confite de la figue rencontre l'arôme boisé du romarin — parfaite sur un fromage affiné.",
      couleur1: "#8B3A6B",
      couleur2: "#C4874C",
      type: "figue-romarin",
    },
    {
      nom: "Tomate & Piment d'Espelette",
      description: "Une tartinade salée-piquante qui réveille les papilles — idéale avec des charcuteries maison.",
      couleur1: "#C84B2E",
      couleur2: "#E8A050",
      type: "tomate-piment",
    },
  ],
};

export const histoire = {
  titre: "Notre Histoire",
  citation: "\"On apprend sur le fromage en venant.\"",
  texte1: "La Réserve est née d'une passion simple : partager les meilleures choses. Nichée au cœur du Vieux-Limoilou, notre épicerie fine est devenue bien plus qu'un commerce — c'est un lieu de rencontre, de découverte, de plaisir partagé.",
  texte2: "Chaque produit que vous trouverez sur nos étagères a été choisi avec soin, goûté, approuvé. Nos fromages viennent du Québec et d'Europe. Nos charcuteries sont préparées maison. Et notre équipe est toujours là pour vous guider, vous faire découvrir, vous faire sourire.",
  texte3: "Avec une note de 4,8 étoiles sur Google et la fidélité de centaines de clients du quartier, La Réserve est fière d'être votre épicerie fine de confiance depuis des années.",
};
