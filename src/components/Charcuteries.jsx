import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { charcuteries } from '../content.js';
import './Charcuteries.css';

/* ============================================================
   ÉLÉMENTS DE CHARCUTERIE ILLUSTRÉS EN SVG
   Apparaissent un à un comme sur une planche qui se garnit.
   ============================================================ */
const ElementCharcuterie = ({ type, couleur, index, visible }) => {
  const variants = {
    cache: { opacity: 0, scale: 0.7, rotate: -8 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: index % 2 === 0 ? -3 : 4,
      transition: { duration: 0.5, delay: index * 0.18, ease: [0.34, 1.56, 0.64, 1] }
    }
  };

  const renderIllustration = () => {
    switch (type) {
      case 'signature': return (
        <svg viewBox="0 0 160 80" aria-label="Boudin maison — spécialité de la maison">
          <ellipse cx="80" cy="55" rx="70" ry="22" fill="#5A2020" opacity="0.5"/>
          <ellipse cx="80" cy="40" rx="70" ry="28" fill={couleur}/>
          <ellipse cx="80" cy="28" rx="62" ry="22" fill={couleur} opacity="0.7"/>
          {/* Attaches du boudin */}
          <ellipse cx="18" cy="40" rx="12" ry="14" fill="#5A2020"/>
          <ellipse cx="142" cy="40" rx="12" ry="14" fill="#5A2020"/>
          {/* Texture */}
          <line x1="40" y1="25" x2="40" y2="55" stroke="#5A1F1F" strokeWidth="2" opacity="0.3"/>
          <line x1="60" y1="22" x2="60" y2="58" stroke="#5A1F1F" strokeWidth="2" opacity="0.25"/>
          <line x1="80" y1="20" x2="80" y2="60" stroke="#5A1F1F" strokeWidth="2" opacity="0.2"/>
          <line x1="100" y1="22" x2="100" y2="58" stroke="#5A1F1F" strokeWidth="2" opacity="0.25"/>
          <line x1="120" y1="25" x2="120" y2="55" stroke="#5A1F1F" strokeWidth="2" opacity="0.3"/>
          {/* Étiquette "Signature" */}
          <rect x="55" y="30" width="50" height="18" rx="3" fill="#F5EEE3" opacity="0.9"/>
          <text x="80" y="43" textAnchor="middle" fontFamily="Georgia, serif" fontSize="8" fill="#7A2E2E" fontWeight="bold">BOUDIN</text>
        </svg>
      );
      case 'paté': return (
        <svg viewBox="0 0 140 90" aria-label="Pâté de campagne">
          <rect x="10" y="55" width="120" height="30" rx="4" fill="#7A5A3A" opacity="0.5"/>
          <rect x="8" y="20" width="124" height="50" rx="8" fill={couleur}/>
          <rect x="15" y="27" width="110" height="36" rx="5" fill={couleur} opacity="0.6"/>
          {/* Croûte */}
          <rect x="8" y="14" width="124" height="10" rx="4" fill="#C4A060"/>
          <rect x="8" y="66" width="124" height="10" rx="4" fill="#C4A060"/>
          {/* Herbes */}
          <line x1="40" y1="35" x2="40" y2="55" stroke="#5C6B47" strokeWidth="2" opacity="0.6"/>
          <line x1="70" y1="32" x2="70" y2="58" stroke="#5C6B47" strokeWidth="2" opacity="0.5"/>
          <line x1="100" y1="35" x2="100" y2="55" stroke="#5C6B47" strokeWidth="2" opacity="0.6"/>
        </svg>
      );
      case 'rillettes': return (
        <svg viewBox="0 0 110 100" aria-label="Rillettes maison">
          {/* Pot de rillettes */}
          <ellipse cx="55" cy="80" rx="46" ry="16" fill="#8B5E3C" opacity="0.4"/>
          <rect x="12" y="35" width="86" height="50" rx="10" fill={couleur}/>
          <ellipse cx="55" cy="35" rx="43" ry="15" fill="#C4904A"/>
          {/* Surface des rillettes */}
          <ellipse cx="55" cy="35" rx="38" ry="12" fill="#D4A050" opacity="0.7"/>
          {/* Texture filandreuse */}
          <line x1="35" y1="33" x2="75" y2="37" stroke="#B87830" strokeWidth="1.5" opacity="0.5"/>
          <line x1="30" y1="38" x2="80" y2="32" stroke="#B87830" strokeWidth="1" opacity="0.4"/>
          {/* Couteau décoratif */}
          <rect x="88" y="10" width="6" height="55" rx="2" fill="#C0C0C0"/>
          <rect x="88" y="10" width="6" height="10" rx="1" fill="#8B5E3C"/>
        </svg>
      );
      case 'saucisson': return (
        <svg viewBox="0 0 80 160" aria-label="Saucisson sec">
          {/* Corps du saucisson */}
          <ellipse cx="40" cy="140" rx="28" ry="16" fill="#5A3A20" opacity="0.4"/>
          <ellipse cx="40" cy="90" rx="28" ry="60" fill={couleur}/>
          {/* Boyau — ligatures */}
          {[50, 70, 90, 110, 130].map(y => (
            <line key={y} x1="14" y1={y} x2="66" y2={y} stroke="#4A2F14" strokeWidth="1.5" opacity="0.4"/>
          ))}
          {/* Extrémités */}
          <ellipse cx="40" cy="30" rx="22" ry="16" fill="#5A3A20"/>
          <line x1="40" y1="14" x2="40" y2="4" stroke="#4A2F14" strokeWidth="3"/>
          <line x1="40" y1="4" x2="55" y2="-4" stroke="#4A2F14" strokeWidth="2"/>
          {/* Moisissure blanche naturelle */}
          <ellipse cx="40" cy="80" rx="28" ry="60" fill="white" opacity="0.06"/>
        </svg>
      );
      case 'terrine': return (
        <svg viewBox="0 0 160 90" aria-label="Terrine aux herbes">
          {/* Cocotte */}
          <ellipse cx="80" cy="78" rx="72" ry="12" fill="#5C3D1E" opacity="0.4"/>
          <rect x="10" y="28" width="140" height="52" rx="8" fill={couleur}/>
          {/* Couvercle */}
          <ellipse cx="80" cy="28" rx="70" ry="18" fill="#A07040"/>
          <ellipse cx="80" cy="22" rx="60" ry="14" fill="#B88050"/>
          {/* Poignée */}
          <ellipse cx="80" cy="12" rx="18" ry="8" fill="#8B5E3C"/>
          <ellipse cx="80" cy="10" rx="12" ry="5" fill="#C4904A"/>
          {/* Herbes visibles */}
          <line x1="50" y1="45" x2="70" y2="65" stroke="#5C6B47" strokeWidth="2" opacity="0.7"/>
          <line x1="90" y1="42" x2="110" y2="68" stroke="#5C6B47" strokeWidth="2" opacity="0.6"/>
        </svg>
      );
      default: return null;
    }
  };

  return (
    <motion.div
      className={`charcuterie__element charcuterie__element--${type}`}
      variants={variants}
      initial="cache"
      animate={visible ? 'visible' : 'cache'}
      style={{ zIndex: index + 1 }}
      aria-hidden="true"
    >
      {renderIllustration()}
    </motion.div>
  );
};

export default function Charcuteries() {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, margin: '-150px' });

  return (
    <section id="charcuteries" className="charcuteries" aria-labelledby="titre-charcuteries">
      <div className="container">
        <div className="charcuteries__layout">
          {/* Texte */}
          <motion.div
            className="charcuteries__texte"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <h2 id="titre-charcuteries" className="section-titre">{charcuteries.titre}</h2>
            <p className="section-sous-titre">{charcuteries.sousTitre}</p>

            {/* Signature — boudin */}
            <div className="charcuteries__signature" aria-label={`Produit signature : ${charcuteries.signature.nom}`}>
              <div className="charcuteries__signature-badge">Signature</div>
              <h3 className="charcuteries__signature-nom">{charcuteries.signature.nom}</h3>
              <p className="charcuteries__signature-desc">{charcuteries.signature.description}</p>
            </div>

            <p className="section-intro">{charcuteries.intro}</p>
          </motion.div>

          {/* Photo réelle de la planche de charcuterie */}
          <motion.div
            className="charcuteries__planche-wrapper"
            ref={ref}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
          >
            <div className="charcuteries__photo-cadre">
              <img
                src="/images/charcuteries-planche.jpg"
                alt="Grande planche de charcuteries et fromages maison — La Réserve, Vieux-Limoilou"
                className="charcuteries__photo"
                loading="lazy"
              />
              {/* Badge signature */}
              <motion.div
                className="charcuteries__photo-badge"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5, type: 'spring' }}
              >
                <span className="charcuteries__photo-badge-titre">Boudin</span>
                <span className="charcuteries__photo-badge-sous">maison</span>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
