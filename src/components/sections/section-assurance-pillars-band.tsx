import React from 'react';
import { siteContent } from '../../lib/siteContent';

export const AssurancePillarsBand = () => {
  return (
    <section className="py-20 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto bg-secondary">
      <h2 className="text-3xl md:text-4xl font-display font-medium mb-12 text-center">
        {siteContent.assurance?.title ?? ''}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {(siteContent.assurance?.pillars ?? []).map((pillar, index) => (
          <div key={index} className="border border-hairline rounded-sm p-6">
            <h3 className="text-xl font-display font-medium mb-4">{pillar.name}</h3>
            <p className="text-sm">{pillar.description}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-12 pt-6 border-t border-hairline">
        <div className="flex flex-wrap justify-center gap-2">
          {(siteContent.assurance?.metadata ?? []).map((item, index) => (
            <span key={index} className="px-3 py-1 text-xs border border-hairline rounded-full">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AssurancePillarsBand;