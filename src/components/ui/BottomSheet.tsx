import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  maxHeightClass?: string;
}

/**
 * Vaul / Apple iOS-style bottom sheet following emilkowalski/skills:
 * - Out-curve [0.32, 0.72, 0, 1] (never ease-in)
 * - 1:1 pointer drag tracking with velocity-projected dismiss
 */
export function BottomSheet({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxHeightClass = 'max-h-[86vh]',
}: BottomSheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const projectedOffset = info.offset.y + info.velocity.y * 0.2;
    if (projectedOffset > 110 || info.velocity.y > 480) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1A1918]/35 backdrop-blur-[2px]"
          />

          {/* Sheet Surface */}
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.38, ease: [0.32, 0.72, 0, 1] }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.05, bottom: 0.45 }}
            onDragEnd={handleDragEnd}
            className={`relative z-10 w-full max-w-[430px] bg-[#F7F7F5] rounded-t-[28px] gw-shadow-sheet flex flex-col ${maxHeightClass}`}
          >
            {/* iOS Grabber Pill */}
            <div className="pt-3 pb-1 flex justify-center cursor-grab active:cursor-grabbing">
              <div className="w-10 h-1.5 rounded-full bg-[#D6D5D2]" />
            </div>

            {(title || subtitle) && (
              <div className="px-5 pt-2 pb-3 flex items-start justify-between gap-3">
                <div>
                  {title && (
                    <h2 className="text-[20px] font-bold tracking-tight text-[#1A1918] leading-snug">
                      {title}
                    </h2>
                  )}
                  {subtitle && (
                    <p className="text-[13px] text-[#6E6D6B] mt-0.5">{subtitle}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="w-8 h-8 rounded-full bg-[#ECEBE9] flex items-center justify-center text-[#1A1918] active:scale-95 transition-transform"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="px-5 pb-7 overflow-y-auto no-scrollbar">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
