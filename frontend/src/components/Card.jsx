import React from 'react';

const Card = ({ title, children, className = '' }) => {
  return (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 ${className}`}>
      {title && <h3 className="text-xl font-semibold text-gray-900 p-6 border-b border-gray-200">{title}</h3>}
      <div className="p-6">
        {children}
      </div>
    </div>
  );
};

export default Card;