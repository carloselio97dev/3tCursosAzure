
'use client';
import React from 'react';

const Pricing = () => {
  return (
    <section className="pricing">
      <div className="container">
        <h2 className="section-title">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="inline mr-3">
            <line x1="12" y1="2" x2="12" y2="22"/>
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
          </svg>
          Inversión Especial
        </h2>
        <div className="price-card modern-price-card">
          <div className="price-savings modern-savings">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            AHORRA S/300 HOY
          </div>
          <div className="pricing-info">
            <div className="price-original">Precio Regular: <span className="strikethrough">S/900</span></div>
            <div className="price-current">S/600</div>
            <p className="payment-options">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                <line x1="1" y1="10" x2="23" y2="10"/>
              </svg>
              o 3 cuotas de S/210
            </p>
          </div>
          <ul className="features-list modern-features">
            <li>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#26de81" strokeWidth="2">
                <polyline points="20,6 9,17 4,12"/>
              </svg>
              36 horas de clases en vivo
            </li>
            <li>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#26de81" strokeWidth="2">
                <polyline points="20,6 9,17 4,12"/>
              </svg>
              20 patrones empresariales
            </li>
            <li>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#26de81" strokeWidth="2">
                <polyline points="20,6 9,17 4,12"/>
              </svg>
              3 proyectos para tu portafolio
            </li>
            <li>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#26de81" strokeWidth="2">
                <polyline points="20,6 9,17 4,12"/>
              </svg>
              Certificado profesional
            </li>
            <li>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#26de81" strokeWidth="2">
                <polyline points="20,6 9,17 4,12"/>
              </svg>
              Acceso de por vida
            </li>
            <li>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#26de81" strokeWidth="2">
                <polyline points="20,6 9,17 4,12"/>
              </svg>
              Comunidad exclusiva
            </li>
            <li>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#26de81" strokeWidth="2">
                <polyline points="20,6 9,17 4,12"/>
              </svg>
              Garantía de 7 días
            </li>
          </ul>
        </div>
        <div style={{ marginTop: '40px' }}>
          <a href="#" className="cta-button modern-cta pricing-cta" onClick={() => console.log('trackAndRedirect("Pricing_CTA")')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/>
              <path d="M13 13l6 6"/>
            </svg>
            INSCRIBIRME CON DESCUENTO
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
