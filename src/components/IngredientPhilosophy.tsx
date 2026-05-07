import React from 'react';

const ingredients = ['Fenugreek', 'Giloy', 'Jamun', 'Ashwagandha', 'Triphala'];

export const IngredientPhilosophy = () => {
  return (
    <section style={{ padding: 'var(--spacing-section) 0', backgroundColor: '#F9F9F6' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <h2 className="text-h2" style={{ marginBottom: '1rem' }}>Museum of Ayurveda</h2>
        <p className="text-body-lg" style={{ maxWidth: '600px', margin: '0 auto 4rem' }}>
          We meticulously source our ingredients, ensuring they meet the highest standards of clinical purity and potency.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '2rem' }}>
          {ingredients.map((ing, idx) => (
            <div key={idx} style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              gap: '1rem',
              width: '150px'
            }}>
              <div style={{
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                backgroundColor: '#E8E8E3',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.05)'
              }}>
                <svg fill="none" stroke="var(--color-primary)" strokeWidth="1.5" viewBox="0 0 24 24" width="48" height="48" opacity="0.6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                </svg>
              </div>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', color: 'var(--color-primary)' }}>{ing}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
