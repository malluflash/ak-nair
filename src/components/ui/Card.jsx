import React from 'react';

const Card = ({ children, className = '', hover = true, ...props }) => {
  const hoverClass = hover ? 'card-hover' : '';
  
  return (
    <div className={`card ${hoverClass} ${className}`} {...props}>
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '' }) => (
  <div className={`p-6 ${className}`}>
    {children}
  </div>
);

export const CardBody = ({ children, className = '' }) => (
  <div className={`p-6 pt-0 ${className}`}>
    {children}
  </div>
);

export const CardFooter = ({ children, className = '' }) => (
  <div className={`p-6 pt-0 border-t border-neutral-200 ${className}`}>
    {children}
  </div>
);

export default Card;
