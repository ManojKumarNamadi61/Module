type ArchitecturePlaceholderProps = {
  label?: string;
  number?: string;
  variant?: number;
  className?: string;
};

export function ArchitecturePlaceholder({
  label = 'Approved architectural photography pending',
  number,
  variant = 0,
  className = '',
}: ArchitecturePlaceholderProps) {
  const shift = variant % 3;
  return (
    <div className={`architecture-placeholder art-variant-${shift} ${className}`} role="img" aria-label={label}>
      <svg className="placeholder-elevation" viewBox="0 0 760 420" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <path d="M0 356H760M0 370H760M42 356V93L168 45L298 93V356M298 356V124L412 81L530 124V356M530 356V172L661 111L736 152V356" />
        <path d="M42 142H298M42 190H298M42 238H298M42 286H298M298 166H530M298 211H530M298 256H530M298 301H530M530 205H736M530 254H736M530 303H736" />
        <path d="M81 142V356M131 142V356M181 142V356M231 142V356M340 166V356M391 166V356M442 166V356M479 166V356M570 205V356M618 205V356M683 205V356" />
        <path d="M28 356V389M298 356V389M530 356V389M744 356V389M22 389H750M22 382H750M359 81V48M353 48H365" />
        <path d="M10 340H750M68 89L168 51L271 89M319 121L412 87L516 121M546 169L661 118L724 151" />
        <path d="M99 142V186M149 142V186M199 142V186M350 166V204M401 166V204M451 166V204M580 205V244M630 205V244M695 205V244" strokeDasharray="2 5" />
      </svg>
      <div className="placeholder-mark">
        {number && <span className="placeholder-number">{number}</span>}
        <span>{label}</span>
      </div>
      <span className="placeholder-axis" aria-hidden="true">ELEVATION / {String(variant + 1).padStart(2, '0')}</span>
    </div>
  );
}
