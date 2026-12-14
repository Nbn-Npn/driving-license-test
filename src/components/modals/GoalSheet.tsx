import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { BottomSheet } from '../ui/BottomSheet';

export function GoalSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { state, setDailyGoal, showToast } = useAppStore();
  const [draft, setDraft] = useState(state.dailyGoal);

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Daily Study Goal"
      subtitle="Choose how many questions you aim to complete each day"
    >
      <div className="space-y-5 pt-2">
        <div className="bg-white rounded-[22px] p-6 gw-shadow-card flex items-center justify-between">
          <button
            type="button"
            onClick={() => setDraft((g) => Math.max(5, g - 5))}
            className="w-12 h-12 rounded-full bg-[#ECEBE9] flex items-center justify-center text-[#1A1918] active:scale-95 transition-transform cursor-pointer"
          >
            <Minus className="w-5 h-5" />
          </button>

          <div className="text-center">
            <span className="text-[42px] font-extrabold text-[#1A1918] tabular-nums leading-none">
              {draft}
            </span>
            <p className="text-[12.5px] font-semibold text-[#6E6D6B] mt-1">
              questions / day
            </p>
          </div>

          <button
            type="button"
            onClick={() => setDraft((g) => Math.min(50, g + 5))}
            className="w-12 h-12 rounded-full bg-[#ECEBE9] flex items-center justify-center text-[#1A1918] active:scale-95 transition-transform cursor-pointer"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setDailyGoal(draft);
            showToast(`Daily goal updated to ${draft} questions`, 'success');
            onClose();
          }}
          className="w-full py-3.5 rounded-full bg-[#1A1918] text-white text-[15px] font-bold active:scale-[0.98] transition-transform cursor-pointer"
        >
          Save Daily Goal
        </button>
      </div>
    </BottomSheet>
  );
}
