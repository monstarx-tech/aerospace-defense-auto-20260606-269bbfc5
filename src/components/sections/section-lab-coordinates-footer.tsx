import React from 'react';
import { siteContent } from '../../lib/siteContent';

export const LabCoordinatesFooter = () => {
  return (
    <footer className="py-12 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto border-t border-hairline">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-xl font-display font-medium mb-4">Lab Coordinates</h3>
          <p className="text-sm mb-2">{siteContent.footer?.labCoordinates?.location ?? ''}</p>
          <p className="text-sm opacity-80">{siteContent.footer?.labCoordinates?.timeZone ?? ''}</p>
          
          {/* Simple map placeholder */}
          <div className="mt-6 aspect-video bg-secondary rounded-sm flex items-center justify-center">
            <span className="text-sm">Dayton, Ohio Area</span>
          </div>
        </div>
        
        <div>
          <h3 className="text-xl font-display font-medium mb-4">Direct Channels</h3>
          <ul className="space-y-3">
            <li>
              <p className="text-sm">Email: {siteContent.footer?.directChannels?.email ?? ''}</p>
            </li>
            <li>
              <p className="text-sm">{siteContent.footer?.directChannels?.portal ?? ''}</p>
            </li>
            <li>
              <p className="text-sm">{siteContent.footer?.directChannels?.consults ?? ''}</p>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="mt-12 pt-6 border-t border-hairline text-center text-xs opacity-60">
        <p className="mb-2">{siteContent.footer?.legal?.exportControl ?? ''}</p>
        <p>{siteContent.footer?.legal?.disclaimer ?? ''}</p>
      </div>
    </footer>
  );
};

export default LabCoordinatesFooter;