import { Check, ShieldCheck, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { BottomSheet } from '../ui/BottomSheet';
import { GreenWayLogo } from '../ui/Icons3D';

export function PaywallSheet({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { state, country, updateProfile, showToast } = useAppStore();
  const [plan, setPlan] = useState<'monthly' | 'lifetime'>('lifetime');

  const features = [
    `Full ${country.authority} question bank & updates`,
    country.hasHazardPerception
      ? 'Interactive Hazard Perception video simulator'
      : 'State/Region-specific law & priority drills',
    'Smart Mistakes Bank & unlimited Mock Exams',
    'Offline study mode & Voice Read-Aloud',
    '100% First-Time Pass Fee Guarantee',
  ];

  return (
    <BottomSheet open={open} onClose={onClose} maxHeightClass="max-h-[90vh]">
      <div className="flex flex-col items-center text-center pt-1 pb-4">
        <GreenWayLogo className="w-14 h-14 shadow-sm" />
        <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F3EE] text-[#0F503C] text-[11.5px] font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          GREENWAY PASS+ ({country.flag} {country.code.toUpperCase()})
        </div>
        <h2 className="mt-2 text-[24px] font-extrabold tracking-tight text-[#1A1918]">
          Pass Your {country.examName} First Time
        </h2>
        <p className="mt-1 text-[13.5px] text-[#6E6D6B] max-w-[320px]">
          Everything required to score above {country.passPercent}% — adapted to your exact local rules.
        </p>
      </div>

      <div className="space-y-4">
        {/* Features */}
        <div className="bg-white rounded-[20px] p-4 gw-shadow-card space-y-2.5">
          {features.map((feat) => (
            <div key={feat} className="flex items-start gap-2.5">
              <div className="w-5 h-5 rounded-full bg-[#E8F3EE] text-[#0F503C] flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3.5 h-3.5" strokeWidth={3} />
              </div>
              <span className="text-[13.5px] font-medium text-[#1A1918]">{feat}</span>
            </div>
          ))}
        </div>

        {/* Plan cards */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setPlan('monthly')}
            className={`p-3.5 rounded-[18px] bg-white text-left border-2 transition-colors cursor-pointer ${
              plan === 'monthly' ? 'border-[#1A1918]' : 'border-transparent gw-shadow-card'
            }`}
          >
            <span className="text-[11px] font-bold uppercase text-[#6E6D6B]">Monthly</span>
            <p className="mt-1 text-[20px] font-extrabold text-[#1A1918] tabular-nums">
              {country.monthlyPrice}
            </p>
            <p className="text-[11.5px] text-[#6E6D6B] mt-0.5">Cancel anytime</p>
          </button>

          <button
            type="button"
            onClick={() => setPlan('lifetime')}
            className={`relative p-3.5 rounded-[18px] bg-white text-left border-2 transition-colors cursor-pointer ${
              plan === 'lifetime' ? 'border-[#0F503C]' : 'border-transparent gw-shadow-card'
            }`}
          >
            <span className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full bg-[#B8E94A] text-[#1A1918] text-[10px] font-extrabold">
              BEST VALUE
            </span>
            <span className="text-[11px] font-bold uppercase text-[#0F503C]">Pass Guarantee</span>
            <p className="mt-1 text-[20px] font-extrabold text-[#1A1918] tabular-nums">
              {country.lifetimePrice}
            </p>
            <p className="text-[11.5px] text-[#6E6D6B] mt-0.5">One-time unlock</p>
          </button>
        </div>

        {/* Guarantee */}
        <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-2xl bg-[#E8F3EE] text-[#0F503C]">
          <ShieldCheck className="w-5 h-5 shrink-0" />
          <p className="text-[12px] font-semibold">
            Pass Guarantee: Reach 90% readiness or we refund your test booking fee.
          </p>
        </div>

        {/* Toggle / Activate */}
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => {
              const next = !state.profile.isPremium;
              updateProfile({ isPremium: next });
              showToast(
                next ? 'Premium Pass+ activated!' : 'Switched to Free Starter mode',
                next ? 'success' : 'default',
              );
              onClose();
            }}
            className="w-full py-3.5 rounded-full bg-[#1A1918] text-white text-[15px] font-bold active:scale-[0.98] transition-transform cursor-pointer"
          >
            {state.profile.isPremium
              ? 'Switch to Free Mode (Preview Lock State)'
              : `Activate Premium (${plan === 'lifetime' ? country.lifetimePrice : country.monthlyPrice})`}
          </button>
        </div>
      </div>
    </BottomSheet>
  );
}
