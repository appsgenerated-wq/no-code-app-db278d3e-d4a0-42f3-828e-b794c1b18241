import React from 'react';
import Button from './Button';

const Hero = ({ title, subtitle, primaryAction, secondaryAction }) => {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight">
            {title}
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
            {subtitle}
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            {primaryAction && (
              <Button href={primaryAction.href} size="lg">
                {primaryAction.text}
              </Button>
            )}
            {secondaryAction && (
              <a href={secondaryAction.href} className="font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 inline-flex items-center justify-center px-6 py-3 text-lg bg-transparent hover:bg-blue-50 text-blue-600 border border-blue-600 focus:ring-blue-500">
                {secondaryAction.text}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;