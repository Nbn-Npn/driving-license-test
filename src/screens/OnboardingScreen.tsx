import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Bike, Bus, Car, Check, Mail, Truck, User } from 'lucide-react';
import { useState } from 'react';
import { COUNTRY_LIST } from '../data/countries';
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
  const { state, country, setCountry, setVehicleCategory, updateProfile, showToast } = useAppStore();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState(state.profile.name);
  const [email, setEmail] = useState(state.profile.email);

  const finish = () => {
    updateProfile({
      name: name.trim() || 'Vlad',
      email: email.trim() || 'vlad@greenway.app',
      onboardingDone: true,
    });
    showToast(`Welcome to GreenWay ${country.flag}!`, 'success');
    onDone();
  };

  return (
    <div className="min-h-full flex flex-col justify-between px-5 pt-4 pb-7 bg-[#F7F7F5]">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
            className="w-10 h-10 rounded-full bg-white gw-shadow-card flex items-center justify-center text-[#1A1918] active:scale-95 transition-transform cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        ) : (
          <div className="flex items-center gap-2 min-w-0">
            <GreenWayLogo className="w-8 h-8 shrink-0" />
            <span className="text-[13.5px] font-extrabold tracking-tight text-[#1A1918] truncate">
              Driving License Test - {country.name}
            </span>
          </div>
        )}

        {/* Step dots */}
        <div className="flex items-center gap-1.5">
          {[1, 2, 3].map((idx) => (
            <span
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                step === idx ? 'w-6 bg-[#0F503C]' : 'w-1.5 bg-[#D6D5D2]'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={finish}
          className="px-3.5 py-1.5 rounded-full bg-[#ECEBE9] text-[13px] font-semibold text-[#1A1918] active:scale-95 transition-transform cursor-pointer"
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
              className="space-y-5"
            >
              <div className="text-center space-y-2">
                <h1 className="text-[28px] font-extrabold tracking-tight text-[#1A1918] leading-tight">
                  Where are you taking your test?
                </h1>
                <p className="text-[14px] text-[#6E6D6B]">
                  Road signs, speed units, and exam rules adapt automatically.
                </p>
              </div>

              <div className="bg-white rounded-[22px] gw-shadow-card divide-y divide-[#EFEFED] overflow-hidden">
                {COUNTRY_LIST.map((item) => {
                  const selected = state.countryCode === item.code;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setCountry(item.code)}
                      className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#F7F7F5]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-[22px] leading-none">{item.flag}</span>
                        <div>
                          <p className="text-[14.5px] font-bold text-[#1A1918]">{item.name}</p>
                          <p className="text-[11.5px] text-[#6E6D6B]">
                            {item.authority} • {item.examQuestions}Q • {item.speedUnit}
                          </p>
                        </div>
                      </div>
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center ${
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
              key="step-vehicle"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
              className="space-y-5"
            >
              <div className="text-center space-y-2">
                <h1 className="text-[28px] font-extrabold tracking-tight text-[#1A1918]">
                  Vehicle Category
                </h1>
                <p className="text-[14px] text-[#6E6D6B]">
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

          {step === 3 && (
            <motion.div
              key="step-profile"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
              className="space-y-5"
            >
              <div className="flex flex-col items-center text-center">
                <LicensePen3D className="w-24 h-24" />
                <h1 className="mt-2 text-[28px] font-extrabold tracking-tight text-[#1A1918]">
                  And who are you?
                </h1>
                <p className="mt-1 text-[14px] text-[#6E6D6B]">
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
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom CTA */}
      <button
        type="button"
        onClick={() => (step < 3 ? setStep((s) => (s === 1 ? 2 : 3)) : finish())}
        className="w-full py-4 rounded-full bg-[#1A1918] text-white text-[15.5px] font-bold active:scale-[0.98] transition-transform cursor-pointer"
      >
        {step < 3 ? 'Continue' : 'Start Learning'}
      </button>
    </div>
  );
}
