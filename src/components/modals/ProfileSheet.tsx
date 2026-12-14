import { ChevronRight, Crown, HelpCircle, Mail, RotateCcw, ShieldCheck, User, Car } from 'lucide-react';
import { isOfficialExamLanguage, STUDY_LANGUAGES } from '../../data/countries';
import { getUiStrings } from '../../data/i18n';
import { REGIONAL_STATUTORY_PACKS } from '../../data/regionalTheoryPacks';
import { useAppStore } from '../../store/useAppStore';
import type { AppLanguage } from '../../types/app';
import { BottomSheet } from '../ui/BottomSheet';

const VEHICLE_LABELS = {
  car: 'Car (B / Class C)',
  motorcycle: 'Motorcycle (A)',
  lgv: 'LGV / Truck',
  pcv: 'PCV / Bus',
};

export function ProfileSheet({
  open,
  onClose,
  onOpenPaywall,
  onRestartOnboarding,
}: {
  open: boolean;
  onClose: () => void;
  onOpenPaywall: () => void;
  onRestartOnboarding: () => void;
}) {
  const {
    state,
    country,
    subRegion,
    initials,
    isRtl,
    showToast,
    downloadAndSetLanguage,
    resetDemoProgress,
  } = useAppStore();
  const ui = getUiStrings(state.language);

  return (
    <BottomSheet open={open} onClose={onClose} maxHeightClass="max-h-[90vh]">
      <div dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="flex flex-col items-center text-center pt-1 pb-5">
        <div className="w-[74px] h-[74px] rounded-[22px] bg-[#D13D8A] text-white text-[26px] font-extrabold flex items-center justify-center shadow-sm">
          {initials}
        </div>
        <h2 className="mt-3 text-[22px] font-extrabold text-[#1A1918]">
          {state.profile.name}
        </h2>
        <span
          className={`mt-1 text-[11px] font-extrabold uppercase tracking-[0.08em] ${
            state.profile.isPremium ? 'text-[#0F503C]' : 'text-[#6E6D6B]'
          }`}
        >
          {state.profile.isPremium ? ui.premiumMember : ui.freePlan}
        </span>
      </div>

      <div className="space-y-4">
        {/* PERSONALIZE */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6E6D6B] px-2 mb-1.5">
            {ui.personalize}
          </p>
          <div className="bg-white rounded-[20px] gw-shadow-card divide-y divide-[#EFEFED] overflow-hidden">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenPaywall();
              }}
              className="w-full px-4 py-3.5 flex items-center justify-between text-left cursor-pointer hover:bg-[#F7F7F5]"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-[10px] bg-[#ECEBE9] flex items-center justify-center text-[#0F503C]">
                  <Crown className="w-4 h-4" />
                </div>
                <span className="text-[14.5px] font-semibold text-[#1A1918]">{ui.subscription}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[13px] font-semibold text-[#0F503C]">
                  {state.profile.isPremium ? 'Premium' : 'Upgrade'}
                </span>
                <ChevronRight className="w-4 h-4 text-[#9E9D9A]" />
              </div>
            </button>

            <div className="px-4 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-[10px] bg-[#ECEBE9] flex items-center justify-center text-[#1A1918] text-[16px]">
                  {country.flag}
                </div>
                <div>
                  <span className="text-[14.5px] font-semibold text-[#1A1918] block">
                    {ui.selectedCountry}
                  </span>
                  <span className="text-[11.5px] text-[#6E6D6B]">{subRegion.name}</span>
                </div>
              </div>
              <span className="text-[12.5px] font-bold text-[#0F503C]">{country.name}</span>
            </div>

            <div className="px-4 py-3.5 flex items-center justify-between gap-2">
              <div>
                <span className="text-[14.5px] font-semibold text-[#1A1918] block">
                  {ui.studyLanguage}
                </span>
                <span className="text-[11px] text-[#6E6D6B]">
                  {isOfficialExamLanguage(country, state.language)
                    ? 'Official exam language'
                    : `Study only • Mock: ${country.officialExamLanguages[0]}`}
                </span>
              </div>
              <select
                value={state.language}
                onChange={(e) => {
                  const next = e.target.value as AppLanguage;
                  void downloadAndSetLanguage(next);
                }}
                className="bg-[#F0EFEA] rounded-full px-3 py-1.5 text-[12.5px] font-bold text-[#1A1918] outline-none cursor-pointer"
              >
                {STUDY_LANGUAGES.map((opt) => {
                  const cached = state.downloadedLanguages.includes(opt.id);
                  return (
                    <option key={opt.id} value={opt.id}>
                      {opt.nativeName} ({opt.name}) {cached ? '✓' : '↓'}
                    </option>
                  );
                })}
              </select>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onRestartOnboarding();
              }}
              className="w-full px-4 py-3.5 flex items-center justify-between text-left cursor-pointer hover:bg-[#F7F7F5]"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-[10px] bg-[#ECEBE9] flex items-center justify-center text-[#1A1918]">
                  <Car className="w-4 h-4" />
                </div>
                <span className="text-[14.5px] font-semibold text-[#1A1918]">{ui.vehicleType}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[13px] text-[#6E6D6B]">
                  {VEHICLE_LABELS[state.profile.vehicleCategory]}
                </span>
                <ChevronRight className="w-4 h-4 text-[#9E9D9A]" />
              </div>
            </button>

            <div className="px-4 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-[10px] bg-[#ECEBE9] flex items-center justify-center text-[#1A1918]">
                  <User className="w-4 h-4" />
                </div>
                <span className="text-[14.5px] font-semibold text-[#1A1918]">{ui.email}</span>
              </div>
              <span className="text-[13px] text-[#6E6D6B]">{state.profile.email}</span>
            </div>
          </div>
        </div>

        {/* NEED HELP? */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6E6D6B] px-2 mb-1.5">
            {ui.needHelp}
          </p>
          <div className="bg-white rounded-[20px] gw-shadow-card divide-y divide-[#EFEFED] overflow-hidden">
            <button
              type="button"
              onClick={() => showToast(`Pass tip: Aim for 90%+ in Mock Exams before booking ${country.authority}`, 'default')}
              className="w-full px-4 py-3.5 flex items-center justify-between text-left cursor-pointer hover:bg-[#F7F7F5]"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-[10px] bg-[#ECEBE9] flex items-center justify-center text-[#1A1918]">
                  <HelpCircle className="w-4 h-4" />
                </div>
                <span className="text-[14.5px] font-semibold text-[#1A1918]">{ui.tipsGuide}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#9E9D9A]" />
            </button>

            <button
              type="button"
              onClick={() => showToast('Support available 24/7 at support@greenway.app', 'default')}
              className="w-full px-4 py-3.5 flex items-center justify-between text-left cursor-pointer hover:bg-[#F7F7F5]"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-[10px] bg-[#ECEBE9] flex items-center justify-center text-[#1A1918]">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-[14.5px] font-semibold text-[#1A1918]">{ui.contactUs}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#9E9D9A]" />
            </button>
          </div>
        </div>

        {/* LEGAL & RESET */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6E6D6B] px-2 mb-1.5">
            {ui.legalData}
          </p>
          <div className="bg-white rounded-[20px] gw-shadow-card divide-y divide-[#EFEFED] overflow-hidden">
            <button
              type="button"
              onClick={() => showToast('All study progress is saved locally on your device', 'default')}
              className="w-full px-4 py-3.5 flex items-center justify-between text-left cursor-pointer hover:bg-[#F7F7F5]"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-[10px] bg-[#ECEBE9] flex items-center justify-center text-[#1A1918]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-[14.5px] font-semibold text-[#1A1918]">{ui.privacyGuarantee}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#9E9D9A]" />
            </button>

            <button
              type="button"
              onClick={() => {
                resetDemoProgress();
                onClose();
                onRestartOnboarding();
                showToast('Setup reset — choose your country to begin', 'default');
              }}
              className="w-full px-4 py-3.5 flex items-center justify-between text-left cursor-pointer hover:bg-[#F7F7F5]"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-[10px] bg-[#FDECEC] flex items-center justify-center text-[#DC2626]">
                  <RotateCcw className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[14.5px] font-semibold text-[#DC2626] block">
                    {ui.resetCountryProgress}
                  </span>
                  <span className="text-[11.5px] text-[#6E6D6B]">
                    {ui.resetSub}
                  </span>
                </div>
              </div>
            </button>
          </div>

          <p className="mt-3 px-2 text-[11px] text-[#9E9D9A] leading-relaxed">
            Independent exam preparation app — not affiliated with, sponsored by, or endorsed by{' '}
            {country.authority}.{' '}
            {REGIONAL_STATUTORY_PACKS[country.code]?.attributionNote ?? ''}
          </p>
        </div>
      </div>
      </div>
    </BottomSheet>
  );
}
