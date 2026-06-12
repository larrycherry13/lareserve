import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { tartinades } from '../content.js';
import './Tartinades.css';

/* ============================================================
   ANIMATION "COUTEAU QUI ÉTALE"
   Une tranche de pain + un couteau qui étale une tartinade au survol.
   ============================================================ */
const AnimationTartinade = ({ item, actif }) => (
  <div className="tartinade__animation" aria-hidden="true">
    {/* Tranche de pain */}
    <svg viewBox="0 0 200 160" className="tartinade__pain">
      {/* Corps du pain */}
      <path d="M20,140 Q10,140 10,130 L10,60 Q10,30 30,22 L170,22 Q190,30 190,60 L190,130 Q190,140 180,140 Z" fill="#E8C888"/>
      {/* Croûte */}
      <path d="M20,140 Q10,140 10,130 L10,60 Q10,30 30,22 L170,22 Q190,30 190,60 L190,130 Q190,140 180,140 Z" fill="none" stroke="#C4A060" strokeWidth="8"/>
      {/* Mie — texture */}
      <ellipse cx="100" cy="82" rx="72" ry="52" fill="#F5E8C0" opacity="0.6"/>
      <circle cx="65" cy="70" r="8" fill="#E8D8A0" opacity="0.5"/>
      <circle cx="120" cy="90" r="6" fill="#E8D8A0" opacity="0.45"/>
      <circle cx="85" cy="102" r="5" fill="#E8D8A0" opacity="0.4"/>
      <circle cx="140" cy="68" r="7" fill="#E8D8A0" opacity="0.45"/>

      {/* Tartinade étalée — apparaît progressivement */}
      <AnimatePresence>
        {actif && (
          <motion.path
            d="M35,55 Q55,40 100,38 Q145,36 165,55 Q175,70 170,90 Q165,108 100,110 Q40,110 30,90 Q25,72 35,55 Z"
            fill={`url(#tartinade-${item.type})`}
            initial={{ scaleX: 0, originX: '0%' }}
            animate={{ scaleX: 1 }}
            exit={{ scaleX: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{ transformOrigin: 'left center' }}
          />
        )}
      </AnimatePresence>

      {/* Dégradé de la tartinade */}
      <defs>
        <linearGradient id={`tartinade-${item.type}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={item.couleur1}/>
          <stop offset="100%" stopColor={item.couleur2}/>
        </linearGradient>
      </defs>
    </svg>

    {/* Couteau */}
    <motion.div
      className="tartinade__couteau-wrapper"
      initial={{ x: -40, rotate: -25 }}
      animate={actif ? { x: 0, rotate: -15 } : { x: -40, rotate: -25 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <svg viewBox="0 0 30 180" className="tartinade__couteau" aria-hidden="true">
        {/* Manche */}
        <rect x="8" y="100" width="14" height="75" rx="6" fill="#8B5E3C"/>
        <rect x="10" y="110" width="10" height="55" rx="3" fill="#A07040" opacity="0.6"/>
        {/* Lame */}
        <path d="M9,100 L8,20 Q8,5 15,5 Q22,5 22,20 L21,100 Z" fill="#D0D0D8"/>
        <path d="M9,100 L8,20 Q8,5 15,5" fill="#E8E8F0"/>
        {/* Ricasso */}
        <rect x="9" y="95" width="12" height="8" fill="#C0C0C8"/>
        {/* Trace de tartinade sur la lame */}
        <AnimatePresence>
          {actif && (
            <motion.path
              d="M9,85 Q14,82 21,86 L21,96 Q14,92 9,96 Z"
              fill={item.couleur1}
              opacity="0.8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
            />
          )}
        </AnimatePresence>
      </svg>
    </motion.div>
  </div>
);

export default function Tartinades() {
  const [actif, setActif] = useState(null);

  return (
    <section id="tartinades" className="tartinades" aria-labelledby="titre-tartinades">
      <div className="container">
        <div className="tartinades__intro-layout">
          <motion.div
            className="tartinades__header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <h2 id="titre-tartinades" className="section-titre">{tartinades.titre}</h2>
            <p className="section-sous-titre">{tartinades.sousTitre}</p>
            <p className="section-intro">{tartinades.intro}</p>
          </motion.div>

          {/* Photo confiture sur toast */}
          <motion.div
            className="tartinades__photo-wrapper"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <img
              src="/images/tartinades-confiture.jpg"
              alt="Confiture maison étalée sur une tranche de pain — tartinades artisanales de La Réserve"
              className="tartinades__photo"
              loading="lazy"
            />
          </motion.div>
        </div>

        <div className="tartinades__grille" role="list">
          {tartinades.items.map((item, i) => (
            <motion.div
              key={item.nom}
              className={`tartinade__carte ${actif === i ? 'tartinade__carte--active' : ''}`}
              role="listitem"
              tabIndex={0}
              aria-label={`${item.nom} : ${item.description}`}
              onMouseEnter={() => setActif(i)}
              onMouseLeave={() => setActif(null)}
              onFocus={() => setActif(i)}
              onBlur={() => setActif(null)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              style={{
                '--couleur1': item.couleur1,
                '--couleur2': item.couleur2,
              }}
            >
              {/* Animation pain + couteau */}
              <AnimationTartinade item={item} actif={actif === i} />

              {/* Info produit */}
              <div className="tartinade__info">
                {/* Swatch de couleur */}
                <div
                  className="tartinade__swatch"
                  style={{ background: `linear-gradient(135deg, ${item.couleur1}, ${item.couleur2})` }}
                  aria-hidden="true"
                />
                <h3 className="tartinade__nom">{item.nom}</h3>
                <p className="tartinade__desc">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
