import type { Ingredient } from '../types';

export const ingredients: Ingredient[] = [
  // 베이스
  { id: 'focus', name: '정신 번쩍', emoji: '⚡', description: '지금 당장 깨어나야 할 때', category: 'base', tag: 'focus' },
  { id: 'heal', name: '힐링 모드', emoji: '🌿', description: '지쳐버린 나를 위한 휴식', category: 'base', tag: 'heal' },
  { id: 'creative', name: '창의력 폭발', emoji: '🎨', description: '아이디어가 필요한 그 순간', category: 'base', tag: 'creative' },
  { id: 'endurance', name: '야근 극복', emoji: '🏋️', description: '오늘도 살아남아야 해', category: 'base', tag: 'endurance' },
  { id: 'social', name: '사랑받고 싶어', emoji: '💕', description: '외롭고 허전한 마음', category: 'base', tag: 'social' },

  // 시럽
  { id: 'boost', name: '야근 수당', emoji: '💰', description: '힘든 만큼 보상이 필요해', category: 'syrup', tag: 'boost' },
  { id: 'amp', name: '카페인 더블', emoji: '☕', description: '각성 레벨 두 배로', category: 'syrup', tag: 'amp' },
  { id: 'soothe', name: '위로 한 스푼', emoji: '🤗', description: '따뜻한 한 마디가 필요할 때', category: 'syrup', tag: 'soothe' },
  { id: 'drive', name: '동기 부여', emoji: '🚀', description: '한 번만 더 해보자', category: 'syrup', tag: 'drive' },
  { id: 'luck', name: '행운의 꿀', emoji: '🍀', description: '오늘 뭔가 잘 풀릴 것 같아', category: 'syrup', tag: 'luck' },

  // 토핑
  { id: 'emotion', name: '눈물 한 방울', emoji: '😢', description: '그 감정도 포션의 재료가 돼', category: 'topping', tag: 'emotion' },
  { id: 'joy', name: '웃음 한 줌', emoji: '😂', description: 'B급 유머 한 줌 추가', category: 'topping', tag: 'joy' },
  { id: 'stardust', name: '별가루', emoji: '✨', description: '마법 같은 효과를 위해', category: 'topping', tag: 'magic' },
  { id: 'hope', name: '희망 알갱이', emoji: '🌟', description: '작지만 빛나는 가능성', category: 'topping', tag: 'hope' },
  { id: 'cheese', name: '치즈 한 조각', emoji: '🧀', description: '이유는 모르지만 맛있어서', category: 'topping', tag: 'random' },
];

export const getByCategory = (category: Ingredient['category']) =>
  ingredients.filter((i) => i.category === category);
