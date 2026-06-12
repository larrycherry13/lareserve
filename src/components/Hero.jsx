import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { hero, siteInfo } from '../content.js';
import './Hero.css';

/* Icône flèche qui rebondit doucement */
const FlecheRebond = () => (
  <motion.span
    className="hero__fleche"
    animate={{ y: [0, 6, 0] }}
    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
    aria-hidden="true"
  >
    ↓
  </motion.span>
);

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  /* Parallax : la photo monte plus vite que la page */
  const yPhoto = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const yTexte = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opaciteTexte = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const scrollVers = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="accueil" className="hero" ref={ref} aria-label="Accueil — La Réserve">

      {/* Photo de fond avec parallax */}
      <motion.div className="hero__photo-wrapper" style={{ y: yPhoto }} aria-hidden="true">
        <img
          src="/images/hero-planche.jpg"
          alt=""
          className="hero__photo"
          loading="eager"
          fetchpriority="high"
        />
      </motion.div>

      {/* Overlay dégradé pour lisibilité */}
      <div className="hero__overlay" aria-hidden="true" />

      {/* Contenu textuel */}
      <motion.div className="hero__contenu container" style={{ y: yTexte, opacity: opaciteTexte }}>
        <motion.p
          className="hero__surtitre"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          Vieux-Limoilou, Québec
        </motion.p>

        <motion.h1
          className="hero__titre"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
        >
          <span className="hero__titre-reserve">La Réserve</span>
          <br />
          <span className="hero__titre-slogan">{hero.titre}</span>
        </motion.h1>

        <motion.p
          className="hero__sous-titre"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
        >
          {hero.sousTitre}
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
        >
          <button
            className="btn-principal"
            onClick={() => scrollVers('#fromages')}
          >
            {hero.cta} <FlecheRebond />
          </button>
        </motion.div>
      </motion.div>

      {/* Bandeau de confiance */}
      <motion.div
        className="hero__bandeau"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        aria-label={`Note Google : ${siteInfo.noteGoogle} sur 5, basée sur ${siteInfo.nombreAvis} avis`}
      >
        <div className="container">
          <div className="hero__bandeau-inner">
            <div className="hero__etoiles" aria-hidden="true">
              {'★★★★★'.split('').map((e, i) => (
                <span key={i} className={i < 4 ? 'hero__etoile--pleine' : 'hero__etoile--partielle'}>{e}</span>
              ))}
              <strong>{siteInfo.noteGoogle}</strong>
              <span className="hero__avis">({siteInfo.nombreAvis} avis Google)</span>
            </div>
            <span className="hero__separateur-bandeau" aria-hidden="true">·</span>
            <div className="hero__prix">{siteInfo.prixMin}–{siteInfo.prixMax} $ / personne</div>
            <span className="hero__separateur-bandeau" aria-hidden="true">·</span>
            <div className="hero__emporter">Commandes à emporter disponibles</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
