import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Bike,
  Bus,
  Car,
  Check,
  Info,
  Mail,
  Search,
  Truck,
  User,
} from 'lucide-react';
import { useState } from 'react';
import {
  COUNTRY_LIST,
  isOfficialExamLanguage,
  STUDY_LANGUAGES,
} from '../data/countries';
import { LANGUAGE_PACKS } from '../data/languagePacks';
import { useAppStore } from '../store/useAppStore';
import type { VehicleCategory } from '../types/app';
import { GreenWayLogo, LicensePen3D } from '../components/ui/Icons3D';

const VEHICLES: { id: VehicleCategory; label: string; desc: string; icon: typeof Car }[] = [
  { id: 'car', label: 'Car', desc: 'Passenger cars & light vans', icon: Car },
  { id: 'motorcycle', label: 'Motorcycle', desc: 'Scooters & motorcycles', icon: Bike },
  { id: 'lgv', label: 'LGV', desc: 'Large goods & heavy trucks', icon: Truck },
  { id: 'pcv', label: 'PCV', desc: 'Passenger carrying buses', icon: Bus },
];

export function OnboardingScreen({ onDone }: { onDone: () => void }) {
  const {
    state,
    country,
    setCountry,
    downloadAndSetLanguage,
    setVehicleCategory,
    updateProfile,
    showToast,
  } = useAppStore();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [countryQuery, setCountryQuery] = useState('');
  const [name, setName] = useState(state.profile.name);
  const [email, setEmail] = useState(state.profile.email);

  const filteredCountries = COUNTRY_LIST.filter(
    (c) =>
      !countryQuery.trim() ||
      c.name.toLowerCase().includes(countryQuery.toLowerCase()) ||
      c.authority.toLowerCase().includes(countryQuery.toLowerCase()),
  );

  // Sort languages: official exam languages for the selected country first
  const sortedLanguages = [...STUDY_LANGUAGES].sort((a, b) => {
    const aOff = isOfficialExamLanguage(country, a.id) ? 0 : 1;
    const bOff = isOfficialExamLanguage(country, b.id) ? 0 : 1;
    return aOff - bOff;
  });

  const finish = () => {
    updateProfile({
      name: name.trim() || 'Vlad',
      email: email.trim() || 'vlad@greenway.app',
      onboardingDone: true,
    });
    showToast(`Ready for ${country.flag} ${country.name}!`, 'success');
    onDone();
  };

  return (
    <div className="min-h-full flex flex-col justify-between px-5 pt-4 pb-7 bg-[#F7F7F5]">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => setStep((s) => (s === 4 ? 3 : s === 3 ? 2 : 1))}
            className="w-10 h-10 rounded-full bg-white gw-shadow-card flex items-center justify-center text-[#1A1918] active:scale-95 transition-transform cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        ) : (
          <div className="flex items-center gap-2 min-w-0">
            <GreenWayLogo className="w-8 h-8 shrink-0" />
            <span className="text-[13px] font-extrabold tracking-tight text-[#1A1918] truncate">
              Driving License Test - {country.name}
            </span>
          </div>
        )}

        {/* Step dots */}
        <div className="flex items-center gap-1.5 shrink-0">
          {[1, 2, 3, 4].map((idx) => (
            <span
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                step === idx ? 'w-5 bg-[#0F503C]' : 'w-1.5 bg-[#D6D5D2]'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={finish}
          className="px-3.5 py-1.5 rounded-full bg-[#ECEBE9] text-[13px] font-semibold text-[#1A1918] active:scale-95 transition-transform cursor-pointer shrink-0"
        >
          Skip
        </button>
      </div>

      {/* Step Body */}
      <div className="my-auto py-4">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step-country"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
              className="space-y-3.5"
            >
              <div className="text-center space-y-1">
                <h1 className="text-[25px] font-extrabold tracking-tight text-[#1A1918] leading-tight">
                  Where are you taking your test?
                </h1>
                <p className="text-[13px] text-[#6E6D6B]">
                  16 countries & regions • Road signs, units & rules adapt automatically.
                </p>
              </div>

              <div className="bg-white rounded-full px-3.5 py-2 gw-shadow-card flex items-center gap-2">
                <Search className="w-4 h-4 text-[#9E9D9A]" />
                <input
                  type="text"
                  value={countryQuery}
                  onChange={(e) => setCountryQuery(e.target.value)}
                  placeholder="Search country (e.g. Singapore, UAE, New Zealand)..."
                  className="w-full text-[13px] font-medium text-[#1A1918] placeholder:text-[#9E9D9A] outline-none bg-transparent"
                />
              </div>

              <div className="bg-white rounded-[22px] gw-shadow-card divide-y divide-[#EFEFED] max-h-[300px] overflow-y-auto no-scrollbar">
                {filteredCountries.map((item) => {
                  const selected = state.countryCode === item.code;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setCountry(item.code)}
                      className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#F7F7F5]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-[22px] leading-none shrink-0">{item.flag}</span>
                        <div className="min-w-0">
                          <p className="text-[14.5px] font-bold text-[#1A1918] truncate">
                            {item.name}
                          </p>
                          <p className="text-[11.5px] text-[#6E6D6B] truncate">
                            {item.authority} • {item.examQuestions}Q • {item.speedUnit}
                          </p>
                        </div>
                      </div>
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                          selected ? 'bg-[#0F503C] text-white' : 'bg-[#ECEBE9] text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" strokeWidth={3} />
                      </div>
                    </button>
                  );
                })}
              </div>

              {country.subRegions.length > 1 && (
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#6E6D6B] px-1 mb-1.5">
                    Select {country.name} Region / Format
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {country.subRegions.map((reg) => {
                      const active = state.subRegionId === reg.id;
                      return (
                        <button
                          key={reg.id}
                          type="button"
                          onClick={() => setCountry(country.code, reg.id)}
                          className={`px-3 py-1.5 rounded-full text-[12px] font-bold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0F503C] text-white'
                              : 'bg-white text-[#1A1918] gw-shadow-card'
                          }`}
                        >
                          {reg.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-language"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
              className="space-y-3.5"
            >
              <div className="text-center space-y-1">
                <h1 className="text-[25px] font-extrabold tracking-tight text-[#1A1918] leading-tight">
                  Choose Your Study Language
                </h1>
                <p className="text-[13px] text-[#6E6D6B]">
                  {country.flag} {country.name} ({country.authority})
                </p>
              </div>

              {/* Official Mock Test Notice Banner */}
              <div className="p-3.5 rounded-[18px] bg-[#E8F3EE] text-[#0F503C] flex items-start gap-2.5">
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="text-[12px] leading-snug">
                  <p className="font-extrabold">Official Mock Test Language Notice</p>
                  <p className="mt-0.5 text-[#0F503C]/90">
                    You can study theory in any language you prefer, but official{' '}
                    <strong>{country.authority}</strong> mock tests are conducted only in:{' '}
                    <strong>{country.officialExamLanguages.join(', ')}</strong>.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-[22px] gw-shadow-card divide-y divide-[#EFEFED] max-h-[300px] overflow-y-auto no-scrollbar">
                {sortedLanguages.map((lang) => {
                  const selected = state.language === lang.id;
                  const isOfficial = isOfficialExamLanguage(country, lang.id);
                  const isCached = state.downloadedLanguages.includes(lang.id);
                  const packSize = LANGUAGE_PACKS[lang.id]?.sizeLabel ?? '150 KB';
                  return (
                    <button
                      key={lang.id}
                      type="button"
                      onClick={() => void downloadAndSetLanguage(lang.id)}
                      className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#F7F7F5]"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[14.5px] font-bold text-[#1A1918]">
                            {lang.name}
                          </span>
                          <span className="text-[12.5px] text-[#6E6D6B]">
                            ({lang.nativeName})
                          </span>
                        </div>
                        <div className="mt-0.5 flex items-center gap-1.5 flex-wrap">
                          <span
                            className={`inline-block text-[10.5px] font-extrabold px-2 py-0.5 rounded-full ${
                              isOfficial
                                ? 'bg-[#E8F3EE] text-[#0F503C]'
                                : 'bg-[#ECEBE9] text-[#6E6D6B]'
                            }`}
                          >
                            {isOfficial ? 'Official Exam Language' : 'Study Language Only'}
                          </span>
                          <span className="text-[10.5px] font-bold text-[#9E9D9A]">
                            {isCached ? '• Offline ✓' : `• Download ${packSize}`}
                          </span>
                        </div>
                      </div>

                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                          selected ? 'bg-[#0F503C] text-white' : 'bg-[#ECEBE9] text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" strokeWidth={3} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-vehicle"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
              className="space-y-5"
            >
              <div className="text-center space-y-2">
                <h1 className="text-[26px] font-extrabold tracking-tight text-[#1A1918]">
                  Vehicle Category
                </h1>
                <p className="text-[13.5px] text-[#6E6D6B]">
                  Tailored to {country.authority} regulations ({country.flag} {country.name}).
                </p>
              </div>

              <div className="space-y-2.5">
                {VEHICLES.map((v) => {
                  const Icon = v.icon;
                  const active = state.profile.vehicleCategory === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setVehicleCategory(v.id)}
                      className={`w-full px-4 py-3.5 rounded-[18px] bg-white flex items-center justify-between text-left transition-all cursor-pointer border-2 ${
                        active ? 'border-[#1A1918]' : 'border-transparent gw-shadow-card'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-10 h-10 rounded-[12px] flex items-center justify-center ${
                            active ? 'bg-[#0F503C] text-white' : 'bg-[#ECEBE9] text-[#1A1918]'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[15px] font-bold text-[#1A1918]">{v.label}</p>
                          <p className="text-[12px] text-[#6E6D6B]">{v.desc}</p>
                        </div>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          active ? 'border-[#1A1918] bg-[#1A1918]' : 'border-[#D6D5D2]'
                        }`}
                      >
                        {active && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step-profile"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
              className="space-y-4"
            >
              <div className="flex flex-col items-center text-center">
                <LicensePen3D className="w-22 h-22" />
                <h1 className="mt-2 text-[26px] font-extrabold tracking-tight text-[#1A1918]">
                  And who are you?
                </h1>
                <p className="mt-1 text-[13.5px] text-[#6E6D6B]">
                  Personalize your study streak and pass readiness tracker.
                </p>
              </div>

              <div className="bg-white rounded-[20px] gw-shadow-card divide-y divide-[#EFEFED] overflow-hidden">
                <label className="px-4 py-3.5 flex items-center gap-3">
                  <User className="w-4 h-4 text-[#6E6D6B] shrink-0" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full text-[15px] font-semibold text-[#1A1918] placeholder:text-[#9E9D9A] outline-none bg-transparent"
                  />
                </label>
                <label className="px-4 py-3.5 flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#6E6D6B] shrink-0" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full text-[15px] font-semibold text-[#1A1918] placeholder:text-[#9E9D9A] outline-none bg-transparent"
                  />
                </label>
              </div>

              <p className="text-[11px] text-center text-[#9E9D9A] px-2 leading-snug">
                Independent exam preparation tool — not affiliated with or endorsed by{' '}
                {country.authority}.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom CTA */}
      <button
        type="button"
        onClick={() => (step < 4 ? setStep((s) => (s === 1 ? 2 : s === 2 ? 3 : 4)) : finish())}
        className="w-full py-4 rounded-full bg-[#1A1918] text-white text-[15.5px] font-bold active:scale-[0.98] transition-transform cursor-pointer"
      >
        {step < 4 ? 'Continue' : 'Start Learning'}
      </button>
    </div>
  );
}
