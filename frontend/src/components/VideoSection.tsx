'use client';
import React from 'react';

const VideoSection = () => {
  const playVideo = () => {
    // fbq('track', 'ViewContent', {
    //   content_name: 'Course Video',
    //   content_type: 'video'
    // });
    alert('Aquí se mostraría tu video. Integra con YouTube/Vimeo');
  };

  return (
    <section className="video-section">
      <div className="container">
        <h2 className="section-title">🎥 Mira Cómo Funciona</h2>
        <div className="video-container">
          <div className="video-placeholder" onClick={playVideo}>
            <div className="play-button">▶️</div>
          </div>
          <p style={{ marginTop: '20px', color: '#666' }}>
            Video de 3 minutos donde te muestro exactamente qué aprenderás
          </p>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
