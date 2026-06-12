import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { epicerie } from '../content.js';
import './EpicerieFine.css';

/* ============================================================
   ILLUSTRATIONS DE BOCAUX ET BOUTEILLES PAR CATÉGORIE
   ============================================================ */
const IllustrationProduit = ({ icone, couleur }) => {
  switch (icone) {
    case 'bouteille': return (
      <svg viewBox="0 0 60 160" className="produit__illustration" aria-hidden="true">
        <rect x="22" y="100" width="16" height="60" rx="6" fill={couleur} opacity="0.85"/>
        <path d="M22,100 Q18,80 20,60 L24,45 L36,45 L40,60 Q42,80 38,100 Z" fill={couleur}/>
        <rect x="24" y="30" width="12" height="18" rx="3" fill={couleur} opacity="0.8"/>
        <rect x="22" y="25" width="16" height="8" rx="2" fill="#8B6914"/>
        <rect x="26" y="115" width="8" height="1.5" fill="white" opacity="0.5"/>
        <rect x="24" y="120" width="12" height="1.5" fill="white" opacity="0.4"/>
        <rect x="26" y="125" width="8" height="1.5" fill="white" opacity="0.3"/>
      </svg>
    );
    case 'bocal': return (
      <svg viewBox="0 0 80 120" className="produit__illustration" aria-hidden="true">
        <ellipse cx="40" cy="105" rx="32" ry="12" fill="#5A3A14" opacity="0.3"/>
        <rect x="10" y="45" width="60" height="68" rx="8" fill={couleur} opacity="0.8"/>
        <ellipse cx="40" cy="45" rx="30" ry="10" fill={couleur}/>
        <rect x="8" y="36" width="64" height="12" rx="4" fill="#8B6914"/>
        <ellipse cx="40" cy="36" rx="32" ry="5" fill="#C4A060"/>
        <rect x="18" y="68" width="44" height="1.5" fill="white" opacity="0.4"/>
        <rect x="18" y="74" width="44" height="1.5" fill="white" opacity="0.35"/>
        <rect x="18" y="80" width="44" height="1.5" fill="white" opacity="0.3"/>
      </svg>
    );
    case 'pot': return (
      <svg viewBox="0 0 80 110" className="produit__illustration" aria-hidden="true">
        <ellipse cx="40" cy="96" rx="35" ry="12" fill="#5A3A14" opacity="0.3"/>
        <path d="M14,50 Q10,55 10,70 Q10,90 15,96 L65,96 Q70,90 70,70 Q70,55 66,50 Z" fill={couleur} opacity="0.85"/>
        <ellipse cx="40" cy="50" rx="26" ry="10" fill={couleur}/>
        <rect x="14" y="40" width="52" height="14" rx="5" fill="#8B7040"/>
        <ellipse cx="40" cy="40" rx="26" ry="5" fill="#C4A060"/>
      </svg>
    );
    case 'paquet': return (
      <svg viewBox="0 0 100 100" className="produit__illustration" aria-hidden="true">
        <rect x="8" y="25" width="84" height="68" rx="6" fill={couleur} opacity="0.85"/>
        <rect x="5" y="18" width="90" height="12" rx="3" fill={couleur}/>
        {/* Ficelle croisée */}
        <line x1="50" y1="18" x2="50" y2="93" stroke="white" strokeWidth="2" opacity="0.4"/>
        <line x1="8" y1="58" x2="92" y2="58" stroke="white" strokeWidth="2" opacity="0.4"/>
        {/* Nœud */}
        <circle cx="50" cy="58" r="6" fill="white" opacity="0.5"/>
        <rect x="25" y="30" width="50" height="2" fill="white" opacity="0.3"/>
        <rect x="25" y="38" width="50" height="2" fill="white" opacity="0.25"/>
      </svg>
    );
    case 'boite': return (
      <svg viewBox="0 0 100 100" className="produit__illustration" aria-hidden="true">
        <rect x="10" y="30" width="80" height="65" rx="5" fill={couleur} opacity="0.9"/>
        {/* Couvercle */}
        <rect x="8" y="22" width="84" height="14" rx="4" fill={couleur}/>
        <rect x="8" y="22" width="84" height="8" rx="4" fill={couleur} opacity="0.6"/>
        {/* Ruban */}
        <line x1="50" y1="22" x2="50" y2="95" stroke="#C9A227" strokeWidth="3"/>
        <line x1="10" y1="55" x2="90" y2="55" stroke="#C9A227" strokeWidth="3"/>
        {/* Nœud en or */}
        <circle cx="50" cy="55" r="8" fill="#C9A227"/>
        <circle cx="50" cy="55" r="5" fill="#E8C84A"/>
      </svg>
    );
    case 'bocal-carre': return (
      <svg viewBox="0 0 90 120" className="produit__illustration" aria-hidden="true">
        <rect x="12" y="38" width="66" height="78" rx="5" fill={couleur} opacity="0.85"/>
        <rect x="10" y="26" width="70" height="16" rx="4" fill="#5A7A40"/>
        <ellipse cx="45" cy="26" rx="35" ry="6" fill="#6B9A50"/>
        <rect x="20" y="65" width="50" height="2" fill="white" opacity="0.4"/>
        <rect x="20" y="72" width="50" height="2" fill="white" opacity="0.35"/>
        <rect x="20" y="79" width="50" height="2" fill="white" opacity="0.3"/>
      </svg>
    );
    case 'bouteille-ronde': return (
      <svg viewBox="0 0 70 160" className="produit__illustration" aria-hidden="true">
        <ellipse cx="35" cy="150" rx="30" ry="10" fill="#5A1E1E" opacity="0.3"/>
        <ellipse cx="35" cy="110" rx="30" ry="42" fill={couleur} opacity="0.9"/>
        <path d="M25,70 Q22,55 26,42 L30,30 L40,30 L44,42 Q48,55 45,70 Z" fill={couleur}/>
        <rect x="28" y="16" width="14" height="18" rx="3" fill={couleur}/>
        <rect x="26" y="10" width="18" height="8" rx="2" fill="#9A1E1E"/>
        <ellipse cx="35" cy="108" rx="20" ry="28" fill={couleur} opacity="0.5"/>
        <rect x="20" y="100" width="30" height="2" fill="white" opacity="0.35"/>
        <rect x="20" y="106" width="30" height="2" fill="white" opacity="0.3"/>
      </svg>
    );
    case 'petit-pot': return (
      <svg viewBox="0 0 70 90" className="produit__illustration" aria-hidden="true">
        <ellipse cx="35" cy="78" rx="28" ry="10" fill="#5A3A14" opacity="0.3"/>
        <path d="M10,42 Q8,52 10,65 Q12,76 20,80 L50,80 Q58,76 60,65 Q62,52 60,42 Z" fill={couleur} opacity="0.9"/>
        <ellipse cx="35" cy="42" rx="25" ry="9" fill={couleur}/>
        <rect x="12" y="32" width="46" height="12" rx="4" fill="#C4A227" opacity="0.9"/>
        <ellipse cx="35" cy="32" rx="23" ry="5" fill="#E8C84A" opacity="0.8"/>
        {/* Étiquette */}
        <rect x="16" y="55" width="38" height="18" rx="3" fill="white" opacity="0.85"/>
        <line x1="22" y1="61" x2="48" y2="61" stroke={couleur} strokeWidth="1.5"/>
        <line x1="22" y1="66" x2="48" y2="66" stroke={couleur} strokeWidth="1"/>
      </svg>
    );
    default: return (
      <svg viewBox="0 0 80 100" className="produit__illustration" aria-hidden="true">
        <rect x="10" y="20" width="60" height="70" rx="6" fill={couleur} opacity="0.85"/>
      </svg>
    );
  }
};

export default function EpicerieFine() {
  const scrollRef = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const scrollGauche = () => {
    scrollRef.current?.scrollBy({ left: -280, behavior: 'smooth' });
  };
  const scrollDroite = () => {
    scrollRef.current?.scrollBy({ left: 280, behavior: 'smooth' });
  };

  return (
    <section id="epicerie" className="epicerie" aria-labelledby="titre-epicerie">

      {/* Layout texte + photo */}
      <div className="epicerie__intro-layout container">
        <motion.div
          className="epicerie__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <h2 id="titre-epicerie" className="section-titre">{epicerie.titre}</h2>
          <p className="section-sous-titre">{epicerie.sousTitre}</p>
          <p className="section-intro">{epicerie.intro}</p>
        </motion.div>

        {/* Photo huile d'olive */}
        <motion.div
          className="epicerie__photo-wrapper"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <img
            src="/images/epicerie-huile.jpg"
            alt="Carafe d'huile d'olive extra-vierge avec olives fraîches — sélection d'importation de La Réserve"
            className="epicerie__photo"
            loading="lazy"
          />
        </motion.div>
      </div>

      {/* Étagère défilante horizontale */}
      <div className="epicerie__carrousel-wrapper" role="region" aria-label="Catégories de produits — défilement horizontal">
        {/* Bouton gauche */}
        <button
          className="epicerie__nav epicerie__nav--gauche"
          onClick={scrollGauche}
          aria-label="Défiler vers la gauche"
        >
          ‹
        </button>

        {/* Étagère en bois — fond */}
        <div className="epicerie__etagere-fond" aria-hidden="true"/>

        <div className="epicerie__carrousel" ref={scrollRef} role="list">
          {epicerie.categories.map((cat, i) => (
            <motion.div
              key={cat.nom}
              className="produit__carte"
              role="listitem"
              tabIndex={0}
              aria-label={`${cat.nom} : ${cat.description}`}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              onFocus={() => setHoveredIndex(i)}
              onBlur={() => setHoveredIndex(null)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              {/* Illustration du produit */}
              <div className="produit__illustration-wrapper">
                <IllustrationProduit icone={cat.icone} couleur={cat.couleur}/>
                {/* Ombre de l'objet */}
                <div className="produit__ombre" aria-hidden="true" style={{ backgroundColor: cat.couleur }}/>
              </div>

              {/* Étiquette */}
              <div className="produit__etiquette" style={{ borderColor: cat.couleur + '40' }}>
                <div className="produit__etiquette-couleur" style={{ backgroundColor: cat.couleur }} aria-hidden="true"/>
                <h3 className="produit__nom">{cat.nom}</h3>
                <p className="produit__desc">{cat.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bouton droite */}
        <button
          className="epicerie__nav epicerie__nav--droite"
          onClick={scrollDroite}
          aria-label="Défiler vers la droite"
        >
          ›
        </button>
      </div>
    </section>
  );
}
