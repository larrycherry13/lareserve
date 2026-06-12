import React from 'react';
import { motion } from 'framer-motion';
import { siteInfo, horaires } from '../content.js';
import './InfosPratiques.css';

/* Icônes SVG inline */
const IconeTelephone = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.07 1.18 2 2 0 012.03 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
  </svg>
);

const IconeAdresse = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const IconeHoraires = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const IconeFacebook = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const IconeEmporter = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <path d="M16 10a4 4 0 01-8 0"/>
  </svg>
);

/* Rideau de boutique décoratif */
const RideauBoutique = () => (
  <div className="rideau" aria-hidden="true">
    <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="rideau__svg">
      {/* Franges du rideau */}
      {Array.from({ length: 40 }, (_, i) => {
        const x = (i / 39) * 1200;
        const hauteur = 40 + Math.sin(i * 0.8) * 15;
        return (
          <path
            key={i}
            d={`M${x},0 L${x - 12},${hauteur} Q${x},${hauteur + 12} ${x + 12},${hauteur} Z`}
            fill={i % 2 === 0 ? '#6B4226' : '#8B5E3C'}
          />
        );
      })}
      {/* Tringle */}
      <rect x="0" y="0" width="1200" height="10" fill="#5C3D1E"/>
    </svg>
  </div>
);

export default function InfosPratiques() {
  return (
    <section id="infos" className="infos" aria-labelledby="titre-infos">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <h2 id="titre-infos" className="section-titre">Infos pratiques</h2>
          <p className="section-sous-titre">On vous attend au Vieux-Limoilou</p>
        </motion.div>

        <div className="infos__grille">
          {/* Adresse & Contact */}
          <motion.div
            className="infos__bloc"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <div className="infos__bloc-titre">
              <IconeAdresse />
              <h3>Nous trouver</h3>
            </div>
            <address className="infos__adresse">
              <p>{siteInfo.adresse}</p>
              <p>{siteInfo.ville}</p>
              <p className="infos__quartier">{siteInfo.quartier}</p>
            </address>
            <a href={siteInfo.telephoneHref} className="infos__tel" aria-label={`Appeler La Réserve au ${siteInfo.telephone}`}>
              <IconeTelephone />
              <span>{siteInfo.telephone}</span>
            </a>
            <a href={siteInfo.facebook} target="_blank" rel="noopener noreferrer" className="infos__facebook" aria-label="Page Facebook de La Réserve (ouvre dans un nouvel onglet)">
              <IconeFacebook />
              <span>Suivre sur Facebook</span>
            </a>
            <div className="infos__emporter" role="note">
              <IconeEmporter />
              <span>Commandes à emporter disponibles</span>
            </div>
          </motion.div>

          {/* Horaires */}
          <motion.div
            className="infos__bloc"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div className="infos__bloc-titre">
              <IconeHoraires />
              <h3>Horaires d'ouverture</h3>
            </div>
            <table className="infos__horaires" aria-label="Horaires d'ouverture hebdomadaires">
              <tbody>
                {horaires.map((h) => (
                  <tr key={h.jour} className={h.ferme ? 'infos__horaire--ferme' : ''}>
                    <th scope="row" className="infos__jour">{h.jour}</th>
                    <td className="infos__heures">{h.heures}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          {/* Carte Google Maps */}
          <motion.div
            className="infos__bloc infos__bloc--carte"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="infos__bloc-titre">
              <IconeAdresse />
              <h3>Nous situer</h3>
            </div>
            {/*
              CARTE GOOGLE MAPS
              Pour activer la carte, remplacez le div ci-dessous par un iframe Google Maps.
              Exemple :
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!...VOTRE_CLE..."
                width="100%" height="300" style={{border:0}} allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="La Réserve sur Google Maps"
              />
            */}
            <div className="infos__carte-placeholder" role="img" aria-label="Emplacement de La Réserve au 994, 3e Avenue, Vieux-Limoilou — carte à activer">
              <svg viewBox="0 0 400 260" className="infos__carte-svg" aria-hidden="true">
                {/* Fond de carte */}
                <rect width="400" height="260" fill="#E8E0D0"/>
                {/* Rues */}
                <rect x="0" y="100" width="400" height="22" fill="#D4C8B0"/>
                <rect x="0" y="160" width="400" height="18" fill="#D4C8B0"/>
                <rect x="120" y="0" width="20" height="260" fill="#D4C8B0"/>
                <rect x="220" y="0" width="18" height="260" fill="#D4C8B0"/>
                <rect x="320" y="0" width="16" height="260" fill="#D4C8B0"/>
                <rect x="40" y="0" width="14" height="260" fill="#D4C8B0"/>
                {/* Blocs bâtiments */}
                {[[60,120,40,30],[110,60,40,35],[150,125,50,30],[230,65,60,30],[230,130,55,25],[350,110,40,45],[60,180,40,50],[150,185,45,45],[260,185,40,40]].map(([x,y,w,h],i) => (
                  <rect key={i} x={x} y={y} width={w} height={h} rx="2" fill="#C8B898" opacity="0.8"/>
                ))}
                {/* Marqueur La Réserve */}
                <circle cx="130" cy="100" r="16" fill="#7A2E2E" opacity="0.9"/>
                <circle cx="130" cy="100" r="8" fill="white"/>
                <circle cx="130" cy="100" r="4" fill="#7A2E2E"/>
                {/* Libellé */}
                <rect x="70" y="62" width="120" height="28" rx="4" fill="white" opacity="0.95"/>
                <text x="130" y="80" textAnchor="middle" fontFamily="Georgia, serif" fontSize="10" fill="#3E2B1F" fontWeight="bold">994, 3e Avenue</text>
              </svg>
              <p className="infos__carte-texte">
                <strong>994, 3e Avenue</strong><br/>
                Vieux-Limoilou, Québec
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Rideau décoratif en bas de page */}
      <RideauBoutique />
    </section>
  );
}
