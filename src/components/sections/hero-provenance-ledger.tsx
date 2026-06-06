import React from 'react';
import { siteContent } from '../../lib/siteContent';

export const HeroProvenanceLedger = () => {
  return (
    <section className="py-20 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium mb-6">
            {siteContent.hero?.headline ?? ''}
          </h1>
          <p className="text-lg md:text-xl mb-8">
            {siteContent.hero?.subheadline ?? ''}
          </p>
          
          <div className="mb-8">
            {(siteContent.hero?.standards ?? []).map((standard, index) => (
              <div key={index} className="flex items-center mb-2">
                <span className="w-2 h-2 rounded-full bg-accent mr-3"></span>
                <span>{standard}</span>
              </div>
            ))}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-6 py-3 bg-accent text-bg font-medium rounded-sm">
              {siteContent.hero?.primaryCta ?? ''}
            </button>
            <button className="px-6 py-3 border border-accent text-accent font-medium rounded-sm">
              {siteContent.hero?.secondaryCta ?? ''}
            </button>
          </div>
          
          <p className="text-sm mt-4 opacity-80">
            {siteContent.hero?.responseTime ?? ''}
          </p>
        </div>
        
        <div className="relative aspect-square bg-secondary rounded-sm overflow-hidden">
          {/* Image placeholder - would be replaced with actual component render */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg">Component Render with Stress Plot Overlay</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroProvenanceLedger;