import React from 'react';
import { siteContent } from '../../lib/siteContent';

export const IntakeSchemaPanel = () => {
  return (
    <section className="py-20 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-display font-medium mb-12 text-center">
        {siteContent.intake?.title ?? ''}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-xl font-display font-medium mb-6">Intake Schema</h3>
          <ul className="space-y-6">
            {(siteContent.intake?.fields ?? []).map((field, index) => (
              <li key={index}>
                <h4 className="text-lg font-medium mb-1">{field.name}</h4>
                <p className="text-sm opacity-80">{field.rationale}</p>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h3 className="text-xl font-display font-medium mb-6">Frequently Asked Questions</h3>
          <ul className="space-y-6">
            {(siteContent.intake?.faqs ?? []).map((faq, index) => (
              <li key={index}>
                <h4 className="text-lg font-medium mb-1">{faq.question}</h4>
                <p className="text-sm opacity-80">{faq.answer}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="mt-12 text-center">
        <button className="px-6 py-3 bg-accent text-bg font-medium rounded-sm">
          {siteContent.intake?.cta ?? ''}
        </button>
      </div>
    </section>
  );
};

export default IntakeSchemaPanel;