import { useRef, useState, useCallback, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import html2canvas from 'html2canvas';
import confetti from 'canvas-confetti';
import type { SelectedIngredients, BaseTag } from '../types';
import { usePotionBrew } from '../hooks/usePotionBrew';
import StarField from '../components/StarField';

const BASE_CONFETTI_COLORS: Record<BaseTag, string[]> = {
  focus:     ['#8B5CF6', '#A78BFA', '#7C3AED'],
  heal:      ['#10B981', '#34D399', '#059669'],
  creative:  ['#F59E0B', '#FCD34D', '#D97706'],
  endurance: ['#EF4444', '#F87171', '#DC2626'],
  social:    ['#EC4899', '#F472B6', '#DB2777'],
};

export default function Result() {
  const navigate = useNavigate();
  const location = useLocation();
  const selected = location.state?.selected as SelectedIngredients | undefined;

  useEffect(() => {
    if (!selected) navigate('/', { replace: true });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!selected) return null;
  return <ResultContent selected={selected} />;
}

function ResultContent({ selected }: { selected: SelectedIngredients }) {
  const navigate = useNavigate();
  const cardRef = useRef<HTMLDivElement>(null);
  const [toast, setToast] = useState('');
  const potion = usePotionBrew(selected);
  const { colorClasses } = potion;

  // 입장 confetti
  useEffect(() => {
    const colors = BASE_CONFETTI_COLORS[selected.base.tag as BaseTag];
    setTimeout(() => {
      confetti({ particleCount: 45, spread: 55, origin: { x: 0.5, y: 0.25 }, colors });
    }, 400);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2200);
  };

  const handleShare = useCallback(async () => {
    const text = `🧪 내가 만든 포션: "${potion.name}"\n\n포션 제조실에서 나만의 포션을 만들어보세요!`;
    if (navigator.share) {
      try { await navigator.share({ title: '포션 제조실', text }); }
      catch { /* cancelled */ }
    } else {
      await navigator.clipboard.writeText(text);
      showToast('클립보드에 복사했어요 📋');
    }
  }, [potion.name]);

  const handleSave = useCallback(async () => {
    if (!cardRef.current) return;
    try {
      const canvas = await html2canvas(cardRef.current, { backgroundColor: null, scale: 2, useCORS: true });
      const link = document.createElement('a');
      link.download = `${potion.name}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast('포션 카드 저장 완료! 🎉');
    } catch {
      showToast('저장에 실패했어요 😢');
    }
  }, [potion.name]);

  return (
    <div className="min-h-screen bg-[#08081A] flex flex-col items-center justify-center p-5 pb-8 relative overflow-hidden">
      <StarField />

      {/* 토스트 */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-white/12 backdrop-blur-md px-5 py-2.5 rounded-full text-white text-sm font-medium border border-white/20"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 포션 카드 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.82, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.55, type: 'spring', bounce: 0.28 }}
        className="w-full max-w-sm z-10"
      >
        <div
          ref={cardRef}
          className={`bg-gradient-to-br ${colorClasses.gradient} rounded-3xl border ${colorClasses.border} ${colorClasses.shadow} overflow-hidden`}
        >
          {/* 헤더 */}
          <div className="px-6 pt-6 pb-3 text-center">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
              className="text-7xl mb-4 leading-none select-none"
              style={{ filter: 'drop-shadow(0 0 18px rgba(255,255,255,0.25))' }}
            >
              {potion.emoji}
            </motion.div>

            <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 ${colorClasses.badge}`}>
              ✨ 특별 조합 포션
            </span>

            <h1 className="text-xl font-black text-white leading-tight mb-2 tracking-tight">
              {potion.name}
            </h1>

            <p className="text-white/40 text-xs">
              {selected.base.emoji} {selected.base.name}&nbsp;+&nbsp;
              {selected.syrup.emoji} {selected.syrup.name}&nbsp;+&nbsp;
              {selected.topping.emoji} {selected.topping.name}
            </p>
          </div>

          {/* 능력치 */}
          <div className="px-4 pb-3 space-y-1.5">
            {potion.stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.1 }}
                className={`flex justify-between items-center px-3 py-2 rounded-xl ${colorClasses.statBg}`}
              >
                <span className="text-white/70 text-sm flex items-center gap-2">
                  <span>{stat.icon}</span>
                  <span>{stat.label}</span>
                </span>
                <span className="text-white font-bold text-sm">{stat.value}</span>
              </motion.div>
            ))}
          </div>

          {/* 메시지 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="mx-4 mb-5 p-4 bg-black/20 rounded-2xl border border-white/10"
          >
            <p className="text-white/90 text-sm text-center leading-relaxed">
              💬 &ldquo;{potion.message}&rdquo;
            </p>
            <p className="text-white/45 text-xs text-center mt-2">{potion.bonus}</p>
          </motion.div>
        </div>
      </motion.div>

      {/* 액션 버튼 */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="w-full max-w-sm mt-4 space-y-2.5 z-10"
      >
        <div className="flex gap-2.5">
          <button
            onClick={handleSave}
            className="flex-1 py-3.5 bg-white/8 hover:bg-white/12 border border-white/15 text-white rounded-xl font-semibold text-sm transition-all"
          >
            📸 저장하기
          </button>
          <button
            onClick={handleShare}
            className="flex-1 py-3.5 bg-white/8 hover:bg-white/12 border border-white/15 text-white rounded-xl font-semibold text-sm transition-all"
          >
            🔗 공유하기
          </button>
        </div>

        <button
          onClick={() => navigate('/brew')}
          className="w-full py-4 text-white font-bold rounded-xl transition-all"
          style={{ background: 'linear-gradient(135deg, #7c3aed, #6d28d9)', boxShadow: '0 0 20px rgba(124,58,237,0.35)' }}
        >
          🔄 다시 제조하기
        </button>

        <button
          onClick={() => navigate('/')}
          className="w-full py-2.5 text-gray-600 hover:text-gray-400 text-sm transition-colors"
        >
          처음으로 돌아가기
        </button>
      </motion.div>
    </div>
  );
}
