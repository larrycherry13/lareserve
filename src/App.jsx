import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Fromages from './components/Fromages.jsx';
import Charcuteries from './components/Charcuteries.jsx';
import EpicerieFine from './components/EpicerieFine.jsx';
import Tartinades from './components/Tartinades.jsx';
import NotreHistoire from './components/NotreHistoire.jsx';
import InfosPratiques from './components/InfosPratiques.jsx';
import './styles/app.css';

/* Écran de chargement — s'efface après le premier rendu */
const Chargement = ({ visible }) => (
  <AnimatePresence>
    {visible && (
      <motion.div
        className="chargement"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
        aria-hidden="true"
      >
        {/* Logo animé pendant le chargement */}
        <motion.div
          className="chargement__logo"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg width="48" height="42" viewBox="0 0 32 28" fill="none">
            <path d="M2 26 L16 4 L30 26 Z" fill="#C9A227" stroke="#6B4226" strokeWidth="1.5" strokeLinejoin="round"/>
            <rect x="2" y="23" width="28" height="3" rx="1.5" fill="#8B5E3C"/>
            <circle cx="12" cy="18" r="2.5" fill="#F5EEE3" opacity="0.7"/>
            <circle cx="20" cy="14" r="1.8" fill="#F5EEE3" opacity="0.6"/>
          </svg>
          <span>La Réserve</span>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

/* Transitions douces entre sections via les couleurs de fond */
const TransitionSection = ({ couleur }) => (
  <div style={{ height: '80px', background: `linear-gradient(to bottom, transparent, ${couleur})` }} aria-hidden="true"/>
);

export default function App() {
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setChargement(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Chargement visible={chargement} />
      <div className="app">
        <Header />
        <main id="contenu-principal">
          <Hero />
          <Fromages />
          <Charcuteries />
          <EpicerieFine />
          <Tartinades />
          <NotreHistoire />
          <InfosPratiques />
        </main>
        <footer className="footer-bas" role="contentinfo">
          <div className="container footer-bas__inner">
            <p>
              © {new Date().getFullYear()} La Réserve — Épicerie fine &middot; 994, 3e Avenue, Québec
            </p>
            <p className="footer-bas__mentions">
              Site réalisé avec passion. <a href="tel:+14189145061">418-914-5061</a>
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
