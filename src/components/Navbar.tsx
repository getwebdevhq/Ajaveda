'use client';

import { useState, useEffect, useCallback } from 'react';
import styles from './Navbar.module.css';
import { useStore } from '@/store/useStore';
import { CartDrawer } from './CartDrawer';
import { ShoppingBag } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Assessment', href: '/#assessment' },
  { label: 'Wellness Solutions', href: '/collection' },
  { label: 'Research', href: '/research' },
  { label: 'Results', href: '/results' },
  { label: 'About', href: '/about' },
];

export function Navbar() {
  const { toggleCart, cart } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  /* ── Scroll detection ── */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // run on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* ── Lock body scroll when drawer is open ── */
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  /* ── Close drawer on Escape key ── */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const toggleDrawer = useCallback(() => setDrawerOpen((prev) => !prev), []);

  return (
    <>
      {/* ── Announcement Bar ── */}
      <div className={styles.announcementBar}>
        <span>Free Shipping Across India | Talk to us? +91-78383 11988</span>
      </div>

      {/* ── Main Navbar ── */}
      <nav
        className={`${styles.navbar} ${scrolled ? styles.scrolled : styles.atTop}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className={styles.inner}>

          {/* Logo */}
          <a href="/" className={styles.logo} aria-label="AJAVEDA – Go to homepage" style={{ display: 'flex', alignItems: 'center' }}>
            {!logoError ? (
              <img 
                src="https://cdn.shopify.com/s/files/1/0637/8962/9599/files/logo_733a0d91-c8cf-4561-b3f3-4392971fa7c8.png?v=1711803986" 
                alt="AJAVEDA" 
                onError={() => setLogoError(true)}
                style={{ 
                  height: '36px', 
                  width: 'auto', 
                  display: 'block',
                  // Ensure visibility on light background by converting any logo pixels to moss green (#4A5D33)
                  filter: 'brightness(0) saturate(100%) invert(32%) sepia(18%) saturate(1039%) hue-rotate(44deg) brightness(92%) contrast(85%)'
                }} 
              />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
                <span className={styles.logoName} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ color: 'var(--color-accent-green)' }}>✦</span> AJAVEDA
                </span>
                <span className={styles.logoTagline}>Ayurvedic Wellness</span>
              </div>
            )}
          </a>

          {/* Desktop Links */}
          <ul className={styles.navLinks} role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={styles.navLink}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className={styles.navActions}>
            <button 
              onClick={toggleCart} 
              className={styles.cartIconBtn} 
              aria-label="Toggle cart"
              style={{ marginRight: '8px' }}
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {cart.length > 0 && (
                <span className={styles.cartBadge}>
                  {cart.reduce((sum, i) => sum + i.quantity, 0)}
                </span>
              )}
            </button>
            <a href="/#assessment" className={styles.ctaBtn}>
              Take Assessment
            </a>
          </div>

          {/* Hamburger */}
          <button
            className={`${styles.hamburger} ${drawerOpen ? styles.open : ''}`}
            onClick={toggleDrawer}
            aria-expanded={drawerOpen}
            aria-controls="mobile-drawer"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* ── Overlay (backdrop) ── */}
      <div
        className={`${styles.overlay} ${drawerOpen ? styles.visible : ''}`}
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* ── Mobile Drawer ── */}
      <aside
        id="mobile-drawer"
        className={`${styles.drawer} ${drawerOpen ? styles.open : ''}`}
        aria-label="Mobile navigation drawer"
        aria-modal="true"
        role="dialog"
        aria-hidden={!drawerOpen}
      >
        {/* Decorative radial glow */}
        <div className={styles.drawerAccent} aria-hidden="true" />

        <div className={styles.drawerInner}>

          {/* Nav Links */}
          <ul className={styles.drawerNav} role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className={styles.drawerNavItem}>
                <a
                  href={link.href}
                  className={styles.drawerLink}
                  onClick={closeDrawer}
                  tabIndex={drawerOpen ? 0 : -1}
                >
                  {link.label}
                  <span className={styles.drawerLinkArrow} aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>

          {/* Drawer Footer */}
          <div className={styles.drawerFooter}>
            <a
              href="#assessment"
              className={styles.drawerCta}
              onClick={closeDrawer}
              tabIndex={drawerOpen ? 0 : -1}
            >
              Start Your Wellness Assessment
            </a>
            <p className={styles.drawerSubtext}>
              Free · Personalised · 3 minutes
            </p>
          </div>
        </div>
      </aside>

      {/* Premium Luxury Cart Drawer */}
      <CartDrawer />
    </>
  );
}
