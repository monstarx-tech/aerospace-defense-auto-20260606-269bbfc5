import React from 'react';
import { siteContent } from '../../lib/siteContent';

export const LabSpecimenGallery = () => {
  return (
    <section className="py-20 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-display font-medium mb-12 text-center">
        {siteContent.gallery?.title ?? ''}
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {(siteContent.gallery?.items ?? []).map((item, index) => (
          <div key={index} className="border border-hairline rounded-sm overflow-hidden">
            <div className="aspect-square bg-secondary relative">
              <img 
                src={item.imageUrl} 
                alt={item.component}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-bg bg-opacity-80 p-3">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-mono">{item.id}</span>
                  <span className="text-xs text-right">{item.component}</span>
                </div>
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm">{item.conclusion}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-12 text-center">
        <button className="px-6 py-3 border border-accent text-accent font-medium rounded-sm">
          {siteContent.gallery?.cta ?? ''}
        </button>
      </div>
    </section>
  );
};

export default LabSpecimenGallery;