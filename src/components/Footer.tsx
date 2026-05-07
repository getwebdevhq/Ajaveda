import React from 'react';
import { Button } from './Button';

export const CTA = () => {
  return (
    <section style={{ 
      padding: '8rem 0', 
      backgroundColor: 'var(--color-primary)', 
      color: '#fff',
      textAlign: 'center'
    }}>
      <div className="container">
        <h2 className="text-h2" style={{ color: '#fff', marginBottom: '1.5rem' }}>
          Take Control Of Your Metabolic Wellness Naturally
        </h2>
        <p className="text-body-lg" style={{ color: 'rgba(255,255,255,0.8)', maxWidth: '600px', margin: '0 auto 3rem' }}>
          Explore research-inspired Ayurvedic support designed for modern lifestyles.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <Button variant="secondary" style={{ backgroundColor: '#fff', color: 'var(--color-primary)' }}>
            Start Your Wellness Journey
          </Button>
        </div>
      </div>
    </section>
  );
};

export const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--color-background)', padding: '4rem 0 2rem', borderTop: '1px solid var(--color-border)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: 'var(--color-primary)', marginBottom: '1rem' }}>AJAVEDA</h3>
            <p className="text-small" style={{ opacity: 0.8 }}>
              Science-backed Ayurvedic wellness for diabetes and metabolic health. Minimal. Sophisticated. Human-centered.
            </p>
          </div>
          <div>
            <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li><a href="#" className="text-small">Shop Diabetes Care</a></li>
              <li><a href="#" className="text-small">Wellness Assessment</a></li>
              <li><a href="#" className="text-small">Our Philosophy</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Scientific References</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li><a href="#" className="text-small">Peer-Reviewed Papers</a></li>
              <li><a href="#" className="text-small">Clinical Trials</a></li>
              <li><a href="#" className="text-small">Ingredient Index</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Newsletter</h4>
            <p className="text-small" style={{ marginBottom: '1rem' }}>Get personalized wellness insights.</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input type="email" placeholder="Email address" style={{ padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '4px', flexGrow: 1 }} />
              <button style={{ padding: '0.5rem 1rem', backgroundColor: 'var(--color-primary)', color: '#fff', borderRadius: '4px' }}>Join</button>
            </div>
          </div>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '2rem', borderTop: '1px solid var(--color-border)', flexWrap: 'wrap', gap: '1rem' }}>
          <p className="text-small">&copy; {new Date().getFullYear()} AJAVEDA. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <span className="text-small">Privacy Policy</span>
            <span className="text-small">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
