import type { BaseTag, SyrupTag, ToppingTag, ColorClasses, PotionStat } from '../types';

export const POTION_NAMES: Record<`${BaseTag}_${SyrupTag}`, string> = {
  focus_boost: '밤샘 집중 MAX 포션',
  focus_amp: '뇌 풀가동 슈퍼 포션',
  focus_soothe: '차분한 딥포커스 포션',
  focus_drive: '목표 달성 집중 포션',
  focus_luck: '오늘은 왠지 집중되는 포션',

  heal_boost: '야근 후 완전회복 포션',
  heal_amp: '번아웃 리셋 MAX 포션',
  heal_soothe: '완전 힐링 풀코스 포션',
  heal_drive: '재충전 드라이브 포션',
  heal_luck: '럭키 회복 포션',

  creative_boost: '야근 중 창의 폭발 포션',
  creative_amp: '아이디어 폭발 포션',
  creative_soothe: '느긋한 영감 포션',
  creative_drive: '창작 드라이브 포션',
  creative_luck: '뮤즈의 축복 포션',

  endurance_boost: '무한 체력 야근 포션',
  endurance_amp: '슈퍼 야근 버티기 포션',
  endurance_soothe: '부드럽게 버티는 포션',
  endurance_drive: '한계 돌파 포션',
  endurance_luck: '황금 체력 포션',

  social_boost: '인싸력 부스터 포션',
  social_amp: '에너지 넘치는 사교 포션',
  social_soothe: '따뜻한 공감 포션',
  social_drive: '인간관계 드라이브 포션',
  social_luck: '오늘의 인연 포션',
};

export const BASE_COLORS: Record<BaseTag, ColorClasses> = {
  focus: {
    gradient: 'from-violet-950 via-purple-900 to-indigo-950',
    border: 'border-violet-500/40',
    shadow: 'shadow-2xl shadow-violet-500/30',
    badge: 'bg-violet-500/20 text-violet-300 border border-violet-500/30',
    statBg: 'bg-violet-900/40',
    text: 'text-violet-400',
  },
  heal: {
    gradient: 'from-emerald-950 via-green-900 to-teal-950',
    border: 'border-emerald-500/40',
    shadow: 'shadow-2xl shadow-emerald-500/30',
    badge: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
    statBg: 'bg-emerald-900/40',
    text: 'text-emerald-400',
  },
  creative: {
    gradient: 'from-amber-950 via-orange-900 to-yellow-950',
    border: 'border-amber-500/40',
    shadow: 'shadow-2xl shadow-amber-500/30',
    badge: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
    statBg: 'bg-amber-900/40',
    text: 'text-amber-400',
  },
  endurance: {
    gradient: 'from-red-950 via-rose-900 to-pink-950',
    border: 'border-red-500/40',
    shadow: 'shadow-2xl shadow-red-500/30',
    badge: 'bg-red-500/20 text-red-300 border border-red-500/30',
    statBg: 'bg-red-900/40',
    text: 'text-red-400',
  },
  social: {
    gradient: 'from-pink-950 via-fuchsia-900 to-purple-950',
    border: 'border-pink-500/40',
    shadow: 'shadow-2xl shadow-pink-500/30',
    badge: 'bg-pink-500/20 text-pink-300 border border-pink-500/30',
    statBg: 'bg-pink-900/40',
    text: 'text-pink-400',
  },
};

export const BASE_EMOJIS: Record<BaseTag, string> = {
  focus: '⚡',
  heal: '🌿',
  creative: '🎨',
  endurance: '💪',
  social: '💕',
};

export const BASE_STATS: Record<BaseTag, PotionStat[]> = {
  focus: [
    { icon: '🎯', label: '집중력', value: '최대 3시간 30분 지속' },
    { icon: '🚫', label: '딴짓 방지', value: '+85%' },
    { icon: '☕', label: '카페인 대체', value: '아메리카노 2잔분' },
  ],
  heal: [
    { icon: '💪', label: '피로 회복', value: '빠른 속도 진행 중' },
    { icon: '😌', label: '마음 여유', value: '+70%' },
    { icon: '🔋', label: '재충전률', value: '99.9% 완료' },
  ],
  creative: [
    { icon: '💡', label: '아이디어 생성', value: '분당 3.7개' },
    { icon: '🎨', label: '창의력 지수', value: 'MAX (한계 초과)' },
    { icon: '✨', label: '영감 지속', value: '2시간 이상' },
  ],
  endurance: [
    { icon: '💪', label: '체력', value: '야근 4시간 추가 가능' },
    { icon: '👁️', label: '각성 유지', value: '+90%' },
    { icon: '🛡️', label: '생존율', value: '99.9%' },
  ],
  social: [
    { icon: '💕', label: '매력 포인트', value: '+50 (기존 대비)' },
    { icon: '🤝', label: '공감 능력', value: '최상' },
    { icon: '💬', label: '대화 지속력', value: '무제한' },
  ],
};

export const BASE_MESSAGES: Record<BaseTag, string[]> = {
  focus: [
    '지금 이 순간, 당신은 집중 기계입니다.',
    '포션 효과 중에는 유튜브 금지. (당신을 위해서입니다)',
    '완성하고 나서 꼭 본인을 칭찬해 주세요.',
  ],
  heal: [
    '오늘 하루 정말 수고했어요. 이제 쉬어도 됩니다.',
    '지친 것도 열심히 살았다는 증거예요.',
    '쉬는 것도 실력입니다. 당당하게 쉬세요.',
  ],
  creative: [
    '오늘은 당신이 천재인 날입니다.',
    '이상한 아이디어도 OK. 다 재료가 되니까요.',
    '아이디어는 쓸 때 써야 해요. 지금 당장 기록하세요.',
  ],
  endurance: [
    '이 포션이 끝나면, 잠시 눈 좀 붙여요!',
    '버티는 당신이 진짜 영웅입니다. (찐으로요)',
    '조금만 더. 끝은 반드시 옵니다.',
  ],
  social: [
    '오늘 당신 주변 누군가가 당신을 좋아합니다. (통계적 사실)',
    '먼저 웃으면 반드시 좋은 일이 생깁니다.',
    '당신은 충분히 사랑받을 자격이 있어요.',
  ],
};

export const TOPPING_BONUS: Record<ToppingTag, string> = {
  emotion: 'P.S. 그 감정, 부끄럽지 않아요.',
  joy: 'P.S. 오늘 한 번은 크게 웃어보세요. 😄',
  magic: 'P.S. 오늘 밤 별을 보면 소원을 빌어보세요.',
  hope: 'P.S. 내일은 오늘보다 조금 더 나을 거예요.',
  random: 'P.S. 치즈를 선택한 당신의 센스, 인정합니다. 🧀',
};
