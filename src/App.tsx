import React, { useEffect, useRef } from 'react';
import { VideoBackground } from './components/VideoBackground';
import { MatrixText } from './components/MatrixText';

function App() {
  useEffect(() => {
    // Force l'activation du contexte audio dès le chargement
    const enableAudioContext = () => {
      // Création d'un contexte audio pour débloquer les restrictions
      try {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        if (audioContext.state === 'suspended') {
          audioContext.resume();
        }
        console.log('🎵 Contexte audio activé');
      } catch (error) {
        console.log('⚠️ Impossible d\'activer le contexte audio:', error);
      }
    };

    // Tentative immédiate
    enableAudioContext();

    // Activation sur première interaction
    const handleFirstInteraction = () => {
      enableAudioContext();
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('touchstart', handleFirstInteraction);
      document.removeEventListener('keydown', handleFirstInteraction);
    };

    document.addEventListener('click', handleFirstInteraction);
    document.addEventListener('touchstart', handleFirstInteraction);
    document.addEventListener('keydown', handleFirstInteraction);

    return () => {
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('touchstart', handleFirstInteraction);
      document.removeEventListener('keydown', handleFirstInteraction);
    };
  }, []);

  // Votre vidéo personnalisée
  const videoUrl = "/ssstik.io_@edit.ciraw_1755251251328.mp4";

  return (
    <div className="min-h-screen bg-black overflow-hidden relative antialiased professional-shadow">
      <VideoBackground videoUrl={videoUrl} />
      
      {/* Overlay professionnel pour améliorer le contraste */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-transparent to-black/40 pointer-events-none z-5" />
      
      <div className="absolute inset-0 flex items-center justify-center z-10 p-4">
        <MatrixText />
      </div>
      
      {/* Indicateur discret de qualité professionnelle */}
      <div className="absolute bottom-4 left-4 z-20 opacity-70 hover:opacity-100 transition-all duration-500">
        <div className="text-green-400 text-xs font-mono tracking-wider animate-matrix-pulse">
          MATRIX SYSTEM v3.0 - PREMIUM EDITION
        </div>
      </div>
    </div>
  );
}

export default App;