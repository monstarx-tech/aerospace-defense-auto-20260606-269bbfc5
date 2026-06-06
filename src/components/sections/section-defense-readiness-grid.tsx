import React from 'react';
import { siteContent } from '../../lib/siteContent';

export const DefenseReadinessGrid = () => {
  return (
    <section className="py-20 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-display font-medium mb-12 text-center">
        {siteContent.capabilities?.title ?? ''}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {(siteContent.capabilities?.domains ?? []).map((domain, index) => (
          <div key={index} className="border border-hairline rounded-sm p-6">
            <h3 className="text-xl font-display font-medium mb-4">{domain.name}</h3>
            
            <div className="mb-6">
              <h4 className="text-sm font-medium mb-2">Typical Components</h4>
              <ul className="text-xs space-y-1">
                {(domain.components ?? []).map((component, i) => (
                  <li key={i} className="flex items-start">
                    <span className="w-1 h-1 rounded-full bg-accent mt-2 mr-2"></span>
                    <span>{component}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="mb-6">
              <h4 className="text-sm font-medium mb-2">Primary Tests/Simulations</h4>
              <ul className="text-xs space-y-1">
                {(domain.tests ?? []).map((test, i) => (
                  <li key={i} className="flex items-start">
                    <span className="w-1 h-1 rounded-full bg-accent mt-2 mr-2"></span>
                    <span>{test}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-sm font-medium mb-2">Sample Outputs</h4>
              <ul className="text-xs space-y-1">
                {(domain.outputs ?? []).map((output, i) => (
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
      
      <div className="mt-12 pt-6 border-t border-hairline">
        <h4 className="text-sm font-medium mb-4 text-center">Standards Covered</h4>
        <div className="flex flex-wrap justify-center gap-2">
          {(siteContent.capabilities?.standards ?? []).map((standard, index) => (
            <span key={index} className="px-3 py-1 text-xs border border-hairline rounded-full">
              {standard}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DefenseReadinessGrid;