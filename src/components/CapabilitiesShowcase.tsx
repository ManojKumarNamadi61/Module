import { useState, type MouseEvent } from 'react';
import { ArrowIcon } from './Icons';
import { Reveal } from './Reveal';

export type CapabilityItem = {
  id:
    | 'architectural-design'
    | 'interior-architecture'
    | 'technical-engineering'
    | 'project-development'
    | 'visualization-3d'
    | 'documentation'
    | 'quantity-surveying';
  number: string;
  title: string;
  description: string;
  focus: string;
};

export const studioCapabilitiesList: CapabilityItem[] = [
  {
    id: 'architectural-design',
    number: '01',
    title: 'Architectural Design',
    description: 'Concept development, spatial planning and architectural design solutions.',
    focus: 'Form, Context & Spatial Order',
  },
  {
    id: 'interior-architecture',
    number: '02',
    title: 'Interior Architecture',
    description: 'Thoughtful interior environments with functional and spatial clarity.',
    focus: 'Light, Proportion & Materiality',
  },
  {
    id: 'technical-engineering',
    number: '03',
    title: 'Technical Engineering',
    description: 'Technical coordination and structural engineering integration.',
    focus: 'Structure, Systems & Precision',
  },
  {
    id: 'project-development',
    number: '04',
    title: 'Project Development',
    description: 'End-to-end project coordination across design stages and execution.',
    focus: 'Phasing, Alignment & Realization',
  },
  {
    id: 'visualization-3d',
    number: '05',
    title: '3D Visualization',
    description: 'Architectural visualization and spatial studies communicating form, light and materiality clearly.',
    focus: 'Volumetric Studies & Lighting',
  },
  {
    id: 'documentation',
    number: '06',
    title: 'Documentation',
    description: 'Detailed construction drawings, technical schedules and coordinated architectural documentation.',
    focus: 'Working Drawings & Schedules',
  },
  {
    id: 'quantity-surveying',
    number: '07',
    title: 'Quantity Surveying',
    description: 'Structured quantity estimation, specification alignment and disciplined cost-related support.',
    focus: 'Estimation, BOQ & Cost Discipline',
  },
];

function Capability3DIcon({ id }: { id: CapabilityItem['id'] }) {
  return (
    <svg
      key={id}
      viewBox="0 0 320 260"
      className="capability-3d-svg"
      role="img"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="isoTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5F3EE" />
          <stop offset="100%" stopColor="#D8D4CA" />
        </linearGradient>
        <linearGradient id="isoLeft" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#9E9A90" />
          <stop offset="100%" stopColor="#6D6A62" />
        </linearGradient>
        <linearGradient id="isoRight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4A4945" />
          <stop offset="100%" stopColor="#262624" />
        </linearGradient>
        <linearGradient id="isoDarkTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#42413E" />
          <stop offset="100%" stopColor="#2C2C2A" />
        </linearGradient>
        <linearGradient id="isoAccent" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F90100" />
          <stop offset="100%" stopColor="#B80201" />
        </linearGradient>
        <radialGradient id="isoShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle architectural isometric drafting grid */}
      <g stroke="rgba(255,255,255,0.06)" strokeWidth="1" fill="none">
        <path d="M40 160 L160 225 L280 160 L160 95 Z" />
        <path d="M70 144 L190 209 M100 128 L220 193 M130 111 L250 176" />
        <path d="M250 144 L130 209 M220 128 L100 193 M190 111 L70 176" />
      </g>

      {/* Soft ground shadow */}
      <ellipse cx="160" cy="202" rx="94" ry="26" fill="url(#isoShadow)" />

      {id === 'architectural-design' && (
        <g className="iso-model">
          {/* Stepped plinth */}
          <polygon points="160,152 246,198 160,242 74,198" fill="url(#isoDarkTop)" stroke="rgba(255,255,255,0.14)" strokeWidth="0.9" />
          <polygon points="74,198 160,242 160,250 74,206" fill="#2A2927" />
          <polygon points="246,198 160,242 160,250 246,206" fill="#181817" />

          {/* Lower courtyard volume */}
          <polygon points="160,122 224,156 160,190 96,156" fill="url(#isoTop)" />
          <polygon points="96,156 160,190 160,224 96,190" fill="url(#isoLeft)" />
          <polygon points="224,156 160,190 160,224 224,190" fill="url(#isoRight)" />

          {/* Recessed dark glass entry slot */}
          <polygon points="116,176 146,192 146,216 116,200" fill="#1A1A18" stroke="rgba(255,255,255,0.2)" strokeWidth="0.7" />
          <polygon points="178,190 210,173 210,197 178,214" fill="#151514" stroke="rgba(255,255,255,0.16)" strokeWidth="0.7" />

          {/* Cantilevered upper architectural pavilion */}
          <polygon points="148,54 242,104 176,140 82,90" fill="url(#isoTop)" stroke="rgba(255,255,255,0.45)" strokeWidth="0.9" />
          <polygon points="82,90 176,140 176,166 82,116" fill="url(#isoLeft)" />
          <polygon points="242,104 176,140 176,166 242,130" fill="url(#isoRight)" />

          {/* Architectural roof clerestory + red datum marker */}
          <polygon points="154,44 214,76 184,92 124,60" fill="#ECEAE3" />
          <polygon points="124,60 184,92 184,102 124,70" fill="#8A867C" />
          <polygon points="214,76 184,92 184,102 214,86" fill="#3B3A37" />
          <polygon points="176,136 188,130 188,136 176,142" fill="url(#isoAccent)" />
        </g>
      )}

      {id === 'interior-architecture' && (
        <g className="iso-model">
          {/* Cutaway room floor slab */}
          <polygon points="160,136 242,180 160,224 78,180" fill="url(#isoTop)" />
          <polygon points="78,180 160,224 160,234 78,190" fill="url(#isoLeft)" />
          <polygon points="242,180 160,224 160,234 242,190" fill="url(#isoRight)" />

          {/* Back left & right cutaway walls */}
          <polygon points="78,94 160,50 160,136 78,180" fill="url(#isoLeft)" stroke="rgba(255,255,255,0.18)" strokeWidth="0.8" />
          <polygon points="160,50 242,94 242,180 160,136" fill="url(#isoRight)" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />

          {/* Daylight aperture cut into back-right wall */}
          <polygon points="176,78 214,98 214,142 176,122" fill="#E8E4DA" opacity="0.88" />
          {/* Soft floor light projection */}
          <polygon points="176,145 214,165 170,188 132,168" fill="#FFFFFF" opacity="0.22" />

          {/* Interior architectural colonnade & sculptural island */}
          <polygon points="118,128 132,120 132,172 118,180" fill="#DEDAD0" />
          <polygon points="132,120 140,124 140,176 132,172" fill="#5A5853" />

          {/* Low lounge plinth */}
          <polygon points="154,164 196,186 168,201 126,179" fill="#32312E" stroke="rgba(255,255,255,0.22)" strokeWidth="0.8" />
          <polygon points="126,179 168,201 168,211 126,189" fill="#5A5852" />
          <polygon points="196,186 168,201 168,211 196,196" fill="#20201E" />

          {/* Floating coffered ceiling plane */}
          <polygon points="160,36 242,80 160,124 78,80" fill="url(#isoTop)" opacity="0.92" stroke="rgba(255,255,255,0.45)" strokeWidth="0.9" />
          <polygon points="160,52 214,80 160,108 106,80" fill="none" stroke="rgba(23,23,23,0.28)" strokeWidth="1" />
          <circle cx="160" cy="80" r="4" fill="url(#isoAccent)" />
        </g>
      )}

      {id === 'technical-engineering' && (
        <g className="iso-model">
          {/* Base foundation slab */}
          <polygon points="160,150 236,191 160,232 84,191" fill="url(#isoDarkTop)" stroke="rgba(255,255,255,0.16)" strokeWidth="0.9" />

          {/* 3D Structural Space Frame Columns */}
          <g stroke="#CFCBC0" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
            {/* Vertical columns */}
            <line x1="98" y1="184" x2="98" y2="86" />
            <line x1="160" y1="217" x2="160" y2="119" />
            <line x1="222" y1="184" x2="222" y2="86" />
            <line x1="160" y1="150" x2="160" y2="52" stroke="rgba(255,255,255,0.4)" />

            {/* Mid structural floor ring */}
            <polygon points="160,102 222,135 160,168 98,135" stroke="#ABA69B" strokeWidth="1.8" />
            {/* Top structural roof ring */}
            <polygon points="160,52 222,86 160,119 98,86" stroke="#F4F2EC" strokeWidth="2.4" />

            {/* Diagonal structural truss bracing */}
            <line x1="98" y1="135" x2="160" y2="119" stroke="rgba(245,243,238,0.65)" strokeWidth="1.4" />
            <line x1="160" y1="168" x2="222" y2="86" stroke="rgba(245,243,238,0.65)" strokeWidth="1.4" />
            <line x1="98" y1="184" x2="160" y2="168" stroke="rgba(245,243,238,0.45)" strokeWidth="1.2" />
            <line x1="160" y1="217" x2="222" y2="135" stroke="rgba(245,243,238,0.45)" strokeWidth="1.2" />
          </g>

          {/* Central solid core shaft */}
          <polygon points="160,82 184,95 160,108 136,95" fill="url(#isoTop)" />
          <polygon points="136,95 160,108 160,192 136,179" fill="url(#isoLeft)" />
          <polygon points="184,95 160,108 160,192 184,179" fill="url(#isoRight)" />

          {/* Structural joint nodes */}
          <circle cx="160" cy="52" r="4" fill="#F5F3EE" />
          <circle cx="98" cy="86" r="3.5" fill="#F5F3EE" />
          <circle cx="222" cy="86" r="3.5" fill="#F5F3EE" />
          <circle cx="160" cy="119" r="5" fill="url(#isoAccent)" />
        </g>
      )}

      {id === 'project-development' && (
        <g className="iso-model">
          {/* Site masterplan datum */}
          <polygon points="160,148 250,196 160,244 70,196" fill="url(#isoDarkTop)" stroke="rgba(255,255,255,0.16)" strokeWidth="0.9" />

          {/* Phase 1 rear block */}
          <polygon points="160,64 202,86 160,108 118,86" fill="url(#isoTop)" />
          <polygon points="118,86 160,108 160,174 118,152" fill="url(#isoLeft)" />
          <polygon points="202,86 160,108 160,174 202,152" fill="url(#isoRight)" />

          {/* Phase 2 left stepped wing */}
          <polygon points="114,116 154,137 114,158 74,137" fill="url(#isoTop)" />
          <polygon points="74,137 114,158 114,196 74,175" fill="url(#isoLeft)" />
          <polygon points="154,137 114,158 114,196 154,175" fill="url(#isoRight)" />

          {/* Phase 3 right mid-rise block */}
          <polygon points="206,102 244,122 206,142 168,122" fill="url(#isoTop)" />
          <polygon points="168,122 206,142 206,194 168,174" fill="url(#isoLeft)" />
          <polygon points="244,122 206,142 206,194 244,174" fill="url(#isoRight)" />

          {/* Phase 4 foreground connecting bridge */}
          <polygon points="160,152 198,172 160,192 122,172" fill="#ECEAE3" />
          <polygon points="122,172 160,192 160,214 122,194" fill="#8C887E" />
          <polygon points="198,172 160,192 160,214 198,194" fill="#363532" />

          {/* Masterplan axis line + red milestone anchor */}
          <path d="M160 44 L160 64" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" strokeDasharray="3 3" />
          <polygon points="160,38 167,44 160,50 153,44" fill="url(#isoAccent)" />
        </g>
      )}

      {id === 'visualization-3d' && (
        <g className="iso-model">
          {/* Outer wireframe volumetric cube */}
          <g stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" strokeDasharray="4 4" fill="none">
            <polygon points="160,46 244,91 160,136 76,91" />
            <polyline points="76,91 76,181 160,226 244,181 244,91" />
            <line x1="160" y1="136" x2="160" y2="226" />
          </g>

          {/* Solid rendered inner sculptural prism */}
          <polygon points="160,72 218,103 160,134 102,103" fill="url(#isoTop)" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
          <polygon points="102,103 160,134 160,198 102,167" fill="url(#isoLeft)" />
          <polygon points="218,103 160,134 160,198 218,167" fill="url(#isoRight)" />

          {/* Specular light slice across facet */}
          <polygon points="160,72 190,88 160,134 130,118" fill="#FFFFFF" opacity="0.24" />
          <polygon points="160,134 218,103 190,182 160,198" fill="#FFFFFF" opacity="0.08" />

          {/* Perspective sightlines & focal vertex */}
          <g stroke="rgba(255,255,255,0.5)" strokeWidth="1">
            <line x1="56" y1="136" x2="102" y2="103" />
            <line x1="56" y1="136" x2="102" y2="167" />
          </g>
          <circle cx="56" cy="136" r="4.5" fill="url(#isoAccent)" />
          <circle cx="160" cy="134" r="3" fill="#FFFFFF" />
        </g>
      )}

      {id === 'documentation' && (
        <g className="iso-model">
          {/* Bottom blueprint sheet */}
          <polygon points="160,146 246,192 160,238 74,192" fill="#2A2927" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          {/* Middle technical drawing sheet */}
          <polygon points="160,110 246,156 160,202 74,156" fill="#474642" stroke="rgba(255,255,255,0.34)" strokeWidth="1" />
          {/* Top illuminated architectural elevation sheet */}
          <polygon points="160,64 246,110 160,156 74,110" fill="url(#isoTop)" stroke="#FFFFFF" strokeWidth="1" />

          {/* Technical floorplan markings on top sheet */}
          <g stroke="#242321" strokeWidth="1.2" fill="none" opacity="0.72">
            <polygon points="160,80 214,109 160,138 106,109" />
            <line x1="133" y1="95" x2="187" y2="124" />
            <line x1="187" y1="95" x2="133" y2="124" />
            <polygon points="160,96 180,107 160,118 140,107" strokeWidth="1.5" />
          </g>

          {/* Title block stamp in red */}
          <polygon points="160,136 176,127 184,132 168,141" fill="url(#isoAccent)" />

          {/* Alignment registration guides connecting layers */}
          <g stroke="rgba(255,255,255,0.35)" strokeWidth="1" strokeDasharray="2 3">
            <line x1="160" y1="156" x2="160" y2="238" />
            <line x1="74" y1="110" x2="74" y2="192" />
            <line x1="246" y1="110" x2="246" y2="192" />
          </g>
        </g>
      )}

      {id === 'quantity-surveying' && (
        <g className="iso-model">
          {/* Calibrated base platform */}
          <polygon points="160,150 244,195 160,240 76,195" fill="url(#isoDarkTop)" stroke="rgba(255,255,255,0.16)" strokeWidth="0.9" />

          {/* Column 1 — shortest modular prism */}
          <polygon points="116,138 146,154 116,170 86,154" fill="url(#isoTop)" />
          <polygon points="86,154 116,170 116,204 86,188" fill="url(#isoLeft)" />
          <polygon points="146,154 116,170 116,204 146,188" fill="url(#isoRight)" />

          {/* Column 2 — mid modular prism */}
          <polygon points="160,100 190,116 160,132 130,116" fill="url(#isoTop)" />
          <polygon points="130,116 160,132 160,218 130,202" fill="url(#isoLeft)" />
          <polygon points="190,116 160,132 160,218 190,202" fill="url(#isoRight)" />

          {/* Column 3 — tallest calibrated prism */}
          <polygon points="204,64 234,80 204,96 174,80" fill="url(#isoTop)" />
          <polygon points="174,80 204,96 204,192 174,176" fill="url(#isoLeft)" />
          <polygon points="234,80 204,96 204,192 234,176" fill="url(#isoRight)" />

          {/* Precision measurement unit divisions */}
          <g stroke="rgba(255,255,255,0.28)" strokeWidth="1">
            <line x1="174" y1="112" x2="204" y2="128" />
            <line x1="174" y1="144" x2="204" y2="160" />
            <line x1="130" y1="148" x2="160" y2="164" />
            <line x1="130" y1="178" x2="160" y2="194" />
          </g>

          {/* Red calibrated cap marker */}
          <polygon points="204,54 218,61 204,69 190,61" fill="url(#isoAccent)" />
        </g>
      )}
    </svg>
  );
}

type CapabilitiesShowcaseProps = {
  id?: string;
  eyebrow?: string;
  headingTop?: string;
  headingBottom?: string;
};

export function CapabilitiesShowcase({
  id,
  eyebrow = 'Capabilities',
  headingTop = 'What We Design.',
  headingBottom = 'How We Design It.',
}: CapabilitiesShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const activeItem = studioCapabilitiesList[activeIndex];

  const handleStageMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 10, y: nx * 12 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section id={id} className="editorial-dark-disciplines" aria-label={eyebrow}>
      <div className="page-gutter">
        <Reveal className="editorial-dark-head">
          <span className="section-label section-label-light">{eyebrow}</span>
          <h2>
            {headingTop}
            <br />
            {headingBottom}
          </h2>
        </Reveal>

        <div className="capabilities-interactive-grid">
          {/* LEFT — CLEAN CAPABILITIES LIST (NO INLINE IMAGES) */}
          <div className="capabilities-interactive-list" role="tablist" aria-label="Studio capabilities">
            {studioCapabilitiesList.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="capability-3d-stage"
                  className={`capability-list-row${isActive ? ' is-active' : ''}`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className="capability-row-num">{item.number}</span>
                  <span className="capability-row-body">
                    <span className="capability-row-title">{item.title}</span>
                    <span className="capability-row-desc">{item.description}</span>
                  </span>
                  <span className="capability-row-arrow" aria-hidden="true">
                    <ArrowIcon size={16} />
                  </span>
                </button>
              );
            })}
          </div>

          {/* RIGHT — INTERACTIVE 3D ARCHITECTURAL ICON STAGE */}
          <div
            id="capability-3d-stage"
            role="tabpanel"
            aria-live="polite"
            className="capabilities-3d-stage"
            onMouseMove={handleStageMove}
            onMouseLeave={resetTilt}
          >
            <div className="capabilities-3d-stage-head">
              <span className="capabilities-3d-counter">
                {activeItem.number} / 0{studioCapabilitiesList.length}
              </span>
              <span className="capabilities-3d-focus">{activeItem.focus}</span>
            </div>

            <div
              className="capabilities-3d-viewport"
              style={{
                transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
            >
              <Capability3DIcon id={activeItem.id} />
            </div>

            <div className="capabilities-3d-caption">
              <h3>{activeItem.title}</h3>
              <p>{activeItem.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
