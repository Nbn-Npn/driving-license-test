import { AnimatePresence, motion } from 'framer-motion';
import { Bell, ChevronDown } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  layoutId = 'segmented-pill',
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  layoutId?: string;
}) {
  return (
    <div className="bg-[#F0EFEA] p-1 rounded-full flex items-center gap-1">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className="relative flex-1 py-2 px-3 rounded-full text-[13px] font-semibold transition-colors cursor-pointer"
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                className="absolute inset-0 rounded-full bg-white gw-shadow-card"
              />
            )}
            <span className={`relative z-10 ${active ? 'text-[#1A1918]' : 'text-[#6E6D6B]'}`}>
              {opt.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function IOSSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-[30px] w-[50px] shrink-0 items-center rounded-full transition-colors duration-200 cursor-pointer ${
        checked ? 'bg-[#25C15A]' : 'bg-[#D6D5D2]'
      }`}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 520, damping: 32 }}
        className={`inline-block h-[24px] w-[24px] rounded-full bg-white shadow-sm ${
          checked ? 'translate-x-[23px]' : 'translate-x-[3px]'
        }`}
      />
    </button>
  );
}

export function ProgressRing({
  percent,
  size = 42,
  strokeWidth = 3.5,
}: {
  percent: number;
  size?: number;
  strokeWidth?: number;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percent));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#ECEBE9"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#0F503C"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <span className="absolute text-[10px] font-bold text-[#1A1918] tabular-nums">{clamped}%</span>
    </div>
  );
}

export function SplineChart({ values, labels }: { values: number[]; labels: string[] }) {
  const width = 320;
  const height = 132;
  const padX = 16;
  const padY = 16;

  const points = values.map((v, i) => {
    const x = padX + (i / Math.max(1, values.length - 1)) * (width - padX * 2);
    const y = height - padY - (Math.max(0, Math.min(100, v)) / 100) * (height - padY * 2);
    return { x, y, v };
  });

  const buildSmoothPath = (pts: { x: number; y: number }[]) => {
    if (pts.length === 0) return '';
    if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx = (p0.x + p1.x) / 2;
      d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    return d;
  };

  const linePath = buildSmoothPath(points);
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} ${height - padY} L ${points[0].x} ${height - padY} Z`
      : '';

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-36 overflow-visible">
        <defs>
          <linearGradient id="gw-chart-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0F503C" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#0F503C" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {[0, 50, 80, 100].map((tick) => {
          const y = height - padY - (tick / 100) * (height - padY * 2);
          return (
            <g key={tick}>
              <line
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke={tick === 80 ? '#0F503C' : '#EFEFED'}
                strokeOpacity={tick === 80 ? 0.32 : 1}
                strokeDasharray={tick === 80 ? '4 4' : undefined}
                strokeWidth="1"
              />
              <text x={0} y={y + 3} fontSize="9.5" fill="#9E9D9A" className="tabular-nums">
                {tick}
              </text>
            </g>
          );
        })}

        {areaPath && <path d={areaPath} fill="url(#gw-chart-fill)" />}
        {linePath && (
          <motion.path
            d={linePath}
            fill="none"
            stroke="#0F503C"
            strokeWidth="2.8"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          />
        )}

        {points.map((pt, idx) => (
          <g key={idx}>
            <circle cx={pt.x} cy={pt.y} r="4.5" fill="#FFFFFF" stroke="#0F503C" strokeWidth="2.5" />
          </g>
        ))}
      </svg>
      <div className="flex justify-between px-3 -mt-2 text-[10.5px] font-medium text-[#9E9D9A]">
        {labels.map((lbl, i) => (
          <span key={i}>{lbl}</span>
        ))}
      </div>
    </div>
  );
}

export function TopHeader({
  title,
  onOpenCountry,
  onOpenProfile,
  onOpenNotifications,
}: {
  title: string;
  onOpenCountry: () => void;
  onOpenProfile: () => void;
  onOpenNotifications?: () => void;
}) {
  const { country, initials, showToast } = useAppStore();

  return (
    <header className="flex items-center justify-between gap-2 pt-2 pb-4">
      <h1 className="text-[28px] font-extrabold tracking-tight text-[#1A1918] leading-tight truncate">
        {title}
      </h1>
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenCountry}
          className="h-9 px-2.5 rounded-full bg-white gw-shadow-card flex items-center gap-1.5 text-[12.5px] font-semibold text-[#1A1918] active:scale-95 transition-transform cursor-pointer"
          title="Switch Country / Region"
        >
          <span className="text-[15px] leading-none">{country.flag}</span>
          <span className="uppercase">{country.code}</span>
          <ChevronDown className="w-3.5 h-3.5 text-[#6E6D6B]" />
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenNotifications
              ? onOpenNotifications()
              : showToast(`Next ${country.examName} readiness check ready!`, 'default')
          }
          aria-label="Notifications"
          className="w-9 h-9 rounded-full bg-white gw-shadow-card flex items-center justify-center text-[#1A1918] active:scale-95 transition-transform cursor-pointer"
        >
          <Bell className="w-[17px] h-[17px]" strokeWidth={2} />
        </button>

        <button
          type="button"
          onClick={onOpenProfile}
          aria-label="Open Profile"
          className="w-9 h-9 rounded-full bg-[#D13D8A] text-white text-[12px] font-bold flex items-center justify-center shadow-sm active:scale-95 transition-transform cursor-pointer"
        >
          {initials}
        </button>
      </div>
    </header>
  );
}

export function ToastHost() {
  const { toasts } = useAppStore();

  return (
    <div className="pointer-events-none fixed top-4 left-0 right-0 z-[70] flex flex-col items-center gap-2 px-4">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: -14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
            className={`px-4 py-2.5 rounded-full text-[13px] font-semibold gw-shadow-float flex items-center gap-2 ${
              t.tone === 'success'
                ? 'bg-[#0F503C] text-white'
                : t.tone === 'danger'
                  ? 'bg-[#DC2626] text-white'
                  : 'bg-[#1A1918] text-white'
            }`}
          >
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
