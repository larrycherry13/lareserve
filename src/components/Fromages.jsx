import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fromages } from '../content.js';
import './Fromages.css';

/* ============================================================
   FORMES DE FROMAGES EN SVG
   Chaque fromage a une forme distincte (rond, brie, meule, bûche, carré, petit)
   ============================================================ */
const FormeFromage = ({ forme, couleur, actif }) => {
  const base = {
    filter: actif ? 'drop-shadow(0 12px 24px rgba(42,31,24,0.35))' : 'drop-shadow(0 4px 8px rgba(42,31,24,0.15))',
    transition: 'all 0.3s ease',
  };

  switch (forme) {
    case 'rond': return (
      <svg viewBox="0 0 120 100" style={base} aria-hidden="true">
        <ellipse cx="60" cy="75" rx="55" ry="20" fill="#8B6914" opacity="0.5"/>
        <ellipse cx="60" cy="60" rx="55" ry="42" fill={couleur}/>
        <ellipse cx="60" cy="60" rx="48" ry="36" fill={couleur} opacity="0.6"/>
        <circle cx="42" cy="52" r="7" fill="#F5EEE3" opacity="0.5"/>
        <circle cx="70" cy="65" r="5" fill="#F5EEE3" opacity="0.4"/>
        <circle cx="55" cy="72" r="4" fill="#F5EEE3" opacity="0.35"/>
      </svg>
    );
    case 'triangle': return (
      <svg viewBox="0 0 120 110" style={base} aria-hidden="true">
        <polygon points="60,8 112,98 8,98" fill={couleur}/>
        <polygon points="60,18 102,94 18,94" fill={couleur} opacity="0.55"/>
        <line x1="10" y1="92" x2="110" y2="92" stroke="#8B6914" strokeWidth="8" strokeLinecap="round"/>
        <circle cx="55" cy="70" r="5" fill="#F5EEE3" opacity="0.4"/>
        <circle cx="72" cy="58" r="4" fill="#F5EEE3" opacity="0.35"/>
      </svg>
    );
    case 'meule': return (
      <svg viewBox="0 0 130 90" style={base} aria-hidden="true">
        <ellipse cx="65" cy="75" rx="60" ry="18" fill="#7A5A14" opacity="0.4"/>
        <rect x="8" y="30" width="114" height="45" rx="6" fill={couleur}/>
        <ellipse cx="65" cy="30" rx="57" ry="20" fill={couleur}/>
        <ellipse cx="65" cy="30" rx="48" ry="16" fill={couleur} opacity="0.6"/>
        <line x1="8" y1="48" x2="122" y2="48" stroke="#8B6914" strokeWidth="2" opacity="0.3"/>
        <line x1="8" y1="60" x2="122" y2="60" stroke="#8B6914" strokeWidth="2" opacity="0.3"/>
        <circle cx="48" cy="22" r="5" fill="#F5EEE3" opacity="0.45"/>
        <circle cx="72" cy="18" r="4" fill="#F5EEE3" opacity="0.35"/>
      </svg>
    );
    case 'buche': return (
      <svg viewBox="0 0 140 80" style={base} aria-hidden="true">
        <ellipse cx="110" cy="40" rx="25" ry="35" fill={couleur}/>
        <rect x="22" y="6" width="88" height="68" rx="34" fill={couleur}/>
        <ellipse cx="22" cy="40" rx="16" ry="34" fill={couleur} opacity="0.7"/>
        <ellipse cx="22" cy="40" rx="12" ry="28" fill="#F5EEE3" opacity="0.25"/>
        <ellipse cx="110" cy="40" rx="20" ry="30" fill={couleur} opacity="0.7"/>
      </svg>
    );
    case 'carre': return (
      <svg viewBox="0 0 110 110" style={base} aria-hidden="true">
        <rect x="12" y="80" width="86" height="16" rx="3" fill="#7A5A14" opacity="0.4"/>
        <rect x="8" y="10" width="94" height="86" rx="6" fill={couleur}/>
        <rect x="15" y="17" width="80" height="72" rx="4" fill={couleur} opacity="0.5"/>
        <circle cx="38" cy="45" r="6" fill="#F5EEE3" opacity="0.45"/>
        <circle cx="68" cy="60" r="5" fill="#F5EEE3" opacity="0.38"/>
        <circle cx="55" cy="35" r="4" fill="#F5EEE3" opacity="0.3"/>
      </svg>
    );
    case 'petit-rond': return (
      <svg viewBox="0 0 90 90" style={base} aria-hidden="true">
        <ellipse cx="45" cy="72" rx="38" ry="14" fill="#7A5A14" opacity="0.4"/>
        <circle cx="45" cy="44" r="38" fill={couleur}/>
        <circle cx="45" cy="44" r="30" fill={couleur} opacity="0.55"/>
        <circle cx="35" cy="38" r="5" fill="#F5EEE3" opacity="0.5"/>
        <circle cx="54" cy="50" r="4" fill="#F5EEE3" opacity="0.4"/>
      </svg>
    );
    default: return null;
  }
};

/* Étiquette manuscrite au survol */
const Etiquette = ({ cat }) => (
  <motion.div
    className="fromage__etiquette"
    initial={{ opacity: 0, y: 12, scaleY: 0.8 }}
    animate={{ opacity: 1, y: 0, scaleY: 1 }}
    exit={{ opacity: 0, y: 8, scaleY: 0.9 }}
    transition={{ duration: 0.25 }}
    style={{ transformOrigin: 'top center' }}
    role="tooltip"
  >
    {/* Épingle de l'étiquette */}
    <div className="fromage__etiquette-pin" aria-hidden="true"/>
    <p className="fromage__etiquette-nom">{cat.nom}</p>
    <p className="fromage__etiquette-desc">{cat.description}</p>
  </motion.div>
);

export default function Fromages() {
  const [actif, setActif] = useState(null);

  return (
    <section id="fromages" className="fromages" aria-labelledby="titre-fromages">

      {/* Photo bannière — plateau de fromages réel */}
      <motion.div
        className="fromages__photo-banniere"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <img
          src="/images/fromages-plateau.jpg"
          alt="Plateau de fromages artisanaux avec craquelins, raisins et fruits — La Réserve"
          className="fromages__photo-img"
          loading="lazy"
        />
        <div className="fromages__photo-overlay" aria-hidden="true" />
        <div className="fromages__photo-texte">
          <span>Plus de 170 fromages</span>
        </div>
      </motion.div>

      <div className="container">
        {/* En-tête de section */}
        <motion.div
          className="fromages__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <h2 id="titre-fromages" className="section-titre">{fromages.titre}</h2>
          <p className="section-sous-titre">{fromages.sousTitre}</p>
          <p className="section-intro fromages__intro">{fromages.intro}</p>
        </motion.div>

        {/* Planche de fromages interactive */}
        <div className="fromages__planche" role="list" aria-label="Catégories de fromages — survolez pour plus d'informations">
          {/* Planche en bois */}
          <div className="fromages__planche-bois" aria-hidden="true"/>

          {fromages.categories.map((cat, i) => (
            <motion.div
              key={cat.nom}
              className={`fromage__item ${actif === i ? 'fromage__item--actif' : ''}`}
              role="listitem"
              tabIndex={0}
              aria-label={`${cat.nom} : ${cat.description}`}
              onMouseEnter={() => setActif(i)}
              onMouseLeave={() => setActif(null)}
              onFocus={() => setActif(i)}
              onBlur={() => setActif(null)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -12, scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="fromage__forme">
                <FormeFromage forme={cat.forme} couleur={cat.couleur} actif={actif === i} />
              </div>
              <AnimatePresence>
                {actif === i && <Etiquette cat={cat} />}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Mention */}
        <motion.p
          className="fromages__mention"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          Notre équipe est là pour vous guider. Demandez une dégustation en boutique.
        </motion.p>
      </div>
    </section>
  );
}
