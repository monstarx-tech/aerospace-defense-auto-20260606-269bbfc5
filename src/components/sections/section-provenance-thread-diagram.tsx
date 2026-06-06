import React from 'react';
import { siteContent } from '../../lib/siteContent';

export const ProvenanceThreadDiagram = () => {
  return (
    <section className="py-20 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-display font-medium mb-12 text-center">
        {siteContent.provenanceThread?.title ?? ''}
      </h2>
      
      <div className="hidden md:block">
        {/* Desktop horizontal layout */}
        <div className="relative h-64">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-accent transform -translate-y-1/2"></div>
          
          <div className="grid grid-cols-4 gap-8 relative">
            {(siteContent.provenanceThread?.steps ?? []).map((step, index) => (
              <div key={index} className="relative">
                <div className="absolute top-1/2 left-0 right-0 h-8 bg-accent transform -translate-y-1/2"></div>
                <div className="relative bg-secondary p-6 rounded-sm border border-hairline">
                  <h3 className="text-xl font-display font-medium mb-2">{step.name}</h3>
                  <p className="text-sm mb-4">{step.description}</p>
                  <ul className="text-xs space-y-1">
                    {(step.outputs ?? []).map((output, i) => (
                      <li key={i} className="flex items-start">
                        <span className="w-1 h-1 rounded-full bg-accent mt-2 mr-2"></span>
                        <span>{output}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="md:hidden">
        {/* Mobile vertical layout */}
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-accent"></div>
          
          <div className="space-y-12 pl-16">
            {(siteContent.provenanceThread?.steps ?? []).map((step, index) => (
              <div key={index} className="relative">
                <div className="absolute -left-8 top-6 w-8 h-1 bg-accent"></div>
                <div className="bg-secondary p-6 rounded-sm border border-hairline">
                  <h3 className="text-xl font-display font-medium mb-2">{step.name}</h3>
                  <p className="text-sm mb-4">{step.description}</p>
                  <ul className="text-xs space-y-1">
                    {(step.outputs ?? []).map((output, i) => (
                      <li key={i} className="flex items-start">
                        <span className="w-1 h-1 rounded-full bg-accent mt-2 mr-2"></span>
                        <span>{output}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProvenanceThreadDiagram;