import React from 'react';

const SectionHeader = ({ 
  title, 
  subtitle, 
  description, 
  centered = true,
  className = '' 
}) => {
  const alignmentClass = centered ? 'text-center' : 'text-left';
  
  return (
    <div className={`mb-12 ${alignmentClass} ${className}`}>
      {subtitle && (
        <p className="text-primary-600 font-semibold uppercase tracking-wide text-sm mb-2 animate-fade-in">
          {subtitle}
        </p>
      )}
      <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4 animate-fade-in-up">
        {title}
      </h2>
      {description && (
        <p className="text-lg text-neutral-600 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
          {description}
        </p>
      )}
      <div className="mt-6 flex justify-center">
        <div className="h-1 w-24 bg-gradient-to-r from-primary-600 to-secondary-500 rounded-full"></div>
      </div>
    </div>
  );
};

export default SectionHeader;
