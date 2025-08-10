
'use client';
import React from 'react';

const ProblemSolution = () => {
  return (
    <section className="problem-solution">
      <div className="container">
        <h2 className="section-title">¿Te Suena Familiar?</h2>
        <div className="problem-solution-grid">
          <div className="problem-box modern-box">
            <div className="box-header">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ff4757" strokeWidth="2" className="problem-icon">
                <circle cx="12" cy="12" r="10"/>
                <line x1="15" y1="9" x2="9" y2="15"/>
                <line x1="9" y1="9" x2="15" y2="15"/>
              </svg>
              <h3 style={{ color: '#ff4757' }}>El Problema</h3>
            </div>
            <ul className="modern-list">
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ff4757" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M16 16s-1.5-2-4-2-4 2-4 2"/>
                  <line x1="9" y1="9" x2="9.01" y2="9"/>
                  <line x1="15" y1="9" x2="15.01" y2="9"/>
                </svg>
                Gastas miles de soles en Azure sin saber optimizar
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ff4757" strokeWidth="2">
                  <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/>
                  <path d="M13 13l6 6"/>
                </svg>
                Tus aplicaciones se caen con tráfico alto
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ff4757" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14,2 14,8 20,8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                  <polyline points="10,9 9,9 8,9"/>
                </svg>
                No sabes cómo migrar de monolito a microservicios
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ff4757" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                  <path d="M8 21v-1a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 16 19.5v1"/>
                </svg>
                Te rechazaron en entrevistas por no conocer patrones avanzados
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ff4757" strokeWidth="2">
                  <line x1="12" y1="2" x2="12" y2="22"/>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                  <path d="M3 3l18 18"/>
                </svg>
                Ves que otros ganan S/5,000+ mientras tú estás estancado
              </li>
            </ul>
          </div>
          <div className="solution-box modern-box">
            <div className="box-header">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#26de81" strokeWidth="2" className="solution-icon">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <h3 style={{ color: '#26de81' }}>La Solución</h3>
            </div>
            <div className="solution-content">
              <p style={{ fontSize: '1.1em', marginTop: '15px', lineHeight: '1.6' }}>
                En <strong>6 semanas</strong> dominarás los <strong>20 patrones de arquitectura</strong> más importantes de Azure.
              </p>
              <div className="solution-features">
                <div className="solution-feature">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#26de81" strokeWidth="2">
                    <polyline points="20,6 9,17 4,12"/>
                  </svg>
                  <span>No más teoría aburrida</span>
                </div>
                <div className="solution-feature">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#26de81" strokeWidth="2">
                    <polyline points="20,6 9,17 4,12"/>
                  </svg>
                  <span>Soluciones reales para entrevistas</span>
                </div>
                <div className="solution-feature">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#26de81" strokeWidth="2">
                    <polyline points="20,6 9,17 4,12"/>
                  </svg>
                  <span>Aplicación inmediata en tu trabajo</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <a href="#" className="cta-button modern-cta advisor-cta" onClick={() => console.log('trackAndRedirect("Problem_Solution_CTA")')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            HABLAR CON UN ASESOR
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;

