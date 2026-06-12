import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Header.css';

/* Logo officiel de La Réserve */
const LogoImage = () => (
  <img
    src="/logo.png"
    alt="La Réserve — Épicerie fine"
    className="header__logo-img"
  />
);

const navItems = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Fromages', href: '#fromages' },
  { label: 'Charcuteries', href: '#charcuteries' },
  { label: 'Épicerie fine', href: '#epicerie' },
  { label: 'Tartinades', href: '#tartinades' },
  { label: 'Notre histoire', href: '#histoire' },
  { label: 'Infos pratiques', href: '#infos' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOuvert, setMenuOuvert] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOuvert(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`} role="banner">
      <div className="header__inner container">
        {/* Logo */}
        <a href="#accueil" className="header__logo" onClick={(e) => handleNavClick(e, '#accueil')} aria-label="La Réserve — Retour en haut">
          <LogoImage />
        </a>

        {/* Navigation desktop */}
        <nav className="header__nav" aria-label="Navigation principale">
          <ul className="header__nav-liste">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="header__nav-lien"
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bouton menu mobile */}
        <button
          className={`header__burger ${menuOuvert ? 'header__burger--ouvert' : ''}`}
          onClick={() => setMenuOuvert(!menuOuvert)}
          aria-expanded={menuOuvert}
          aria-label={menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          <span/><span/><span/>
        </button>
      </div>

      {/* Menu mobile */}
      <AnimatePresence>
        {menuOuvert && (
          <motion.nav
            className="header__menu-mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            aria-label="Menu mobile"
          >
            <ul>
              {navItems.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <a href={item.href} onClick={(e) => handleNavClick(e, item.href)}>
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
