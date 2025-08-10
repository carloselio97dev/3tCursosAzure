
'use client';
import React from 'react';

const Benefits = () => {
  return (
    <section className="benefits">
      <div className="container">
        <h2 className="section-title">Lo Que Obtendrás</h2>
        <div className="benefits-grid">
          <div className="benefit-card modern-card">
            <div className="benefit-icon modern-icon salary-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
            </div>
            <div className="benefit-title">+45% Salario</div>
            <p>Incremento promedio de nuestros egresados en 3 meses</p>
          </div>
          <div className="benefit-card modern-card">
            <div className="benefit-icon modern-icon patterns-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12,2 2,7 12,12 22,7 12,2"/>
                <polyline points="2,17 12,22 22,17"/>
                <polyline points="2,12 12,17 22,12"/>
              </svg>
            </div>
            <div className="benefit-title">20 Patrones</div>
            <p>Los mismos que usan Netflix, Uber y Microsoft</p>
          </div>
          <div className="benefit-card modern-card">
            <div className="benefit-icon modern-icon practical-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="16,18 22,12 16,6"/>
                <polyline points="8,6 2,12 8,18"/>
              </svg>
            </div>
            <div className="benefit-title">100% Práctico</div>
            <p>3 proyectos reales para tu portafolio</p>
          </div>
          <div className="benefit-card modern-card">
            <div className="benefit-icon modern-icon video-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="23,7 16,12 23,17 23,7"/>
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
              </svg>
            </div>
            <div className="benefit-title">Clases Grabadas</div>
            <p>Acceso de por vida a todas las grabaciones</p>
          </div>
          <div className="benefit-card modern-card">
            <div className="benefit-icon modern-icon community-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <div className="benefit-title">Comunidad</div>
            <p>Red de contactos con +500 profesionales</p>
          </div>
          <div className="benefit-card modern-card">
            <div className="benefit-icon modern-icon certificate-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="7"/>
                <polyline points="8.21,13.89 7,23 12,20 17,23 15.79,13.88"/>
              </svg>
            </div>
            <div className="benefit-title">Certificado</div>
            <p>Avalado por Microsoft Partner</p>
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <a href="#" className="cta-button modern-cta" onClick={() => console.log('trackAndRedirect("Benefits_CTA")')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M8 2v4l-3 3h7l-3-3V2"/>
              <path d="M16 8h3l-3 3v7l3-3h-3"/>
            </svg>
            RESERVAR MI CUPO
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
