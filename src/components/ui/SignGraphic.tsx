import type { CountryConfig, ScenarioVisualId, SignVisualId } from '../../types/app';

export function SignGraphic({
  signId,
  standard,
  speedUnit = 'mph',
  drivingSide = 'left',
  className = 'w-20 h-20',
}: {
  signId: SignVisualId;
  standard: 'vienna' | 'mutcd';
  speedUnit?: 'mph' | 'km/h';
  drivingSide?: 'left' | 'right';
  className?: string;
}) {
  const isMutcd = standard === 'mutcd';
  const speedText = speedUnit === 'mph' ? '30' : '50';

  switch (signId) {
    // ===========================
    // PRIORITY & REGULATORY TOP-LEVEL CASES
    // ===========================
    case 'stop':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <polygon
            points="25,6 55,6 74,25 74,55 55,74 25,74 6,55 6,25"
            fill="#DC2626"
            stroke="#FFFFFF"
            strokeWidth="3"
          />
          <text x="40" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="800">
            STOP
          </text>
        </svg>
      );

    case 'give-way':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <polygon points="8,14 72,14 40,70" fill="#FFFFFF" stroke="#DC2626" strokeWidth="7" strokeLinejoin="round" />
          {isMutcd && (
            <text x="40" y="34" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="800">
              YIELD
            </text>
          )}
        </svg>
      );

    case 'priority-road':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <polygon points="40,6 74,40 40,74 6,40" fill="#FFFFFF" stroke="#1A1918" strokeWidth="2.5" />
          <polygon points="40,17 63,40 40,63 17,40" fill="#F5B433" stroke="#1A1918" strokeWidth="1.5" />
        </svg>
      );

    case 'end-priority-road':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <polygon points="40,6 74,40 40,74 6,40" fill="#FFFFFF" stroke="#1A1918" strokeWidth="2.5" />
          <polygon points="40,17 63,40 40,63 17,40" fill="#F5B433" stroke="#1A1918" strokeWidth="1.5" />
          <line x1="20" y1="60" x2="60" y2="20" stroke="#1A1918" strokeWidth="5.5" />
          <line x1="26" y1="64" x2="64" y2="26" stroke="#1A1918" strokeWidth="2.5" />
        </svg>
      );

    case 'priority-oncoming':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#FFFFFF" stroke="#DC2626" strokeWidth="7" />
          {/* Downward red arrow (you yield) */}
          <path d="M30 24V54M30 54L24 47M30 54L36 47" stroke="#DC2626" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Upward black arrow (oncoming priority) */}
          <path d="M50 56V26M50 26L44 33M50 26L56 33" stroke="#1A1918" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'speed-limit':
      if (isMutcd) {
        return (
          <svg viewBox="0 0 80 80" className={className}>
            <rect x="15" y="6" width="50" height="68" rx="6" fill="#FFFFFF" stroke="#1A1918" strokeWidth="3" />
            <text x="40" y="21" textAnchor="middle" fill="#1A1918" fontSize="8" fontWeight="800">
              SPEED
            </text>
            <text x="40" y="30" textAnchor="middle" fill="#1A1918" fontSize="8" fontWeight="800">
              LIMIT
            </text>
            <text x="40" y="59" textAnchor="middle" fill="#1A1918" fontSize="26" fontWeight="800">
              {speedText}
            </text>
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#FFFFFF" stroke="#DC2626" strokeWidth="7.5" />
          <text x="40" y="48" textAnchor="middle" fill="#1A1918" fontSize="25" fontWeight="800">
            {speedText}
          </text>
        </svg>
      );

    case 'end-speed-limit':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#FFFFFF" stroke="#6E6D6B" strokeWidth="5" />
          <text x="40" y="48" textAnchor="middle" fill="#9E9D9A" fontSize="23" fontWeight="800">
            {speedText}
          </text>
          <line x1="18" y1="62" x2="62" y2="18" stroke="#1A1918" strokeWidth="5.5" strokeLinecap="round" />
        </svg>
      );

    case 'no-entry':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="34" fill="#DC2626" />
          <rect x="17" y="34" width="46" height="12" rx="2" fill="#FFFFFF" />
        </svg>
      );

    case 'no-overtaking':
      if (isMutcd) {
        return (
          <svg viewBox="0 0 80 80" className={className}>
            <rect x="13" y="8" width="54" height="64" rx="6" fill="#FFFFFF" stroke="#1A1918" strokeWidth="3" />
            <text x="40" y="26" textAnchor="middle" fill="#1A1918" fontSize="9.5" fontWeight="800">
              DO NOT
            </text>
            <text x="40" y="40" textAnchor="middle" fill="#1A1918" fontSize="11" fontWeight="800">
              PASS
            </text>
            <line x1="22" y1="52" x2="58" y2="52" stroke="#DC2626" strokeWidth="4" />
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#FFFFFF" stroke="#DC2626" strokeWidth="7" />
          <rect x="21" y="34" width="15" height="16" rx="3" fill="#DC2626" />
          <rect x="44" y="34" width="15" height="16" rx="3" fill="#1A1918" />
        </svg>
      );

    case 'end-no-overtaking':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#FFFFFF" stroke="#6E6D6B" strokeWidth="5" />
          <rect x="22" y="35" width="14" height="14" rx="3" fill="#9E9D9A" />
          <rect x="44" y="35" width="14" height="14" rx="3" fill="#9E9D9A" />
          <line x1="18" y1="62" x2="62" y2="18" stroke="#1A1918" strokeWidth="5.5" strokeLinecap="round" />
        </svg>
      );

    case 'no-left-turn':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#FFFFFF" stroke="#DC2626" strokeWidth="7" />
          <path d="M46 54V36C46 31 42 29 36 29H26M26 29L33 23M26 29L33 35" fill="none" stroke="#1A1918" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="18" y1="62" x2="62" y2="18" stroke="#DC2626" strokeWidth="5.5" strokeLinecap="round" />
        </svg>
      );

    case 'no-right-turn':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#FFFFFF" stroke="#DC2626" strokeWidth="7" />
          <path d="M34 54V36C34 31 38 29 44 29H54M54 29L47 23M54 29L47 35" fill="none" stroke="#1A1918" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="18" y1="18" x2="62" y2="62" stroke="#DC2626" strokeWidth="5.5" strokeLinecap="round" />
        </svg>
      );

    case 'no-u-turn':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#FFFFFF" stroke="#DC2626" strokeWidth="7" />
          <path d="M49 52V35C49 27 44 24 40 24C36 24 31 27 31 35V49M31 49L25 42M31 49L37 42" fill="none" stroke="#1A1918" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="18" y1="62" x2="62" y2="18" stroke="#DC2626" strokeWidth="5.5" strokeLinecap="round" />
        </svg>
      );

    case 'no-motor-vehicles':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#FFFFFF" stroke="#DC2626" strokeWidth="7" />
          <rect x="24" y="25" width="32" height="12" rx="4" fill="#1A1918" />
          <circle cx="30" cy="39" r="3.5" fill="#1A1918" />
          <circle cx="50" cy="39" r="3.5" fill="#1A1918" />
          <circle cx="33" cy="54" r="4.5" fill="none" stroke="#1A1918" strokeWidth="2.5" />
          <circle cx="49" cy="54" r="4.5" fill="none" stroke="#1A1918" strokeWidth="2.5" />
          <line x1="33" y1="54" x2="46" y2="47" stroke="#1A1918" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'no-heavy-trucks':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#FFFFFF" stroke="#DC2626" strokeWidth="7" />
          <rect x="21" y="30" width="24" height="16" rx="2" fill="#1A1918" />
          <path d="M46 35H55L58 41V46H46V35Z" fill="#1A1918" />
          <circle cx="28" cy="49" r="3.5" fill="#1A1918" />
          <circle cx="52" cy="49" r="3.5" fill="#1A1918" />
        </svg>
      );

    case 'no-cyclists':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#FFFFFF" stroke="#DC2626" strokeWidth="7" />
          <g stroke="#1A1918" strokeWidth="2.8" fill="none">
            <circle cx="29" cy="46" r="6" />
            <circle cx="51" cy="46" r="6" />
            <path d="M29 46L38 35H47L51 46M38 35L41 46" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case 'no-pedestrians':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#FFFFFF" stroke="#DC2626" strokeWidth="7" />
          <circle cx="40" cy="25" r="4" fill="#1A1918" />
          <path d="M40 30L35 43L31 56M40 30L46 42L50 56M33 36L47 36" stroke="#1A1918" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="18" y1="18" x2="62" y2="62" stroke="#DC2626" strokeWidth="5.5" strokeLinecap="round" />
        </svg>
      );

    case 'no-honking':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#FFFFFF" stroke="#DC2626" strokeWidth="7" />
          <path d="M26 42H36L49 32V52L36 42H26Z" fill="#1A1918" />
          <circle cx="24" cy="42" r="4" fill="#1A1918" />
          <line x1="18" y1="62" x2="62" y2="18" stroke="#DC2626" strokeWidth="5.5" strokeLinecap="round" />
        </svg>
      );

    case 'no-stopping':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#1D4ED8" stroke="#DC2626" strokeWidth="7.5" />
          <line x1="18" y1="18" x2="62" y2="62" stroke="#DC2626" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="62" y1="18" x2="18" y2="62" stroke="#DC2626" strokeWidth="6.5" strokeLinecap="round" />
        </svg>
      );

    case 'no-parking':
      if (isMutcd) {
        return (
          <svg viewBox="0 0 80 80" className={className}>
            <rect x="14" y="8" width="52" height="64" rx="6" fill="#FFFFFF" stroke="#1A1918" strokeWidth="3" />
            <text x="40" y="49" textAnchor="middle" fill="#1A1918" fontSize="30" fontWeight="800">
              P
            </text>
            <circle cx="40" cy="40" r="21" fill="none" stroke="#DC2626" strokeWidth="5" />
            <line x1="25" y1="25" x2="55" y2="55" stroke="#DC2626" strokeWidth="5" />
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#1D4ED8" stroke="#DC2626" strokeWidth="7.5" />
          <line x1="18" y1="18" x2="62" y2="62" stroke="#DC2626" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );

    case 'weight-limit':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#FFFFFF" stroke="#DC2626" strokeWidth="7.5" />
          <text x="40" y="47" textAnchor="middle" fill="#1A1918" fontSize="19" fontWeight="800">
            5.5t
          </text>
        </svg>
      );

    case 'height-limit':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#FFFFFF" stroke="#DC2626" strokeWidth="7.5" />
          <polygon points="34,12 46,12 40,21" fill="#1A1918" />
          <polygon points="34,68 46,68 40,59" fill="#1A1918" />
          <text x="40" y="46" textAnchor="middle" fill="#1A1918" fontSize="16" fontWeight="800">
            3.8m
          </text>
        </svg>
      );

    case 'width-limit':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#FFFFFF" stroke="#DC2626" strokeWidth="7.5" />
          <polygon points="11,34 11,46 20,40" fill="#1A1918" />
          <polygon points="69,34 69,46 60,40" fill="#1A1918" />
          <text x="40" y="46" textAnchor="middle" fill="#1A1918" fontSize="15" fontWeight="800">
            2.1m
          </text>
        </svg>
      );

    case 'keep-left-right':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="34" fill="#1D4ED8" />
          <path
            d={drivingSide === 'left' ? 'M50 24L29 49M29 49V35M29 49H43' : 'M30 24L51 49M51 49V35M51 49H37'}
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'roundabout-mandatory':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#1D4ED8" />
          <path
            d="M40 20A20 20 0 1 1 21 47"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <polygon points="16,42 27,42 21,53" fill="#FFFFFF" />
        </svg>
      );

    case 'turn-right-mandatory':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#1D4ED8" />
          <path d="M23 40H56M56 40L44 28M56 40L44 52" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'straight-ahead-only':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#1D4ED8" />
          <path d="M40 57V23M40 23L28 35M40 23L52 35" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'minimum-speed':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#1D4ED8" />
          <text x="40" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="800">
            {speedText}
          </text>
        </svg>
      );

    case 'cycle-path':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#1D4ED8" />
          <g stroke="#FFFFFF" strokeWidth="2.8" fill="none">
            <circle cx="28" cy="46" r="6" />
            <circle cx="52" cy="46" r="6" />
            <path d="M28 46L38 35H47L52 46M38 35L41 46" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case 'pedestrian-path':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="33" fill="#1D4ED8" />
          <circle cx="40" cy="25" r="4" fill="#FFFFFF" />
          <path d="M40 30L35 43L31 56M40 30L46 42L50 56M33 36L47 36" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    // ===========================
    // INFORMATIONAL SIGNS
    // ===========================
    case 'one-way':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="14" y="10" width="52" height="60" rx="8" fill={isMutcd ? '#1A1918' : '#1D4ED8'} />
          <path d="M40 56V22M40 22L28 34M40 22L52 34" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'motorway-start':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="10" y="14" width="60" height="52" rx="8" fill="#0F503C" />
          <path d="M24 54L33 26M56 54L47 26" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          <rect x="22" y="38" width="36" height="4.5" fill="#FFFFFF" />
        </svg>
      );

    case 'motorway-end':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="10" y="14" width="60" height="52" rx="8" fill="#0F503C" />
          <path d="M24 54L33 26M56 54L47 26" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          <rect x="22" y="38" width="36" height="4.5" fill="#FFFFFF" />
          <line x1="16" y1="60" x2="64" y2="20" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'expressway':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="10" y="14" width="60" height="52" rx="8" fill="#1D4ED8" />
          <rect x="24" y="32" width="32" height="14" rx="4" fill="#FFFFFF" />
          <circle cx="31" cy="48" r="3.5" fill="#FFFFFF" />
          <circle cx="49" cy="48" r="3.5" fill="#FFFFFF" />
        </svg>
      );

    case 'living-street':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="10" y="14" width="60" height="52" rx="8" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M18 32L28 24L38 32V42H18V32Z" fill="#FFFFFF" />
          <circle cx="52" cy="30" r="3" fill="#FFFFFF" />
          <path d="M52 34V48M48 40H56" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="22" y="48" width="18" height="8" rx="2" fill="#FFFFFF" />
        </svg>
      );

    case 'hospital-ahead':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="12" y="12" width="56" height="56" rx="8" fill="#1D4ED8" />
          <text x="40" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="38" fontWeight="900">
            H
          </text>
        </svg>
      );

    case 'parking-zone':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="12" y="12" width="56" height="56" rx="8" fill="#1D4ED8" />
          <text x="40" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="38" fontWeight="900">
            P
          </text>
        </svg>
      );

    case 'dead-end':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="12" y="12" width="56" height="56" rx="8" fill="#1D4ED8" />
          <rect x="36" y="30" width="8" height="28" fill="#FFFFFF" />
          <rect x="26" y="23" width="28" height="8" fill="#DC2626" />
        </svg>
      );

    // ===========================
    // WARNING SIGNS (Vienna Red Triangle / MUTCD Yellow Diamond)
    // ===========================
    default: {
      const renderSymbol = () => {
        switch (signId) {
          case 'pedestrian-crossing':
            return (
              <g fill="#1A1918">
                <circle cx="40" cy="29" r="3.6" />
                <path d="M40 34L35 45L31 55M40 34L45 44L49 55M34 39L46 39" stroke="#1A1918" strokeWidth="3.2" strokeLinecap="round" />
              </g>
            );
          case 'roundabout':
            return (
              <path
                d="M40 30A11 11 0 1 1 29.5 44"
                fill="none"
                stroke="#1A1918"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
            );
          case 'school-zone':
            return (
              <g fill="#1A1918">
                <circle cx="35" cy="32" r="3.2" />
                <circle cx="46" cy="34" r="2.7" />
                <path d="M35 36V50M46 37V50M31 41H50" stroke="#1A1918" strokeWidth="3" strokeLinecap="round" />
              </g>
            );
          case 'slippery-road':
            return (
              <g>
                <rect x="31" y="25" width="18" height="10" rx="3" fill="#1A1918" />
                <path d="M32 39C28 44 38 48 33 54M48 39C52 44 42 48 47 54" stroke="#1A1918" strokeWidth="2.8" fill="none" strokeLinecap="round" />
              </g>
            );
          case 'rail-crossing':
            return (
              <g stroke="#1A1918" strokeWidth="3.2" strokeLinecap="round">
                <path d="M31 28L49 52M49 28L31 52" />
              </g>
            );
          case 'rail-crossing-barrier':
            return (
              <path d="M34 26V54M46 26V54M30 33H50M30 41H50M30 49H50" stroke="#1A1918" strokeWidth="3" strokeLinecap="round" />
            );
          case 'two-way-traffic':
            return (
              <path d="M34 52V28M34 28L29 34M34 28L39 34M46 28V52M46 52L41 46M46 52L51 46" stroke="#1A1918" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            );
          case 'traffic-signals':
            return (
              <g>
                <rect x="34" y="24" width="12" height="30" rx="4" fill="#1A1918" />
                <circle cx="40" cy="30" r="2.6" fill="#EF4444" />
                <circle cx="40" cy="39" r="2.6" fill="#F5B433" />
                <circle cx="40" cy="48" r="2.6" fill="#25C15A" />
              </g>
            );
          case 'cyclists':
            return (
              <g stroke="#1A1918" strokeWidth="2.6" fill="none">
                <circle cx="31" cy="48" r="5.5" />
                <circle cx="49" cy="48" r="5.5" />
                <path d="M31 48L38 38H46L49 48M38 38L41 48" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            );
          case 'roadworks':
            return (
              <g>
                <circle cx="36" cy="31" r="3.5" fill="#1A1918" />
                <path d="M36 35L32 50M35 40L44 45L50 53" stroke="#1A1918" strokeWidth="3.2" strokeLinecap="round" />
                <polygon points="44,54 54,54 49,47" fill="#1A1918" />
              </g>
            );
          case 'steep-hill':
            return (
              <g>
                <polygon points="24,52 56,52 56,36" fill="#1A1918" />
                <text x="38" y="34" textAnchor="middle" fill="#1A1918" fontSize="9.5" fontWeight="800">
                  10%
                </text>
              </g>
            );
          case 'steep-hill-up':
            return (
              <g>
                <polygon points="24,52 56,52 24,36" fill="#1A1918" />
                <text x="44" y="34" textAnchor="middle" fill="#1A1918" fontSize="9.5" fontWeight="800">
                  10%
                </text>
              </g>
            );
          case 'sharp-bend-left':
            return (
              <path d="M46 53V38C46 33 42 30 35 30H29M29 30L34 25M29 30L34 35" fill="none" stroke="#1A1918" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            );
          case 'sharp-bend-right':
            return (
              <path d="M34 53V38C34 33 38 30 45 30H51M51 30L46 25M51 30L46 35" fill="none" stroke="#1A1918" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            );
          case 'double-bend':
            return (
              <path d="M36 53C36 46 46 44 46 38C46 32 36 30 36 25" fill="none" stroke="#1A1918" strokeWidth="4" strokeLinecap="round" />
            );
          case 'road-narrows':
            return (
              <g stroke="#1A1918" strokeWidth="3.5" fill="none" strokeLinecap="round">
                <path d="M30 53L36 40V27M50 53L44 40V27" />
              </g>
            );
          case 'uneven-road':
            return (
              <path d="M24 49C28 49 30 41 34 41C38 41 38 49 40 49C42 49 42 41 46 41C50 41 52 49 56 49" fill="none" stroke="#1A1918" strokeWidth="3.8" strokeLinecap="round" />
            );
          case 'falling-rocks':
            return (
              <g fill="#1A1918">
                <polygon points="48,25 56,52 38,52" />
                <circle cx="34" cy="40" r="2.6" />
                <circle cx="30" cy="48" r="2.2" />
                <circle cx="36" cy="49" r="2" />
              </g>
            );
          case 'wild-animals':
            return (
              <g fill="none" stroke="#1A1918" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M30 46H47L51 37M32 46L30 53M45 46L47 53M51 37L48 31M51 37L55 32" />
              </g>
            );
          case 'domestic-animals':
            return (
              <g fill="#1A1918">
                <rect x="30" y="37" width="17" height="9" rx="2.5" />
                <circle cx="49" cy="36" r="3.2" />
                <path d="M32 46V53M45 46V53" stroke="#1A1918" strokeWidth="2.6" strokeLinecap="round" />
              </g>
            );
          case 'side-winds':
            return (
              <g>
                <line x1="31" y1="27" x2="31" y2="54" stroke="#1A1918" strokeWidth="3" strokeLinecap="round" />
                <polygon points="31,29 52,33 52,37 31,37" fill="#DC2626" />
              </g>
            );
          case 'queue-ahead':
            return (
              <g fill="#1A1918">
                <rect x="28" y="45" width="24" height="7" rx="2" />
                <rect x="32" y="36" width="16" height="6" rx="2" />
                <rect x="35" y="28" width="10" height="5" rx="1.5" />
              </g>
            );
          default:
            return null;
        }
      };

      if (isMutcd) {
        return (
          <svg viewBox="0 0 80 80" className={className}>
            <polygon
              points="40,5 75,40 40,75 5,40"
              fill="#F5B433"
              stroke="#1A1918"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <polygon
              points="40,10 70,40 40,70 10,40"
              fill="none"
              stroke="#1A1918"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {renderSymbol()}
          </svg>
        );
      }

      return (
        <svg viewBox="0 0 80 80" className={className}>
          <polygon
            points="40,8 73,66 7,66"
            fill="#FFFFFF"
            stroke="#DC2626"
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
          <g transform="translate(0, 8)">{renderSymbol()}</g>
        </svg>
      );
    }
  }
}

export function ScenarioDiagram({
  scenarioId,
  country,
}: {
  scenarioId: ScenarioVisualId;
  country: CountryConfig;
}) {
  const isLeft = country.drivingSide === 'left';

  return (
    <div
      dir="ltr"
      className="w-full h-40 rounded-2xl bg-[#EAECE8] border border-black/[0.05] overflow-hidden relative flex items-center justify-center"
    >
      <svg viewBox="0 0 320 150" className="w-full h-full">
        {/* Background grass/verge */}
        <rect width="320" height="150" fill="#E6ECE7" />
        {/* Crossroads tarmac */}
        <rect x="0" y="45" width="320" height="60" fill="#3A3A38" />
        <rect x="125" y="0" width="70" height="150" fill="#3A3A38" />
        <line x1="0" y1="75" x2="120" y2="75" stroke="#FFFFFF" strokeDasharray="8 6" strokeWidth="2" />
        <line x1="200" y1="75" x2="320" y2="75" stroke="#FFFFFF" strokeDasharray="8 6" strokeWidth="2" />

        {scenarioId === 'box-junction' && (
          <g>
            <rect x="126" y="46" width="68" height="58" fill="#F5B433" fillOpacity="0.28" stroke="#F5B433" strokeWidth="2.5" />
            <path d="M126 46L194 104M194 46L126 104M148 46L194 84M126 66L172 104" stroke="#F5B433" strokeWidth="2" />
            <rect x="136" y="114" width="22" height="30" rx="5" fill="#0F503C" />
            <rect x="65" y="55" width="30" height="16" rx="4" fill="#DC2626" />
          </g>
        )}

        {scenarioId === 'four-way-stop' && (
          <g>
            <rect x="136" y="112" width="20" height="28" rx="4" fill="#0F503C" />
            <rect x="76" y="80" width="28" height="18" rx="4" fill="#3B82F6" />
            <circle cx="117" cy="108" r="7" fill="#DC2626" />
            <circle cx="203" cy="42" r="7" fill="#DC2626" />
            <text x="160" y="79" textAnchor="middle" fill="#B8E94A" fontSize="11" fontWeight="700">
              ALL-WAY STOP
            </text>
          </g>
        )}

        {scenarioId === 'school-bus' && (
          <g>
            <rect x="0" y="42" width="320" height="66" fill="#3A3A38" />
            <line x1="0" y1="75" x2="320" y2="75" stroke="#F5B433" strokeWidth="2.5" />
            <rect x="115" y="50" width="76" height="20" rx="4" fill="#F5B433" />
            <circle cx="115" cy="52" r="3" fill="#DC2626" />
            <circle cx="115" cy="68" r="3" fill="#DC2626" />
            <rect x="210" y="82" width="34" height="18" rx="4" fill="#0F503C" />
          </g>
        )}

        {scenarioId === 'hook-turn' && (
          <g>
            <line x1="154" y1="0" x2="154" y2="150" stroke="#B8E94A" strokeWidth="2" strokeDasharray="4 4" />
            <line x1="166" y1="0" x2="166" y2="150" stroke="#B8E94A" strokeWidth="2" strokeDasharray="4 4" />
            <rect x="128" y="48" width="22" height="24" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="3 2" />
            <path d="M135 128V62C135 56 140 56 146 56H196" fill="none" stroke="#B8E94A" strokeWidth="3.5" strokeDasharray="5 3" />
            <rect x="129" y="114" width="14" height="24" rx="4" fill="#0F503C" />
          </g>
        )}

        {scenarioId === 'roundabout-priority' && (
          <g>
            <rect width="320" height="150" fill="#E6ECE7" />
            <circle cx="160" cy="75" r="56" fill="#3A3A38" />
            <circle cx="160" cy="75" r="24" fill="#0F503C" />
            <rect x="150" y="120" width="20" height="28" rx="4" fill="#B8E94A" />
            <path
              d={isLeft ? 'M140 50A28 28 0 0 1 182 54' : 'M180 50A28 28 0 0 0 138 54'}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        )}

        {scenarioId === 'priorite-droite' && (
          <g>
            <rect x="164" y="112" width="18" height="28" rx="4" fill="#0F503C" />
            <rect x="214" y="54" width="28" height="18" rx="4" fill="#F5B433" />
            <path d="M210 63H175" stroke="#B8E94A" strokeWidth="3" strokeDasharray="4 3" />
          </g>
        )}

        {scenarioId === 'following-distance' && (
          <g>
            <rect x="0" y="40" width="320" height="70" fill="#3A3A38" />
            <line x1="0" y1="75" x2="320" y2="75" stroke="#FFFFFF" strokeDasharray="10 8" strokeWidth="2" />
            <rect x="54" y="82" width="36" height="18" rx="5" fill="#0F503C" />
            <rect x="196" y="82" width="36" height="18" rx="5" fill="#FFFFFF" />
            <line x1="96" y1="91" x2="188" y2="91" stroke="#B8E94A" strokeWidth="2.5" strokeDasharray="4 4" />
            <text x="142" y="85" textAnchor="middle" fill="#B8E94A" fontSize="10" fontWeight="700">
              2–3 SEC GAP
            </text>
          </g>
        )}

        {scenarioId === 'hydroplaning' && (
          <g>
            <rect x="0" y="40" width="320" height="70" fill="#2F3B42" />
            <ellipse cx="170" cy="76" rx="68" ry="22" fill="#60A5FA" fillOpacity="0.35" />
            <rect x="122" y="66" width="38" height="18" rx="5" fill="#0F503C" />
            <path d="M100 66C90 62 84 56 76 58M100 84C90 88 84 94 76 92" stroke="#93C5FD" strokeWidth="2.5" fill="none" />
          </g>
        )}
      </svg>

      <span className="absolute bottom-2 right-2.5 px-2.5 py-0.5 rounded-full bg-white/90 text-[10.5px] font-bold text-[#1A1918]">
        {country.drivingSide === 'left' ? 'Drive Left (LHT)' : 'Drive Right (RHT)'}
      </span>
    </div>
  );
}
