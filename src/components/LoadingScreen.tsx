import React, { useEffect, useState } from 'react';
import logo from '../assets/logo.svg'; // must match this file's actual location

const LoadingScreen: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const handleLoad = () => {
      setIsFading(true);
      setTimeout(() => {
        setIsLoading(false);
      }, 300);
    };

    if (document.readyState === 'complete') {
      setTimeout(handleLoad, 500);
    } else {
      window.addEventListener('load', () => setTimeout(handleLoad, 500));
    }

    // Fallback timeout
    const timeout = setTimeout(() => {
      setIsFading(true);
      setTimeout(() => setIsLoading(false), 300);
    }, 2000);

    return () => {
      window.removeEventListener('load', handleLoad);
      clearTimeout(timeout);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-background transition-opacity duration-300 ${
        isFading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Logo */}
      <div className="relative">
        <img
          src={logo}
          alt="Logo"
          className="h-20 w-20 object-contain drop-shadow-lg"
        />
        {/* Glow effect */}
        <div className="absolute inset-0 animate-pulse-glow rounded-full" />
      </div>

      {/* Loading dots */}
      <div className="mt-6 flex gap-2">
        <div className="h-2 w-2 animate-bounce rounded-full bg-primary" style={{ animationDelay: '0ms' }} />
        <div className="h-2 w-2 animate-bounce rounded-full bg-primary" style={{ animationDelay: '150ms' }} />
        <div className="h-2 w-2 animate-bounce rounded-full bg-primary" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  );
};

export default LoadingScreen;