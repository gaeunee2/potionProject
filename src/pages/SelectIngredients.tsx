import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import type { Ingredient, SelectedIngredients } from '../types';
import { getByCategory } from '../data/ingredients';
import IngredientCard from '../components/IngredientCard';
import StarField from '../components/StarField';

type StepKey = 'base' | 'syrup' | 'topping';

const STEPS: { key: StepKey; title: string; subtitle: string; icon: string }[] = [
  { key: 'base',    title: '오늘의 나는?',   subtitle: '현재 상태를 가장 잘 표현하는 베이스를 고르세요', icon: '🧫' },
  { key: 'syrup',   title: '필요한 효과는?', subtitle: '어떤 마법 시럽을 더하고 싶나요',                 icon: '🍶' },
  { key: 'topping', title: '마지막 한 방!',  subtitle: '특별한 토핑으로 포션을 완성하세요',             icon: '✨' },
];

const WIZARD_MOOD = ['음... 🤔', '오호! 🤩', '완벽해! 🎉'];

export default function SelectIngredients() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<Partial<SelectedIngredients>>({});

  const currentStep = STEPS[step];
  const currentIngredients = useMemo(
    () => getByCategory(currentStep.key),
    [currentStep.key],
  );
  const currentSelected = selected[currentStep.key];
  const selectedCount = Object.keys(selected).length;

  const handleSelect = (ingredient: Ingredient) => {
    setSelected((prev) => ({ ...prev, [currentStep.key]: ingredient }));
  };

  const handleNext = () => {
    if (step < 2) setStep((s) => s + 1);
    else navigate('/brewing', { state: { selected: selected as SelectedIngredients } });
  };

  const handleBack = () => {
    if (step > 0) setStep((s) => s - 1);
    else navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#08081A] flex flex-col relative">
      <StarField />

      {/* 헤더 */}
      <div className="relative z-10 p-5 pb-0">
        <button
          onClick={handleBack}
          className="text-gray-500 hover:text-gray-300 transition-colors mb-4 flex items-center gap-1.5 text-sm"
        >
          ← 뒤로
        </button>

        {/* 마법사 + 단계 표시 */}
        <div className="flex items-center gap-3 mb-5">
          <motion.span
            className="text-3xl select-none"
            animate={{
              y: [0, -6, 0],
              rotate: selectedCount === 3 ? [0, 12, -12, 8, 0] : [0, 2, -2, 0],
            }}
            transition={{
              y: { repeat: Infinity, duration: 2.5, ease: 'easeInOut' },
              rotate: { repeat: Infinity, duration: selectedCount === 3 ? 0.5 : 4 },
            }}
            style={{ filter: 'drop-shadow(0 0 8px rgba(139,92,246,0.5))' }}
          >
            🧙‍♂️
          </motion.span>

          <div className="flex-1">
            {/* 진행 바 */}
            <div className="flex gap-1.5 mb-1.5">
              {STEPS.map((_, i) => (
                <div
                  key={i}
                  className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                    i < step ? 'bg-violet-500' : i === step ? 'bg-violet-400' : 'bg-white/10'
                  }`}
                />
              ))}
            </div>
            <p className="text-violet-400 text-xs">
              {WIZARD_MOOD[Math.min(selectedCount, 2)]} &nbsp;Step {step + 1} / 3
            </p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xl">{currentStep.icon}</span>
              <h2 className="text-2xl font-black text-white tracking-tight">{currentStep.title}</h2>
            </div>
            <p className="text-gray-500 text-sm">{currentStep.subtitle}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 재료 카드 */}
      <div className="relative z-10 flex-1 p-5 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-2 gap-3"
          >
            {currentIngredients.map((ingredient, i) => (
              <motion.div
                key={ingredient.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <IngredientCard
                  ingredient={ingredient}
                  isSelected={currentSelected?.id === ingredient.id}
                  onClick={() => handleSelect(ingredient)}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 하단 고정 바 */}
      <div className="relative z-10 sticky bottom-0 bg-[#08081A]/95 backdrop-blur-sm border-t border-white/8 p-4">
        {/* 선택 재료 미리보기 */}
        <div className="flex items-center gap-2 mb-3">
          {STEPS.map((s, i) => {
            const sel = selected[s.key];
            return (
              <div
                key={i}
                className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs transition-all ${
                  sel
                    ? 'bg-violet-500/15 border border-violet-500/30 text-white'
                    : 'bg-white/5 border border-white/8 text-gray-600'
                }`}
              >
                {sel ? (
                  <>
                    <span>{sel.emoji}</span>
                    <span className="truncate font-semibold">{sel.name}</span>
                  </>
                ) : (
                  <span className="text-gray-700">{s.icon}</span>
                )}
              </div>
            );
          })}
        </div>

        <motion.button
          whileTap={currentSelected ? { scale: 0.97 } : {}}
          onClick={handleNext}
          disabled={!currentSelected}
          className={`w-full py-4 rounded-xl font-bold text-base transition-all ${
            currentSelected
              ? 'text-white'
              : 'bg-white/8 text-gray-600 cursor-not-allowed'
          }`}
          style={currentSelected ? {
            background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
            boxShadow: '0 0 20px rgba(124,58,237,0.35)',
          } : {}}
        >
          {step < 2 ? '다음 단계 →' : '🧪 포션 제조 시작!'}
        </motion.button>
      </div>
    </div>
  );
}
