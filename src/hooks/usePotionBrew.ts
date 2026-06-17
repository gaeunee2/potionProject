import { useMemo } from 'react';
import type { SelectedIngredients, Potion, BaseTag, SyrupTag, ToppingTag } from '../types';
import {
  POTION_NAMES,
  BASE_COLORS,
  BASE_EMOJIS,
  BASE_STATS,
  BASE_MESSAGES,
  TOPPING_BONUS,
} from '../data/potions';

export function usePotionBrew(selected: SelectedIngredients): Potion {
  return useMemo(() => {
    const baseTag = selected.base.tag as BaseTag;
    const syrupTag = selected.syrup.tag as SyrupTag;
    const toppingTag = selected.topping.tag as ToppingTag;

    const nameKey = `${baseTag}_${syrupTag}` as `${BaseTag}_${SyrupTag}`;
    const messagePool = BASE_MESSAGES[baseTag];
    const messageIndex = Math.floor(Math.random() * messagePool.length);

    return {
      name: POTION_NAMES[nameKey],
      colorClasses: BASE_COLORS[baseTag],
      emoji: BASE_EMOJIS[baseTag],
      stats: BASE_STATS[baseTag],
      message: messagePool[messageIndex],
      bonus: TOPPING_BONUS[toppingTag],
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected.base.id, selected.syrup.id, selected.topping.id]);
}
