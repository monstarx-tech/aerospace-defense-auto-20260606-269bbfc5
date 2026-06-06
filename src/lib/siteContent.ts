import { SiteContent } from './types';

export const siteContent: SiteContent = {
  brandName: 'Vector Provenance Lab',
  tagline: 'Certainty for Every Flight-Critical Bolt.',
  description: 'Vector Provenance Lab is a boutique aerospace verification studio that blends physical testing, digital twin simulation, and meticulous documentation to certify commercial aerospace components for defense-grade airworthiness and procurement readiness.',
  
  hero: {
    headline: 'Turn Commercial Hardware into Defense-Grade Evidence.',
    subheadline: 'Vector Provenance Lab combines digital twins, targeted testing, and disciplined documentation to prove that your drone, small-sat, or AAM components are ready for defense procurement scrutiny.',
    primaryCta: 'Request Readiness Review',
    secondaryCta: 'View Sample Report (Redacted)',
    standards: ['MIL-STD-810', 'DO-160', 'STANAG 4671', 'ITAR-aware processes'],
    responseTime: 'Typically 3-5 business days for initial assessment'
  },

  provenanceThread: {
    title: 'From Commercial Component to Defense-Ready Dossier',
    steps: [
      {
        name: 'Source & Spec Intake',
        description: 'BOM capture, material certs, and initial gap analysis',
        outputs: ['Component taxonomy', 'Standards matrix']
      },
      {
        name: 'Digital Twin & Simulation',
        description: 'FEA, thermal modeling, and shock/vibration simulation',
        outputs: ['Stress plots', 'Failure mode predictions']
      },
      {
        name: 'Physical Test & Correlation',
        description: 'Lab rig validation against digital twin predictions',
        outputs: ['Test reports', 'Correlation coefficients']
      },
      {
        name: 'Dossier & Audit Defense',
        description: 'Structured documentation package for procurement review',
        outputs: ['Redacted samples', 'Audit trail']
      }
    ]
  },

  capabilities: {
    title: 'Defense Readiness Capability Matrix',
    domains: [
      {
        name: 'Airframe & Structures',
        components: ['Composite arms', 'Load-bearing joints', 'Deployable mechanisms'],
        tests: ['Random vibration', 'Static load', 'Fatigue cycling'],
        outputs: ['Load cases', 'Margin reports']
      },
      {
        name: 'Avionics & Payload',
        components: ['Flight controllers', 'Power distribution', 'Sensor suites'],
        tests: ['EMI/EMC pre-scan', 'Thermal cycling', 'Signal integrity'],
        outputs: ['Shielding analysis', 'Conformance matrix']
      },
      {
        name: 'Ground & Support Systems',
        components: ['Launch rails', 'Ground stations', 'Test fixtures'],
        tests: ['Environmental exposure', 'Human factors', 'Interoperability'],
        outputs: ['Deployment procedures', 'Interface control']
      }
    ],
    standards: ['MIL-STD-810', 'DO-160', 'STANAG 4671', 'DEF STAN 00-970']
  },

  gallery: {
    title: 'Lab Specimens',
    items: [
      {
        id: 'VPL-032',
        component: 'Group 3 UAS wing spar',
        conclusion: 'Validated survival at 3x target load case',
        imageUrl: 'https://images.unsplash.com/photo-1581093196276-1a43d7358a1d?auto=format&w=1600'
      },
      {
        id: 'VPL-047',
        component: 'LEO small-sat reaction wheel',
        conclusion: 'Identified thermal hotspot at connector J3 under worst-case duty cycle',
        imageUrl: 'https://images.unsplash.com/photo-1581093196276-1a43d7358a1d?auto=format&w=1600'
      },
      {
        id: 'VPL-056',
        component: 'AAM battery enclosure',
        conclusion: 'Correlated digital twin to within 5% of physical vibration test results',
        imageUrl: 'https://images.unsplash.com/photo-1581093196276-1a43d7358a1d?auto=format&w=1600'
      },
      {
        id: 'VPL-061',
        component: 'Avionics backplane',
        conclusion: 'EMI shielding effectiveness exceeded MIL-STD-461 requirements',
        imageUrl: 'https://images.unsplash.com/photo-1581093196276-1a43d7358a1d?auto=format&w=1600'
      },
      {
        id: 'VPL-072',
        component: 'Deployable antenna array',
        conclusion: 'Zero stiction after 5000 deployment cycles in thermal vacuum',
        imageUrl: 'https://images.unsplash.com/photo-1581093196276-1a43d7358a1d?auto=format&w=1600'
      },
      {
        id: 'VPL-088',
        component: 'Composite fuel cell bracket',
        conclusion: 'Identified resonant frequency match with propulsion system',
        imageUrl: 'https://images.unsplash.com/photo-1581093196276-1a43d7358a1d?auto=format&w=1600'
      }
    ],
    cta: 'Request a Redacted Case Closest to Your Platform'
  },

  assurance: {
    title: 'Assurance Framework',
    pillars: [
      {
        name: 'Secure Handling',
        description: 'ITAR-aware processes, segregated data, NDAs as default'
      },
      {
        name: 'Independent Evidence',
        description: 'Third-party test correlation, raw data access'
      },
      {
        name: 'Dossier Discipline',
        description: 'Versioned reports, traceable sign-offs'
      }
    ],
    metadata: ['ISO 17025-aligned methods', 'Controlled lab environment', 'Dayton, Ohio facility']
  },

  intake: {
    title: 'Component Readiness Intake',
    fields: [
      {
        name: 'Platform Class',
        rationale: 'Aligns your components with defense program categories'
      },
      {
        name: 'Component Count',
        rationale: 'Helps scope the verification effort'
      },
      {
        name: 'Current Standards Targeted',
        rationale: 'Identifies gaps instead of starting from zero'
      },
      {
        name: 'Available CAD/Test Data',
        rationale: 'Reduces duplicate work'
      }
    ],
    faqs: [
      {
        question: 'When should we engage the lab?',
        answer: 'Ideally during design phase, but we can assess pre-delivery components too.'
      },
      {
        question: 'How is confidential data handled?',
        answer: 'All data is encrypted at rest and in transit, with strict access controls.'
      },
      {
        question: 'What does a readiness score include?',
        answer: 'Gap analysis against target standards, risk assessment, and documentation roadmap.'
      }
    ],
    cta: 'Start Component Readiness Intake'
  },

  footer: {
    labCoordinates: {
      location: 'Dayton, Ohio, USA',
      timeZone: 'Eastern Time (UTC-5)'
    },
    directChannels: {
      email: 'contact@vectorprovenance.com',
      portal: 'Secure Upload Portal',
      consults: 'Scheduled Engineering Consults'
    },
    legal: {
      exportControl: 'Export control awareness built into all engagements',
      disclaimer: 'Vector Provenance Lab does not provide legal advice on compliance.'
    }
  }
};

export default siteContent;