import React, { useState, useEffect, useMemo } from 'react';

export const MatrixText: React.FC = () => {
  const [displayText, setDisplayText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [isComplete, setIsComplete] = useState(false);
  const [glitchActive, setGlitchActive] = useState(false);
  const targetText = 'MATRIX';

  // Particules d'énergie magnifiques
  const particles = useMemo(() => 
    [...Array(24)].map((_, i) => ({
      id: i,
      size: 1 + Math.random() * 3,
      left: 10 + Math.random() * 80,
      top: 10 + Math.random() * 80,
      delay: i * 0.3,
      duration: 4 + Math.random() * 3
    })), []
  );

  // Vagues d'énergie concentriques
  const waves = useMemo(() => 
    [...Array(8)].map((_, i) => ({
      id: i,
      size: (i + 1) * 40,
      delay: i * 0.5,
      duration: 3 + i * 0.3
    })), []
  );

  // Rayons d'énergie rotatifs
  const rays = useMemo(() => 
    [...Array(12)].map((_, i) => ({
      id: i,
      angle: (i * 30),
      length: 60 + Math.random() * 40,
      delay: i * 0.2,
      duration: 8 + Math.random() * 4
    })), []
  );

  // Éclairs d'énergie
  const lightnings = useMemo(() => 
    [...Array(6)].map((_, i) => ({
      id: i,
      width: 1 + Math.random() * 2,
      height: 20 + Math.random() * 40,
      left: 20 + Math.random() * 60,
      top: 20 + Math.random() * 60,
      delay: i * 1.5,
      duration: 2 + Math.random() * 2
    })), []
  );

  useEffect(() => {
    let currentIndex = 0;
    
    const typingInterval = setInterval(() => {
      if (currentIndex <= targetText.length) {
        setDisplayText(targetText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        setIsComplete(true);
        
        // Effet de glitch périodique
        const glitchInterval = setInterval(() => {
          setGlitchActive(true);
          setTimeout(() => setGlitchActive(false), 200);
        }, 8000);

        return () => clearInterval(glitchInterval);
      }
    }, 150);

    // Animation du curseur
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);

    return () => {
      clearInterval(typingInterval);
      clearInterval(cursorInterval);
    };
  }, []);

  return (
    <div className="absolute top-8 left-8 select-none z-20">
      <div className="relative">
        {/* Fond géométrique élégant */}
        <div className="absolute inset-0 -m-20">
          {isComplete && (
            <>
              {/* Lignes de scan futuristes */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-green-400/40 to-transparent
                               animate-scan-line" style={{ top: '20%' }} />
                <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-green-400/30 to-transparent
                               animate-scan-line-slow" style={{ top: '60%' }} />
                <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-green-400/20 to-transparent
                               animate-scan-line-reverse" style={{ top: '80%' }} />
              </div>
            </>
          )}
        </div>

        {/* Rayons d'énergie rotatifs */}
        <div className="absolute inset-0 -m-16">
          {isComplete && rays.map((ray) => (
            <div
              key={`ray-${ray.id}`}
              className="absolute top-1/2 left-1/2 origin-left bg-gradient-to-r 
                         from-green-400/40 via-green-400/20 to-transparent
                         animate-rotate-slow"
              style={{
                width: `${ray.length}px`,
                height: '2px',
                transform: `translate(-50%, -50%) rotate(${ray.angle}deg)`,
                animationDelay: `${ray.delay}s`,
                animationDuration: `${ray.duration}s`,
                filter: 'blur(0.5px)',
                boxShadow: '0 0 10px rgba(0,255,65,0.6)'
              }}
            />
          ))}
        </div>

        {/* Éclairs d'énergie */}
        <div className="absolute inset-0 pointer-events-none">
          {isComplete && lightnings.map((lightning) => (
            <div
              key={`lightning-${lightning.id}`}
              className="absolute bg-green-400 opacity-80 animate-fade-in"
              style={{
                width: `${lightning.width}px`,
                height: `${lightning.height}px`,
                left: `${lightning.left}%`,
                top: `${lightning.top}%`,
                animationDelay: `${lightning.delay}s`,
                animationDuration: `${lightning.duration}s`,
                filter: 'blur(1px)',
                boxShadow: '0 0 15px rgba(0,255,65,0.8)'
              }}
            />
          ))}
        </div>

        {/* Texte principal avec effets spectaculaires */}
        <div className="relative z-10">
          {/* Ombre portée multiple pour la profondeur */}
          <h1 className="absolute top-0 left-0 text-4xl sm:text-5xl md:text-6xl 
                         font-black font-mono text-green-400/30 blur-sm
                         tracking-[0.3em] transform scale-105">
            {displayText}
          </h1>
          
          {/* Reflet supérieur */}
          <h1 className="absolute -top-1 left-0 text-4xl sm:text-5xl md:text-6xl 
                         font-black font-mono text-white/40 blur-[0.5px]
                         tracking-[0.3em] transform scale-98">
            {displayText}
          </h1>
          
          {/* Texte principal avec glow spectaculaire */}
          <h1 className={`relative text-4xl sm:text-5xl md:text-6xl 
                         font-black font-mono text-white
                         tracking-[0.3em] transform transition-all duration-500
                         ${isComplete ? 'matrix-premium-glow' : ''}
                         ${glitchActive ? 'matrix-glitch' : ''}`}>
            {displayText.split('').map((char, index) => (
              <span
                key={index}
                className="inline-block animate-float-optimized"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  animationDuration: `${3 + Math.random()}s`
                }}
              >
                {char}
              </span>
            ))}
            <span className={`${showCursor ? 'opacity-100' : 'opacity-0'} 
                             transition-opacity duration-200 
                             text-green-400 matrix-cursor-optimized animate-matrix-pulse`}>
              |
            </span>
          </h1>

          {/* Highlight supérieur pour l'effet métallique */}
          <div className="absolute -top-2 left-0 w-full h-1 
                          bg-gradient-to-r from-transparent via-white/60 to-transparent
                          blur-sm opacity-80" />
        </div>
        
        {/* Particules d'énergie flottantes */}
        <div className="absolute inset-0 pointer-events-none">
          {isComplete && particles.map((particle) => (
            <div
              key={`particle-${particle.id}`}
              className="absolute bg-green-400 rounded-full opacity-80 animate-float"
              style={{
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${particle.duration}s`,
                boxShadow: '0 0 15px rgba(0,255,65,0.8)'
              }}
            />
          ))}
        </div>
        
        {/* Aura élégante derrière le texte */}
        {isComplete && (
          <>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
                           w-64 h-32 
                           bg-gradient-radial from-green-400/20 via-green-400/10 to-transparent
                           blur-2xl pointer-events-none animate-quantum-glow" />
            
            {/* Effet holographique premium */}
            <div className="absolute inset-0 holographic-effect pointer-events-none" />
            
            {/* Flux d'énergie */}
            <div className="absolute top-1/2 left-0 w-full h-px 
                           bg-gradient-to-r from-transparent via-green-400/60 to-transparent
                           animate-energy-flow" />
          </>
        )}
      </div>
      
      {/* Effet holographique élégant */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-60">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-green-400/40 to-transparent
                        animate-hologram-optimized transform" />
      </div>
      
      {/* Reflets subtils */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 via-transparent to-green-400/20
                        animate-subtle-shimmer" />
      </div>
    </div>
  );
};