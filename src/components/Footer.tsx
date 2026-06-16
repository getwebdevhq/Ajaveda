'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import styles from './Footer.module.css';

const socialLinks = [
  { 
    label: 'Instagram', 
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
      </svg>
    ), 
    href: 'https://instagram.com' 
  },
  { 
    label: 'Facebook', 
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
      </svg>
    ), 
    href: 'https://facebook.com' 
  },
  { 
    label: 'Twitter', 
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
      </svg>
    ), 
    href: 'https://twitter.com' 
  }
];

export const Footer = () => {
  const [email, setEmail] = useState('');
  
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert(`Thank you for subscribing! Insights will be delivered to ${email}.`);
      setEmail('');
    }
  };

  const footerLinks = {
    'Company': [
      { label: 'Home', href: '/' },
      { label: 'About AJAVEDA', href: '/about' },
      { label: 'Founder Story', href: '/#story' },
      { label: 'Contact Us', href: '/contact' }
    ],
    'Science & Tools': [
      { label: 'Peer-Reviewed Research', href: '/research' },
      { label: 'Clinical Telemetry', href: '/results' },
      { label: 'Wellness Assessment', href: '/recommendation' }
    ],
    'Policies': [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms & Conditions', href: '/terms-conditions' },
      { label: 'Shipping Policy', href: '/shipping-policy' },
      { label: 'Returns & Exchange', href: '/returns-exchange' }
    ]
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        
        {/* Main Grid */}
        <div className={styles.grid}>
          
          {/* Brand Info */}
          <div className={styles.brandCol}>
            <h3 className={styles.logo}>AJAVEDA</h3>
            <p className={styles.tagline}>
              Personalized Ayurvedic wellness for modern metabolic health. Research-inspired. Standardized potency. Heavy-metal screened.
            </p>
            
            <div className={styles.contactInfo}>
              <span className={styles.contactTitle}>Direct Inquiries</span>
              <a href="mailto:ajaherbal1@gmail.com" className={styles.contactLink}>
                <Mail size={14} />
                <span>ajaherbal1@gmail.com</span>
              </a>
              <a href="tel:+917838311988" className={styles.contactLink}>
                <Phone size={14} />
                <span>+91-78383 11988</span>
              </a>
              <div className={styles.address}>
                <MapPin size={14} className={styles.addressIcon} />
                <span>Faridabad, Haryana, 121004</span>
              </div>
            </div>

            <div className={styles.socialRow}>
              {socialLinks.map((link, idx) => (
                <a key={idx} href={link.href} className={styles.socialIcon} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className={styles.linkCol}>
              <h4 className={styles.colTitle}>{category}</h4>
              <ul className={styles.linkList}>
                {links.map((link, idx) => (
                  <li key={idx} className={styles.listItem}>
                    {link.href.startsWith('/') ? (
                      <Link href={link.href} className={styles.link}>
                        <span>{link.label}</span>
                      </Link>
                    ) : (
                      <a href={link.href} className={styles.link}>
                        <span>{link.label}</span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter Signup */}
          <div className={styles.newsletterCol}>
            <h4 className={styles.colTitle}>Wellness Insights</h4>
            <p className={styles.newsletterText}>
              Subscribe to receive curated research updates, dietary dinacharya guides, and metabolic tips.
            </p>
            <form onSubmit={handleSubscribe} className={styles.form}>
              <input
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
                required
              />
              <button type="submit" className={styles.submitBtn} aria-label="Subscribe">
                <ArrowRight size={16} />
              </button>
            </form>
          </div>

        </div>

        {/* Quality Seals Bar */}
        <div className={styles.sealsRow}>
          {['AYUSH Certified', 'GMP Standard Spec', 'ICP-MS Heavy-Metal Screened', '100% Wild Sourced'].map((seal, i) => (
            <span key={i} className={styles.sealBadge}>{seal}</span>
          ))}
        </div>

        {/* Legal Disclaimer & Copyright */}
        <div className={styles.bottomBar}>
          <p className={styles.disclaimer}>
            * These statements have not been evaluated by the FDA or AYUSH. AJAVEDA products are formulated as wellness support structures for healthy physiological and glucose parameters already in the normal range. They are not intended to diagnose, treat, prevent, or cure any disease. Consult a medical professional prior to dietary transitions.
          </p>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} AJAVEDA. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};
