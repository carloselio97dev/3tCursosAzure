'use client';
import React from 'react';

const Hero = () => {
  return (
    <section className="hero-modern">
      {/* Background decorative elements */}
      <div className="hero-background">
        <div className="floating-orb orb-1"></div>
        <div className="floating-orb orb-2"></div>
        <div className="floating-orb orb-3"></div>
      </div>
      
      <div className="hero-content">
        {/* Premium badge */}
        <div className="premium-badge">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L13.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L10.91 8.26L12 2Z"/>
          </svg>
          CURSO PREMIUM DE AZURE
        </div>

        {/* Main headline */}
        <h1 className="hero-title">
          <span className="main-text">Domina los 20 Patrones de Azure</span>
          <br />
          <span className="sub-text">
            que Usan <span className="netflix">Netflix</span>, <span className="uber">Uber</span> y <span className="microsoft">Microsoft</span>
          </span>
        </h1>

        {/* Subtitle */}
        <p className="hero-subtitle">
          <span className="highlight-azure">Curso intensivo de 6 semanas</span> que transformará tu carrera en Cloud Computing 
          y te dará las habilidades más demandadas por las empresas tech
        </p>

        {/* Stats row */}
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-number cyan">2,847+</div>
            <div className="stat-label">Estudiantes Certificados</div>
          </div>
          <div className="stat-card">
            <div className="stat-number green">98%</div>
            <div className="stat-label">Tasa de Éxito</div>
          </div>
          <div className="stat-card">
            <div className="stat-number yellow">$85k</div>
            <div className="stat-label">Salario Promedio</div>
          </div>
        </div>

        {/* Features grid */}
        <div className="features-grid">
          <div className="feature-card blue-card">
            <div className="feature-icon blue-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3>Certificación Oficial</h3>
            <p>Certificado reconocido por Microsoft y las principales empresas tech</p>
          </div>
          
          <div className="feature-card purple-card">
            <div className="feature-icon purple-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
            <h3>Portafolio Real</h3>
            <p>3 proyectos que puedes mostrar en entrevistas de trabajo</p>
          </div>
          
          <div className="feature-card green-card">
            <div className="feature-icon green-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="m23 21-3.5-3.5M21 11.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0z"/>
              </svg>
            </div>
            <h3>Mentoría 1-on-1</h3>
            <p>Acompañamiento personalizado hasta conseguir tu primer trabajo</p>
          </div>
        </div>

        {/* Social proof */}
        <div className="social-proof">
          <div className="avatars-group">
            <div className="avatar">A</div>
            <div className="avatar">B</div>
            <div className="avatar">C</div>
            <div className="avatar">D</div>
            <div className="avatar">E</div>
          </div>
          <div className="rating-info">
            <div className="stars">
              <span className="star">⭐</span>
              <span className="star">⭐</span>
              <span className="star">⭐</span>
              <span className="star">⭐</span>
              <span className="star">⭐</span>
            </div>
            <p>4.9/5 de 2,847 estudiantes</p>
          </div>
        </div>

        {/* Main CTA */}
        <button className="hero-cta-button" onClick={() => console.log('trackAndRedirect("Hero_CTA")')}>
          <div className="cta-glow"></div>
          <div className="cta-content">
            <svg className="whatsapp-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 16.292c-.224.62-.862 1.133-1.421 1.287-.348.096-.803.172-2.328-.498-1.958-.862-3.21-2.79-3.308-2.918-.099-.13-.809-1.077-.809-2.054 0-.978.512-1.459.694-1.659.178-.195.388-.244.517-.244l.374.006c.12.005.282-.045.44.336.16.386.557 1.357.606 1.456.05.099.084.215.017.346-.066.131-.099.213-.195.328-.098.115-.206.257-.295.345-.09.088-.182.182-.078.358.102.174.456.754.979 1.221.672.602 1.238.79 1.414.877.174.088.277.074.377-.044.099-.12.424-.496.538-.666.114-.172.227-.143.38-.088.156.057.99.468 1.162.557.172.088.287.131.328.204.04.074.04.432-.184 1.052z"/>
            </svg>
¡COMENZAR MI FORMACIÓN AHORA!
          </div>
        </button>

        {/* Info banner */}
        <div className="info-banner-modern">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
          <span>Únete a más de <strong className="students-text">2,847 estudiantes</strong> certificados</span>
        </div>

        {/* Guarantee badge */}
        <div className="guarantee-badge">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L13.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L10.91 8.26L12 2Z"/>
          </svg>
          ⭐ Garantía de satisfacción 100% o te devolvemos tu dinero
        </div>
      </div>
    </section>
  );
};

export default Hero;