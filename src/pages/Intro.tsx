import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import StarField from '../components/StarField';

export default function Intro() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#08081A] flex flex-col items-center justify-center relative overflow-hidden px-4">
      <StarField />

      {/* 배경 오브 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-violet-700/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-indigo-700/8 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="flex flex-col items-center gap-8 text-center z-10"
      >
        {/* 마법사 + 플라스크 */}
        <div className="flex items-end gap-2">
          <motion.span
            animate={{ y: [0, -8, 0], rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
            className="text-5xl select-none"
            style={{ filter: 'drop-shadow(0 0 10px rgba(139,92,246,0.4))' }}
          >
            🧙‍♂️
          </motion.span>

          <motion.span
            animate={{
              scale: [1, 1.07, 1],
              filter: [
                'drop-shadow(0 0 16px rgba(139,92,246,0.5))',
                'drop-shadow(0 0 34px rgba(139,92,246,0.9))',
                'drop-shadow(0 0 16px rgba(139,92,246,0.5))',
              ],
            }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-8xl select-none"
          >
            🧪
          </motion.span>

          <motion.span
            animate={{ y: [0, -6, 0], rotate: [0, -4, 4, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 0.5 }}
            className="text-4xl select-none"
            style={{ filter: 'drop-shadow(0 0 8px rgba(236,72,153,0.4))' }}
          >
            🔮
          </motion.span>
        </div>

        {/* 타이틀 */}
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-violet-400 text-xs font-semibold tracking-[0.25em] uppercase mb-3"
          >
            현대인 수명 단축 방지 서비스
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-6xl font-black tracking-tight"
            style={{
              background: 'linear-gradient(135deg, #c4b5fd 0%, #a78bfa 40%, #818cf8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            포션 제조실
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-4 text-gray-400 text-base leading-relaxed"
          >
            당신의 상태에 맞는 맞춤형 마법 포션을
            <br />
            마법사와 함께 지금 바로 제조해 드립니다
          </motion.p>
        </div>

        {/* CTA 버튼 */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => navigate('/brew')}
            className="px-9 py-4 text-white font-bold text-lg rounded-2xl transition-all"
            style={{
              background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
              boxShadow: '0 0 30px rgba(124,58,237,0.45), 0 4px 20px rgba(0,0,0,0.4)',
            }}
          >
            포션 제조 시작하기 ✨
          </motion.button>
        </motion.div>

        {/* 단계 미리보기 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex items-center gap-4"
        >
          {[
            { emoji: '🧫', label: '베이스' },
            { emoji: '🍶', label: '시럽' },
            { emoji: '✨', label: '토핑' },
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="flex flex-col items-center gap-1">
                <span className="text-2xl">{step.emoji}</span>
                <span className="text-gray-600 text-xs">{step.label}</span>
              </div>
              {i < 2 && <span className="text-gray-700">→</span>}
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
