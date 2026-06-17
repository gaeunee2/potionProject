export type IngredientCategory = 'base' | 'syrup' | 'topping';
export type BaseTag = 'focus' | 'heal' | 'creative' | 'endurance' | 'social';
export type SyrupTag = 'boost' | 'amp' | 'soothe' | 'drive' | 'luck';
export type ToppingTag = 'emotion' | 'joy' | 'magic' | 'hope' | 'random';

export interface Ingredient {
  id: string;
  name: string;
  emoji: string;
  description: string;
  category: IngredientCategory;
  tag: BaseTag | SyrupTag | ToppingTag;
}

export interface PotionStat {
  icon: string;
  label: string;
  value: string;
}

export interface ColorClasses {
  gradient: string;
  border: string;
  shadow: string;
  badge: string;
  statBg: string;
  text: string;
}

export interface Potion {
  name: string;
  colorClasses: ColorClasses;
  emoji: string;
  stats: PotionStat[];
  message: string;
  bonus: string;
}

export interface SelectedIngredients {
  base: Ingredient;
  syrup: Ingredient;
  topping: Ingredient;
}
