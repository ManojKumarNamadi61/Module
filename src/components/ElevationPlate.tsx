import type { ElevationArchetype } from '../data/projects';

type ElevationPlateProps = {
  archetype: ElevationArchetype;
  plateCode?: string;
  studyLabel?: string;
  tone?: 'light' | 'dark';
  className?: string;
};

function renderDrawing(archetype: ElevationArchetype) {
  switch (archetype) {
    case 'arch-gate':
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="square">
          <line x1="36" y1="292" x2="564" y2="292" strokeWidth="1.2" />
          <rect x="86" y="138" width="94" height="154" strokeWidth="1.1" />
          <rect x="420" y="138" width="94" height="154" strokeWidth="1.1" />
          <rect x="180" y="96" width="240" height="36" strokeWidth="1.2" />
          <rect x="210" y="54" width="180" height="42" strokeWidth="1" />
          <path d="M238 292V186c0-34 28-62 62-62s62 28 62 62v106" strokeWidth="1.2" />
          <path d="M112 292V194h42v98M446 292V194h42v98" strokeWidth="0.9" />
          <line x1="180" y1="132" x2="420" y2="132" strokeWidth="0.8" strokeDasharray="4 4" />
        </g>
      );
    case 'gaushala':
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="square">
          <line x1="36" y1="290" x2="564" y2="290" strokeWidth="1.2" />
          <polygon points="74,162 300,82 526,162" strokeWidth="1.15" />
          <polygon points="154,134 300,66 446,134" strokeWidth="0.95" />
          <line x1="94" y1="162" x2="94" y2="290" strokeWidth="1.1" />
          <line x1="176" y1="162" x2="176" y2="290" strokeWidth="1" />
          <line x1="258" y1="162" x2="258" y2="290" strokeWidth="1" />
          <line x1="342" y1="162" x2="342" y2="290" strokeWidth="1" />
          <line x1="424" y1="162" x2="424" y2="290" strokeWidth="1" />
          <line x1="506" y1="162" x2="506" y2="290" strokeWidth="1.1" />
          <rect x="176" y="218" width="248" height="72" strokeWidth="0.9" strokeDasharray="3 4" />
        </g>
      );
    case 'isro':
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="square">
          <line x1="36" y1="292" x2="564" y2="292" strokeWidth="1.2" />
          <rect x="76" y="102" width="448" height="190" strokeWidth="1.15" />
          <rect x="128" y="64" width="224" height="38" strokeWidth="1" />
          <line x1="76" y1="166" x2="524" y2="166" strokeWidth="0.9" />
          <line x1="76" y1="228" x2="524" y2="228" strokeWidth="0.9" />
          <line x1="152" y1="102" x2="152" y2="292" strokeWidth="0.85" />
          <line x1="228" y1="102" x2="228" y2="292" strokeWidth="0.85" />
          <line x1="304" y1="102" x2="304" y2="292" strokeWidth="0.85" />
          <line x1="380" y1="102" x2="380" y2="292" strokeWidth="0.85" />
          <line x1="456" y1="102" x2="456" y2="292" strokeWidth="0.85" />
          <rect x="380" y="166" width="76" height="126" strokeWidth="1.1" />
        </g>
      );
    case 'yadadri':
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="square">
          <line x1="36" y1="296" x2="564" y2="296" strokeWidth="1.2" />
          <rect x="64" y="264" width="472" height="32" strokeWidth="1.1" />
          <rect x="98" y="176" width="404" height="88" strokeWidth="1.1" />
          <polygon points="148,176 172,76 236,76 260,176" strokeWidth="1.15" />
          <line x1="156" y1="146" x2="252" y2="146" strokeWidth="0.85" />
          <line x1="162" y1="116" x2="246" y2="116" strokeWidth="0.85" />
          <polygon points="338,176 356,112 414,112 432,176" strokeWidth="1" />
          <line x1="138" y1="196" x2="138" y2="264" strokeWidth="0.85" />
          <line x1="278" y1="196" x2="278" y2="264" strokeWidth="0.85" />
          <line x1="318" y1="196" x2="318" y2="264" strokeWidth="0.85" />
          <line x1="462" y1="196" x2="462" y2="264" strokeWidth="0.85" />
        </g>
      );
    case 'srihari':
    case 'bheemavaram':
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="square">
          <line x1="36" y1="292" x2="564" y2="292" strokeWidth="1.2" />
          <rect x="74" y="114" width="452" height="30" strokeWidth="1.2" />
          <rect x="134" y="144" width="322" height="122" strokeWidth="1" />
          <rect x="116" y="266" width="368" height="26" strokeWidth="1.1" />
          <line x1="210" y1="144" x2="210" y2="266" strokeWidth="0.85" />
          <line x1="296" y1="144" x2="296" y2="266" strokeWidth="0.85" />
          <line x1="382" y1="144" x2="382" y2="266" strokeWidth="0.85" />
          <line x1="36" y1="306" x2="564" y2="306" strokeWidth="0.7" strokeDasharray="5 5" />
        </g>
      );
    case 'mgu':
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="square">
          <line x1="36" y1="292" x2="564" y2="292" strokeWidth="1.2" />
          <rect x="78" y="88" width="444" height="204" strokeWidth="1.15" />
          <line x1="78" y1="142" x2="522" y2="142" strokeWidth="1" />
          <line x1="78" y1="214" x2="522" y2="214" strokeWidth="1" />
          {Array.from({ length: 11 }).map((_, idx) => {
            const x = 108 + idx * 38;
            return <line key={x} x1={x} y1="88" x2={x} y2="292" strokeWidth="0.85" />;
          })}
        </g>
      );
    case 'stadium':
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="square">
          <line x1="36" y1="292" x2="564" y2="292" strokeWidth="1.2" />
          <path d="M58 148Q300 72 542 148" strokeWidth="1.25" />
          <path d="M84 166Q300 98 516 166" strokeWidth="0.95" />
          <rect x="96" y="166" width="408" height="126" strokeWidth="1.1" />
          <line x1="96" y1="234" x2="504" y2="234" strokeWidth="0.9" />
          <line x1="176" y1="166" x2="176" y2="292" strokeWidth="0.85" />
          <line x1="424" y1="166" x2="424" y2="292" strokeWidth="0.85" />
        </g>
      );
    default:
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="square">
          <line x1="36" y1="292" x2="564" y2="292" strokeWidth="1.2" />
          <rect x="92" y="138" width="416" height="154" strokeWidth="1.1" />
          <polygon points="74,138 300,82 526,138" strokeWidth="1.15" />
          <line x1="210" y1="138" x2="210" y2="292" strokeWidth="0.9" />
          <line x1="390" y1="138" x2="390" y2="292" strokeWidth="0.9" />
          <rect x="242" y="182" width="116" height="110" strokeWidth="0.95" />
        </g>
      );
  }
}

export function ElevationPlate({
  archetype,
  plateCode,
  studyLabel,
  tone = 'light',
  className = '',
}: ElevationPlateProps) {
  return (
    <div
      className={`elevation-plate elevation-plate-${tone} ${className}`.trim()}
      role="img"
      aria-label={studyLabel ? `${studyLabel} architectural drawing` : 'Architectural elevation drawing'}
    >
      <svg className="elevation-svg" viewBox="0 0 600 360" aria-hidden="true">
        <line x1="24" y1="42" x2="576" y2="42" stroke="currentColor" strokeWidth="0.45" opacity="0.35" />
        <line x1="24" y1="318" x2="576" y2="318" stroke="currentColor" strokeWidth="0.45" opacity="0.35" />
        <line x1="300" y1="24" x2="300" y2="336" stroke="currentColor" strokeWidth="0.45" strokeDasharray="3 5" opacity="0.3" />
        {renderDrawing(archetype)}
      </svg>
      {(plateCode || studyLabel) && (
        <div className="elevation-plate-meta">
          {plateCode && <span className="elevation-plate-code">{plateCode}</span>}
          {studyLabel && <span className="elevation-plate-label">{studyLabel}</span>}
        </div>
      )}
    </div>
  );
}
