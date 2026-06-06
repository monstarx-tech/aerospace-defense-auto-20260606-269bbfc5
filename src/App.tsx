import React from 'react';
import HeroProvenanceLedger from './components/sections/hero-provenance-ledger';
import ProvenanceThreadDiagram from './components/sections/section-provenance-thread-diagram';
import DefenseReadinessGrid from './components/sections/section-defense-readiness-grid';
import LabSpecimenGallery from './components/sections/section-lab-specimen-gallery';
import AssurancePillarsBand from './components/sections/section-assurance-pillars-band';
import IntakeSchemaPanel from './components/sections/section-intake-schema-panel';
import LabCoordinatesFooter from './components/sections/section-lab-coordinates-footer';

function App() {
  return (
    <div className="min-h-screen">
      <HeroProvenanceLedger />
      <ProvenanceThreadDiagram />
      <DefenseReadinessGrid />
      <LabSpecimenGallery />
      <AssurancePillarsBand />
      <IntakeSchemaPanel />
      <LabCoordinatesFooter />
    </div>
  );
}

export default App;