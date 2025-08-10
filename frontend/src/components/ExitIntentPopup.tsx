'use client';
import React, { useState, useEffect } from 'react';

const ExitIntentPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !isOpen) {
        setIsOpen(true);
        // fbq('track', 'CustomEvent', ...);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isOpen]);

  const closePopup = () => {
    setIsOpen(false);
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="popup-overlay" id="exitPopup" onClick={(e) => e.target === e.currentTarget && closePopup()}>
      <div className="popup-content">
        <span className="popup-close" onClick={closePopup}>&times;</span>
        <h3 className="popup-title">¡ESPERA! 🎁</h3>
        <p>Tenemos un descuento especial solo para ti</p>
        <div className="popup-offer">S/100 DE DESCUENTO</div>
        <p>Usa el código: <strong>AZURE100</strong></p>
        <a href="#" className="cta-button" onClick={() => console.log('trackAndRedirect("Exit_Popup_CTA")')} style={{ marginTop: '20px' }}>
          APLICAR DESCUENTO
        </a>
      </div>
    </div>
  );
};

export default ExitIntentPopup;
