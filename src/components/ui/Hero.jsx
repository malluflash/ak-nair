import React from 'react';
import Button from './Button';

const Hero = ({ 
  title, 
  subtitle, 
  description, 
  primaryCTA, 
  secondaryCTA,
  backgroundImage,
  gradient = true,
  className = '' 
}) => {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Background */}
      <div className="absolute inset-0 z-0">
        {gradient ? (
          <div className="absolute inset-0 gradient-bg"></div>
        ) : (
          backgroundImage && (
            <img 
              src={backgroundImage} 
              alt="" 
              className="w-full h-full object-cover"
            />
          )
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/80 to-neutral-900/40"></div>
      </div>

      {/* Decorative elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-float animation-delay-400"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom section-padding">
        <div className="max-w-4xl">
          {subtitle && (
            <p className="text-secondary-400 font-semibold uppercase tracking-wide text-sm mb-4 animate-fade-in">
              {subtitle}
            </p>
          )}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in-up">
            {title}
          </h1>
          {description && (
            <p className="text-xl md:text-2xl text-neutral-200 mb-8 max-w-2xl animate-fade-in-up animation-delay-200">
              {description}
            </p>
          )}
          <div className="flex flex-wrap gap-4 animate-fade-in-up animation-delay-400">
            {primaryCTA && (
              <Button 
                variant="secondary" 
                to={primaryCTA.to} 
                href={primaryCTA.href}
              >
                {primaryCTA.text}
              </Button>
            )}
            {secondaryCTA && (
              <Button 
                variant="outline" 
                to={secondaryCTA.to}
                href={secondaryCTA.href}
                className="border-white text-white hover:bg-white/10"
              >
                {secondaryCTA.text}
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom wave decoration */}
      <div className="absolute bottom-0 left-0 right-0 z-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="#fafafa"/>
        </svg>
      </div>
    </div>
  );
};

export default Hero;
