import React from 'react';
import { motion } from 'framer-motion';
import { histoire } from '../content.js';
import './NotreHistoire.css';

/* Texture SVG façon "tablier en lin" */
const TextureLin = () => (
  <svg className="histoire__texture" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <filter id="lin-noise">
      <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="4" stitchTiles="stitch"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.4  0 0 0 0 0.25  0 0 0 0 0.1  0 0 0 0.12 0"/>
    </filter>
    <rect width="400" height="300" filter="url(#lin-noise)"/>
    {Array.from({ length: 30 }, (_, i) => (
      <line key={`h-${i}`} x1="0" y1={i * 10} x2="400" y2={i * 10} stroke="rgba(107,66,38,0.04)" strokeWidth="1"/>
    ))}
    {Array.from({ length: 40 }, (_, i) => (
      <line key={`v-${i}`} x1={i * 10} y1="0" x2={i * 10} y2="300" stroke="rgba(107,66,38,0.03)" strokeWidth="0.8"/>
    ))}
  </svg>
);

export default function NotreHistoire() {
  return (
    <section id="histoire" className="histoire" aria-labelledby="titre-histoire">
      <TextureLin />

      <div className="container">
        {/* Layout 3 colonnes : texte | photo | citation */}
        <div className="histoire__layout">

          {/* Colonne 1 — Texte */}
          <motion.div
            className="histoire__contenu"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
          >
            <h2 id="titre-histoire" className="section-titre histoire__titre">{histoire.titre}</h2>
            <div className="histoire__textes">
              <p>{histoire.texte1}</p>
              <p>{histoire.texte2}</p>
              <p>{histoire.texte3}</p>
            </div>
          </motion.div>

          {/* Colonne 2 — Photo réelle de l'équipe */}
          <motion.div
            className="histoire__photo-wrapper"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.15, duration: 0.8 }}
          >
            <div className="histoire__photo-cadre">
              <img
                src="/images/reserve-equipe.jpg"
                alt="Membre de l'équipe de La Réserve tranchant de la charcuterie maison avec le sourire"
                className="histoire__photo"
                loading="lazy"
              />
              {/* Étiquette superposée */}
              <div className="histoire__photo-label">
                <span className="histoire__photo-label-texte">L'équipe</span>
                <span className="histoire__photo-label-sous">Vieux-Limoilou</span>
              </div>
            </div>
          </motion.div>

          {/* Colonne 3 — Citation + stats */}
          <motion.div
            className="histoire__citation-wrapper"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <blockquote className="histoire__citation">
              <span className="histoire__guillemets" aria-hidden="true">"</span>
              <p className="histoire__citation-texte">
                On apprend sur le fromage en venant.
              </p>
              <footer className="histoire__citation-source">
                — L'équipe de La Réserve
              </footer>
            </blockquote>

            <div className="histoire__stats" role="list">
              {[
                { chiffre: '170+', label: 'fromages', sous: 'soigneusement sélectionnés' },
                { chiffre: '90+', label: 'charcuteries', sous: 'préparées maison' },
                { chiffre: '4,8★', label: 'note Google', sous: 'sur 134 avis' },
              ].map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  className="histoire__stat"
                  role="listitem"
                  aria-label={`${stat.chiffre} ${stat.label} — ${stat.sous}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + idx * 0.12 }}
                >
                  <span className="histoire__stat-chiffre">{stat.chiffre}</span>
                  <span className="histoire__stat-label">{stat.label}</span>
                  <span className="histoire__stat-sous">{stat.sous}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
