import { motion } from 'framer-motion';
import type { Ingredient } from '../types';

interface Props {
  ingredient: Ingredient;
  isSelected: boolean;
  onClick: () => void;
}

export default function IngredientCard({ ingredient, isSelected, onClick }: Props) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={`relative w-full p-4 rounded-2xl border-2 flex flex-col items-center gap-2 text-center transition-all cursor-pointer ${
        isSelected
          ? 'bg-violet-600/20 border-violet-500 shadow-lg shadow-violet-500/20'
          : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
      }`}
    >
      <span className="text-4xl leading-none">{ingredient.emoji}</span>
      <div>
        <p className={`font-bold text-sm ${isSelected ? 'text-violet-300' : 'text-white'}`}>
          {ingredient.name}
        </p>
        <p className="text-gray-500 text-xs mt-0.5 leading-snug">{ingredient.description}</p>
      </div>

      {isSelected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-2 right-2 w-5 h-5 bg-violet-500 rounded-full flex items-center justify-center"
        >
          <span className="text-xs text-white font-bold">✓</span>
        </motion.div>
      )}
    </motion.button>
  );
}
