interface Icon3DProps {
  className?: string;
}

export function GreenWayLogo({ className = 'w-11 h-11' }: Icon3DProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <rect width="64" height="64" rx="18" fill="#0F503C" />
      <path
        d="M17 48L27.5 18.5C29.1 14 34.9 14 36.5 18.5L47 48"
        stroke="#B8E94A"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M32 27V33M32 39V45" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="32" cy="17" r="4" fill="#B8E94A" />
    </svg>
  );
}

export function LicensePen3D({ className = 'w-20 h-20' }: Icon3DProps) {
  return (
    <svg viewBox="0 0 88 88" className={className} fill="none">
      <defs>
        <linearGradient id="lic-card" x1="10" y1="20" x2="74" y2="68" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E6E7E2" />
        </linearGradient>
        <linearGradient id="lic-pen" x1="54" y1="14" x2="78" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1B6D53" />
          <stop offset="1" stopColor="#0F503C" />
        </linearGradient>
      </defs>
      <ellipse cx="44" cy="74" rx="30" ry="6" fill="#1A1918" fillOpacity="0.08" />
      <rect x="10" y="22" width="60" height="44" rx="11" fill="url(#lic-card)" stroke="#DCDAD4" strokeWidth="1.5" />
      <rect x="17" y="30" width="16" height="20" rx="5" fill="#D5ECE3" />
      <circle cx="25" cy="37" r="4" fill="#0F503C" />
      <path d="M19.5 47C20.5 43.8 29.5 43.8 30.5 47" stroke="#0F503C" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="38" y="32" width="24" height="4.5" rx="2.25" fill="#1A1918" fillOpacity="0.82" />
      <rect x="38" y="40" width="18" height="3.5" rx="1.75" fill="#9E9D9A" />
      <rect x="38" y="47" width="14" height="3.5" rx="1.75" fill="#B8E94A" />
      <g transform="rotate(24 68 38)">
        <rect x="63" y="14" width="10" height="38" rx="5" fill="url(#lic-pen)" />
        <path d="M63 48L68 58L73 48H63Z" fill="#F5B433" />
        <rect x="65" y="18" width="2.5" height="24" rx="1.2" fill="#FFFFFF" fillOpacity="0.28" />
      </g>
    </svg>
  );
}

export function BookStack3D({ className = 'w-16 h-16' }: Icon3DProps) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none">
      <ellipse cx="40" cy="68" rx="26" ry="5" fill="#1A1918" fillOpacity="0.08" />
      {/* Bottom teal book */}
      <rect x="14" y="46" width="52" height="16" rx="5" fill="#0F503C" />
      <rect x="18" y="50" width="44" height="8" rx="3" fill="#FFFFFF" fillOpacity="0.92" />
      {/* Middle warm book */}
      <rect x="18" y="30" width="46" height="15" rx="5" fill="#F5B433" />
      <rect x="22" y="34" width="38" height="7" rx="2.5" fill="#FFFDF7" />
      {/* Top acid/dark book */}
      <rect x="20" y="15" width="42" height="14" rx="5" fill="#1A1918" />
      <rect x="26" y="19" width="16" height="3" rx="1.5" fill="#B8E94A" />
    </svg>
  );
}

export function VideoClapper3D({ className = 'w-16 h-16' }: Icon3DProps) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none">
      <ellipse cx="40" cy="68" rx="25" ry="5" fill="#1A1918" fillOpacity="0.08" />
      <rect x="14" y="30" width="52" height="34" rx="10" fill="#1A1918" />
      <rect x="14" y="22" width="52" height="12" rx="4" transform="rotate(-8 14 22)" fill="#0F503C" />
      <path d="M24 21L30 31M38 19L44 29M52 17L58 27" stroke="#B8E94A" strokeWidth="4" strokeLinecap="round" />
      <circle cx="40" cy="48" r="10" fill="#FFFFFF" fillOpacity="0.14" />
      <path d="M37 43.5L46 48L37 52.5V43.5Z" fill="#B8E94A" />
    </svg>
  );
}

export function ExamMedal3D({ className = 'w-16 h-16' }: Icon3DProps) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none">
      <ellipse cx="40" cy="69" rx="24" ry="4.5" fill="#1A1918" fillOpacity="0.08" />
      <rect x="16" y="14" width="42" height="50" rx="9" fill="#FFFFFF" stroke="#E4E3DE" strokeWidth="1.5" />
      <rect x="23" y="24" width="22" height="4" rx="2" fill="#1A1918" fillOpacity="0.2" />
      <rect x="23" y="32" width="18" height="4" rx="2" fill="#1A1918" fillOpacity="0.14" />
      <rect x="23" y="40" width="14" height="4" rx="2" fill="#0F503C" fillOpacity="0.4" />
      <circle cx="54" cy="48" r="15" fill="#F5B433" stroke="#FFF8E5" strokeWidth="2.5" />
      <text x="54" y="52.5" textAnchor="middle" fill="#1A1918" fontSize="11" fontWeight="800">
        100
      </text>
    </svg>
  );
}

export function HighwayBridge3D({ className = 'w-16 h-16' }: Icon3DProps) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none">
      <ellipse cx="40" cy="66" rx="28" ry="5" fill="#1A1918" fillOpacity="0.07" />
      <path d="M12 52C24 22 56 22 68 52" stroke="#0F503C" strokeWidth="12" strokeLinecap="round" />
      <path d="M12 52C24 22 56 22 68 52" stroke="#2D7E62" strokeWidth="5" strokeLinecap="round" />
      <path d="M10 56H70" stroke="#1A1918" strokeWidth="7" strokeLinecap="round" />
      <path d="M22 56H30M36 56H44M50 56H58" stroke="#B8E94A" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function TrafficLight3D({ className = 'w-16 h-16' }: Icon3DProps) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none">
      <ellipse cx="40" cy="70" rx="18" ry="4" fill="#1A1918" fillOpacity="0.08" />
      <rect x="37" y="54" width="6" height="14" rx="3" fill="#9E9D9A" />
      <rect x="26" y="10" width="28" height="48" rx="12" fill="#1A1918" />
      <circle cx="40" cy="22" r="5.5" fill="#EF4444" />
      <circle cx="40" cy="34" r="5.5" fill="#F5B433" />
      <circle cx="40" cy="46" r="5.5" fill="#25C15A" />
      <circle cx="38.2" cy="20.2" r="1.6" fill="#FFFFFF" fillOpacity="0.55" />
      <circle cx="38.2" cy="32.2" r="1.6" fill="#FFFFFF" fillOpacity="0.55" />
      <circle cx="38.2" cy="44.2" r="1.6" fill="#FFFFFF" fillOpacity="0.55" />
    </svg>
  );
}

export function SteeringWheel3D({ className = 'w-16 h-16' }: Icon3DProps) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none">
      <ellipse cx="40" cy="69" rx="22" ry="4.5" fill="#1A1918" fillOpacity="0.08" />
      <circle cx="40" cy="40" r="24" stroke="#1A1918" strokeWidth="8.5" />
      <circle cx="40" cy="40" r="24" stroke="#3D3B38" strokeWidth="2" strokeDasharray="32 100" />
      <path d="M18 39H62M40 40V62" stroke="#1A1918" strokeWidth="6.5" strokeLinecap="round" />
      <circle cx="40" cy="40" r="9" fill="#0F503C" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="40" cy="40" r="3" fill="#B8E94A" />
    </svg>
  );
}

export function Crossroads3D({ className = 'w-16 h-16' }: Icon3DProps) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none">
      <rect x="12" y="12" width="56" height="56" rx="16" fill="#E9ECE8" />
      <path d="M40 12V68M12 40H68" stroke="#2D2C2A" strokeWidth="18" />
      <path d="M40 14V26M40 54V66M14 40H26M54 40H66" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 4" />
      <circle cx="40" cy="40" r="7" fill="#B8E94A" stroke="#0F503C" strokeWidth="3" />
    </svg>
  );
}

export function WardenEye3D({ className = 'w-16 h-16' }: Icon3DProps) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none">
      <ellipse cx="40" cy="67" rx="22" ry="4.5" fill="#1A1918" fillOpacity="0.08" />
      <rect x="16" y="16" width="48" height="44" rx="14" fill="#0F503C" />
      <path
        d="M22 38C26.5 29.5 33 26 40 26C47 26 53.5 29.5 58 38C53.5 46.5 47 50 40 50C33 50 26.5 46.5 22 38Z"
        fill="#FFFFFF"
      />
      <circle cx="40" cy="38" r="7.5" fill="#1A1918" />
      <circle cx="42.5" cy="35.5" r="2.5" fill="#B8E94A" />
    </svg>
  );
}

export function CheckMascot3D({
  passed = true,
  className = 'w-28 h-28',
}: Icon3DProps & { passed?: boolean }) {
  const badgeColor = passed ? '#0F503C' : '#F5B433';
  const accentColor = passed ? '#B8E94A' : '#1A1918';
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      <ellipse cx="60" cy="108" rx="30" ry="6" fill="#1A1918" fillOpacity="0.08" />
      {/* Little legs matching Behance Results mascot */}
      <path d="M49 82V101M71 82V101" stroke="#1A1918" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M44 102H51M69 102H76" stroke="#1A1918" strokeWidth="5.5" strokeLinecap="round" />
      {/* Sign body */}
      <rect x="26" y="18" width="68" height="68" rx="22" fill={badgeColor} />
      <rect x="31" y="23" width="58" height="58" rx="17" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="2" />
      {passed ? (
        <path
          d="M44 52L55 63L77 41"
          stroke={accentColor}
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M60 36V56M60 66V67"
          stroke={accentColor}
          strokeWidth="7.5"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export function TopicIllustration({
  kind,
  className = 'w-14 h-14',
}: {
  kind: 'traffic-light' | 'bridge' | 'wheel' | 'crossroads' | 'books' | 'warden';
  className?: string;
}) {
  switch (kind) {
    case 'traffic-light':
      return <TrafficLight3D className={className} />;
    case 'bridge':
      return <HighwayBridge3D className={className} />;
    case 'wheel':
      return <SteeringWheel3D className={className} />;
    case 'crossroads':
      return <Crossroads3D className={className} />;
    case 'books':
      return <BookStack3D className={className} />;
    case 'warden':
      return <WardenEye3D className={className} />;
  }
}
