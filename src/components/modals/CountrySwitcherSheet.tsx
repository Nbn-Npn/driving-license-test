import { Check, Globe2 } from 'lucide-react';
import { COUNTRY_LIST, COUNTRIES } from '../../data/countries';
import { useAppStore } from '../../store/useAppStore';
import { BottomSheet } from '../ui/BottomSheet';

export function CountrySwitcherSheet({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { state, setCountry, setLanguage, showToast } = useAppStore();
  const activeCountry = COUNTRIES[state.countryCode];

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Country & Exam Standard"
      subtitle="Switch region to update signs, speed units, and official rules"
    >
      <div className="space-y-4">
        <div className="bg-white rounded-[20px] gw-shadow-card divide-y divide-[#EFEFED] overflow-hidden">
          {COUNTRY_LIST.map((item) => {
            const isSelected = item.code === state.countryCode;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => {
                  setCountry(item.code);
                  showToast(`Switched curriculum to ${item.flag} ${item.name}`, 'success');
                }}
                className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F7F7F5] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-[24px] leading-none">{item.flag}</span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[15px] font-bold text-[#1A1918]">
                        {item.name}
                      </span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#ECEBE9] text-[#6E6D6B]">
                        {item.authority}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#6E6D6B] mt-0.5 tabular-nums">
                      {item.examQuestions}Q • {item.passPercent}% pass • {item.speedUnit} •{' '}
                      {item.drivingSide === 'left' ? 'LHT' : 'RHT'}
                    </p>
                  </div>
                </div>
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-[#0F503C] text-white' : 'bg-[#ECEBE9] text-transparent'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" strokeWidth={3} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Sub-region / State / Language Picker */}
        <div>
          <div className="flex items-center justify-between px-1 mb-2">
            <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#6E6D6B]">
              {activeCountry.name} Region / Format
            </span>
            <Globe2 className="w-3.5 h-3.5 text-[#6E6D6B]" />
          </div>
          <div className="bg-white rounded-[20px] gw-shadow-card divide-y divide-[#EFEFED] overflow-hidden">
            {activeCountry.subRegions.map((region) => {
              const selected = region.id === state.subRegionId;
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => {
                    setCountry(activeCountry.code, region.id);
                    showToast(`Selected ${region.name}`, 'default');
                  }}
                  className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div>
                    <p className="text-[14px] font-semibold text-[#1A1918]">{region.name}</p>
                    <p className="text-[12px] text-[#6E6D6B] mt-0.5">{region.note}</p>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      selected ? 'border-[#0F503C] bg-[#0F503C]' : 'border-[#D6D5D2]'
                    }`}
                  >
                    {selected && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {activeCountry.supportsHebrew && (
          <div className="bg-white rounded-[20px] p-4 gw-shadow-card flex items-center justify-between">
            <div>
              <p className="text-[14px] font-bold text-[#1A1918]">Teorya Language (שפת מבחן)</p>
              <p className="text-[12px] text-[#6E6D6B]">Switch English / עברית with RTL layout</p>
            </div>
            <div className="flex gap-1.5 bg-[#F0EFEA] p-1 rounded-full">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-full text-[12px] font-bold cursor-pointer ${
                  state.language === 'en' ? 'bg-white text-[#1A1918] shadow-xs' : 'text-[#6E6D6B]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('he')}
                className={`px-3 py-1 rounded-full text-[12px] font-bold cursor-pointer ${
                  state.language === 'he' ? 'bg-white text-[#1A1918] shadow-xs' : 'text-[#6E6D6B]'
                }`}
              >
                עברית
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full py-3.5 rounded-full bg-[#1A1918] text-white text-[15px] font-bold active:scale-[0.98] transition-transform cursor-pointer"
        >
          Done
        </button>
      </div>
    </BottomSheet>
  );
}
