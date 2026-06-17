import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import type { SelectedIngredients, BaseTag } from '../types';
import StarField from '../components/StarField';

const BASE_RGB: Record<BaseTag, [number, number, number]> = {
  focus:     [139, 92,  246],
  heal:      [16,  185, 129],
  creative:  [245, 158, 11],
  endurance: [239, 68,  68],
  social:    [236, 72,  153],
};

function rgba([r, g, b]: [number, number, number], a: number) {
  return `rgba(${r},${g},${b},${a})`;
}
function hex([r, g, b]: [number, number, number]) {
  return `#${r.toString(16).padStart(2,'0')}${g.toString(16).padStart(2,'0')}${b.toString(16).padStart(2,'0')}`;
}

export default function Brewing() {
  const navigate = useNavigate();
  const location = useLocation();
  const selected = location.state?.selected as SelectedIngredients | undefined;

  const [flyingIndex, setFlyingIndex] = useState(-1);
  const [glowAlpha, setGlowAlpha] = useState(0.04);
  const [shaking, setShaking] = useState(false);
  const [showBubbles, setShowBubbles] = useState(false);
  const [statusText, setStatusText] = useState('마법사가 주문을 외우는 중...');
  const [isComplete, setIsComplete] = useState(false);

  const rgb = selected ? BASE_RGB[selected.base.tag as BaseTag] : BASE_RGB.focus;
  const glowColor = rgba(rgb, glowAlpha);
  const hexColor = hex(rgb);

  useEffect(() => {
    if (!selected) { navigate('/', { replace: true }); return; }

    const shake = () => {
      setShaking(true);
      setTimeout(() => setShaking(false), 650);
    };

    const timers = [
      // 베이스 투입
      setTimeout(() => {
        setFlyingIndex(0);
        setStatusText(`${selected.base.emoji} ${selected.base.name} 투입!`);
      }, 500),
      setTimeout(() => {
        setFlyingIndex(-1);
        shake();
        setGlowAlpha(0.28);
        setShowBubbles(true);
      }, 1600),

      // 시럽 투입
      setTimeout(() => {
        setFlyingIndex(1);
        setStatusText(`${selected.syrup.emoji} ${selected.syrup.name} 추가!`);
      }, 2700),
      setTimeout(() => {
        setFlyingIndex(-1);
        shake();
        setGlowAlpha(0.58);
      }, 3800),

      // 토핑 마무리
      setTimeout(() => {
        setFlyingIndex(2);
        setStatusText(`${selected.topping.emoji} ${selected.topping.name} 마무리!`);
      }, 4900),
      setTimeout(() => {
        setFlyingIndex(-1);
        shake();
        setGlowAlpha(0.92);
        confetti({
          particleCount: 110,
          spread: 65,
          origin: { x: 0.73, y: 0.52 },
          colors: [hexColor, '#8B5CF6', '#F59E0B', '#EC4899'],
        });
        setTimeout(() => confetti({
          particleCount: 70,
          spread: 45,
          origin: { x: 0.55, y: 0.45 },
          colors: ['#fff', hexColor, '#a78bfa'],
        }), 350);
      }, 6000),

      setTimeout(() => {
        setStatusText('🎉 포션 완성!');
        setIsComplete(true);
      }, 6500),
      setTimeout(() => {
        navigate('/result', { state: { selected }, replace: true });
      }, 7600),
    ];

    return () => timers.forEach(clearTimeout);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!selected) return null;

  const ingredients = [selected.base, selected.syrup, selected.topping];

  return (
    <div className="min-h-screen bg-[#08081A] flex flex-col items-center justify-center relative overflow-hidden">
      <StarField />

      {/* 상단 레이블 */}
      <motion.p
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-violet-400 text-xs tracking-[0.22em] uppercase mb-10 z-10"
      >
        포션 제조실
      </motion.p>

      {/* 메인 스테이지 */}
      <div className="relative w-80 h-52 z-10 mb-8">

        {/* 배경 글로우 (색상 전환) */}
        <div
          className="absolute inset-4 rounded-full"
          style={{
            backgroundColor: glowColor,
            filter: 'blur(50px)',
            transition: 'background-color 0.9s ease',
          }}
        />

        {/* ── 마법사 (왼쪽) ── */}
        <motion.div
          className="absolute left-1 top-1/2 -translate-y-1/2 z-10 select-none"
          animate={{
            y: [0, -10, 0],
            rotate: isComplete ? [0, 18, -18, 10, 0] : [0, 3, -3, 0],
          }}
          transition={{
            y: { repeat: Infinity, duration: 2.6, ease: 'easeInOut' },
            rotate: { repeat: Infinity, duration: isComplete ? 0.45 : 5, ease: 'easeInOut' },
          }}
          style={{ fontSize: 68, filter: 'drop-shadow(0 0 14px rgba(139,92,246,0.55))' }}
        >
          🧙‍♂️
        </motion.div>

        {/* ── 날아가는 재료 ── */}
        <AnimatePresence>
          {flyingIndex >= 0 && flyingIndex < 3 && (
            <motion.div
              key={flyingIndex}
              className="absolute z-20 pointer-events-none select-none"
              style={{ left: '50%', top: '50%', fontSize: 42 }}
              animate={{
                x: [-118, -15, 108],
                y: [8,   -95,  22],
                scale:  [0.8, 1.6, 0.4],
                rotate: [0, 220, 440],
                opacity: [1, 1, 0],
              }}
              transition={{ duration: 1.05, ease: 'easeInOut' }}
            >
              {ingredients[flyingIndex].emoji}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── 솥 (오른쪽) ── */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 z-10 flex flex-col items-center">

          {/* 거품 */}
          <div className="h-12 relative w-24 flex justify-center">
            {showBubbles && ['🫧', '✨', '🫧'].map((b, i) => (
              <motion.span
                key={i}
                className="absolute"
                style={{ fontSize: 20 }}
                animate={{ y: [0, -42], opacity: [0, 1, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.1 + i * 0.3,
                  delay: i * 0.28,
                  ease: 'easeOut',
                }}
              >
                {b}
              </motion.span>
            ))}
          </div>

          {/* 솥 본체 + 흔들림 */}
          <motion.div
            animate={shaking ? {
              scale:  [1, 1.14, 0.9, 1.08, 1],
              rotate: [0, 6, -6, 3, 0],
            } : {}}
            transition={{ duration: 0.55 }}
          >
            <div className="relative">
              {/* 솥 아래 컬러 글로우 */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  backgroundColor: glowColor,
                  filter: 'blur(22px)',
                  transform: 'scale(0.88)',
                  transition: 'background-color 0.9s ease',
                }}
              />
              <span
                className="relative z-10 select-none block"
                style={{
                  fontSize: 76,
                  filter: `drop-shadow(0 0 26px ${glowColor})`,
                  transition: 'filter 0.9s ease',
                }}
              >
                🫕
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 재료 미리보기 (작게) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="flex items-center gap-2 mb-6 z-10"
      >
        {ingredients.map((ing, i) => (
          <motion.div
            key={ing.id}
            initial={{ opacity: 0.3, scale: 0.8 }}
            animate={{
              opacity: flyingIndex === i ? 1 : glowAlpha > 0.1 && i < (flyingIndex === -1 ? 3 : flyingIndex) ? 1 : 0.35,
              scale: flyingIndex === i ? 1.2 : 1,
            }}
            className="flex flex-col items-center"
          >
            <span style={{ fontSize: 22 }}>{ing.emoji}</span>
            <span className="text-gray-600 text-[10px] mt-0.5">{ing.name}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* 상태 텍스트 */}
      <div className="h-10 flex items-center justify-center z-10 px-6">
        <AnimatePresence mode="wait">
          <motion.p
            key={statusText}
            initial={{ opacity: 0, y: 10, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.92 }}
            transition={{ duration: 0.28 }}
            className={`font-bold text-center tracking-tight ${
              isComplete ? 'text-yellow-400 text-xl' : 'text-white text-base'
            }`}
          >
            {statusText}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* 로딩 점 / 완성 스파클 */}
      <div className="mt-5 z-10 h-7 flex items-center justify-center">
        {isComplete ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.4, 1] }}
            transition={{ duration: 0.45 }}
            className="flex gap-2 text-2xl"
          >
            <span>✨</span><span>🌟</span><span>✨</span>
          </motion.div>
        ) : (
          <div className="flex gap-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 bg-violet-500 rounded-full"
                animate={{ scale: [1, 1.7, 1], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 0.9, delay: i * 0.2, repeat: Infinity }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
