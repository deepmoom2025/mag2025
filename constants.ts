import { Letter, Sticker, DailyChallenge, AnimalSound } from "./types";

export const ARABIC_ALPHABET: Letter[] = [
  { char: 'أ', name: 'ألف', emoji: '🦁' },
  { char: 'ب', name: 'باء', emoji: '🦆' },
  { char: 'ت', name: 'تاء', emoji: '🍎' },
  { char: 'ث', name: 'ثاء', emoji: '🦊' },
  { char: 'ج', name: 'جيم', emoji: '🐪' },
  { char: 'ح', name: 'حاء', emoji: '🐴' },
  { char: 'خ', name: 'خاء', emoji: '🐑' },
  { char: 'د', name: 'دال', emoji: '🐻' },
  { char: 'ذ', name: 'ذال', emoji: '🌽' },
  { char: 'ر', name: 'راء', emoji: '🪶' },
  { char: 'ز', name: 'زاي', emoji: '🦒' },
  { char: 'س', name: 'سين', emoji: '🐠' },
  { char: 'ش', name: 'شين', emoji: '☀️' },
  { char: 'ص', name: 'صاد', emoji: '🦅' },
  { char: 'ض', name: 'ضاد', emoji: '🐸' },
  { char: 'ط', name: 'طاء', emoji: '✈️' },
  { char: 'ظ', name: 'ظاء', emoji: '✉️' },
  { char: 'ع', name: 'عين', emoji: '🍇' },
  { char: 'غ', name: 'غين', emoji: '☁️' },
  { char: 'ف', name: 'فاء', emoji: '🐘' },
  { char: 'ق', name: 'قاف', emoji: '🐒' },
  { char: 'ك', name: 'كاف', emoji: '🐶' },
  { char: 'ل', name: 'لام', emoji: '🍋' },
  { char: 'م', name: 'ميم', emoji: '🍌' },
  { char: 'ن', name: 'نون', emoji: '⭐' },
  { char: 'هـ', name: 'هاء', emoji: '🎁' },
  { char: 'و', name: 'واو', emoji: '🌹' },
  { char: 'ي', name: 'ياء', emoji: '🦋' },
];

export const NUMBERS_DATA = [
    { num: 1, name: 'واحد', emoji: '🍎' },
    { num: 2, name: 'اثنان', emoji: '🍊🍊' },
    { num: 3, name: 'ثلاثة', emoji: '🍋🍋🍋' },
    { num: 4, name: 'أربعة', emoji: '🍓🍓🍓🍓' },
    { num: 5, name: 'خمسة', emoji: '🍌🍌🍌🍌🍌' },
    { num: 6, 'name': 'ستة', emoji: '🥝🥝🥝🥝🥝🥝' },
    { num: 7, name: 'سبعة', emoji: '🍇🍇🍇🍇🍇🍇🍇' },
    { num: 8, name: 'ثمانية', emoji: '🥥🥥🥥🥥🥥🥥🥥🥥' },
    { num: 9, name: 'تسعة', emoji: '🍒🍒🍒🍒🍒🍒🍒🍒🍒' },
    { num: 10, name: 'عشرة', emoji: '🍍🍍🍍🍍🍍🍍🍍🍍🍍🍍' },
];

export const SCIENCE_ITEMS = [
    { name: 'قطة', emoji: '🐈', isLiving: true },
    { name: 'شجرة', emoji: '🌳', isLiving: true },
    { name: 'سيارة', emoji: '🚗', isLiving: false },
    { name: 'طفل', emoji: '👶', isLiving: true },
    { name: 'كرسي', emoji: '🪑', isLiving: false },
    { name: 'سمكة', emoji: '🐟', isLiving: true },
    { name: 'كتاب', emoji: '📖', isLiving: false },
    { name: 'وردة', emoji: '🌹', isLiving: true },
];

export const HAND_WASHING_STEPS = [
    { emoji: '🚰', text: 'أولاً، نفتح صنبور الماء ونبلل أيدينا.' },
    { emoji: '🧼', text: 'ثانياً، نضع الصابون على أيدينا.' },
    { emoji: '👏', text: 'ثالثاً، نفرك أيدينا جيداً لمدة 20 ثانية.' },
    { emoji: '🙏', text: 'لا ننسى أن نفرك بين الأصابع.' },
    { emoji: '💦', text: 'رابعاً، نغسل أيدينا بالماء جيداً.' },
    { emoji: '✨', text: 'أخيراً، نجفف أيدينا بالمنشفة.' },
];

export const HEALTHY_FOOD_ITEMS = [
    { name: 'تفاحة', emoji: '🍎', isHealthy: true },
    { name: 'بروكلي', emoji: '🥦', isHealthy: true },
    { name: 'دونات', emoji: '🍩', isHealthy: false },
    { name: 'جزرة', emoji: '🥕', isHealthy: true },
    { name: 'بطاطا مقلية', emoji: '🍟', isHealthy: false },
    { name: 'موز', emoji: '🍌', isHealthy: true },
    { name: 'حلوى', emoji: '🍭', isHealthy: false },
    { name: 'حليب', emoji: '🥛', isHealthy: true },
];

export const ANIMAL_SOUNDS_DATA: AnimalSound[] = [
    { id: 'lion', name: 'أسد', emoji: '🦁', soundUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/23/Lion_roaring.ogg' },
    { id: 'cat', name: 'قطة', emoji: '🐈', soundUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/b2/Meow.ogg' },
    { id: 'cow', name: 'بقرة', emoji: '🐄', soundUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/04/Cow_moo.ogg' },
    { id: 'dog', name: 'كلب', emoji: '🐕', soundUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Dog_barking.ogg' },
    { id: 'bird', name: 'عصفور', emoji: '🐦', soundUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/e4/Sound_of_a_bird.ogg' },
    { id: 'duck', name: 'بطة', emoji: '🦆', soundUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Quack.ogg' },
    { id: 'sheep', name: 'خروف', emoji: '🐑', soundUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d3/Sheep_baaing.ogg' },
    { id: 'horse', name: 'حصان', emoji: '🐎', soundUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/df/Horse_whinny.ogg' },
];

export const STICKERS: Sticker[] = [
    { id: 'star', name: 'نجمة لامعة', emoji: '🌟' },
    { id: 'rocket', name: 'صاروخ فضائي', emoji: '🚀' },
    { id: 'dino', name: 'ديناصور لطيف', emoji: '🦖' },
    { id: 'unicorn', name: 'وحيد القرن', emoji: '🦄' },
    { id: 'robot', name: 'روبوت ذكي', emoji: '🤖' },
    { id: 'lion', name: 'أسد شجاع', emoji: '🦁' },
    { id: 'car', name: 'سيارة سباق', emoji: '🏎️' },
    { id: 'rainbow', name: 'قوس قزح', emoji: '🌈' },
    { id: 'butterfly', name: 'فراشة ملونة', emoji: '🦋' },
    { id: 'icecream', name: 'آيس كريم', emoji: '🍦' },
    { id: 'football', name: 'كرة قدم', emoji: '⚽' },
    { id: 'cat', name: 'قطة سعيدة', emoji: '😺' },
    { id: 'gem_stone', name: 'جوهرة التحدي', emoji: '💎', isRare: true },
];

export const AVATARS = ['😊', '🥳', '😎', '🥰', '🤠', '😇', '🥸', '🤓', '🤩', '🤗', '😂', '😜', '😇', '😍', '🤔', '🤪', '😬', '🙄'];

export const THEMES: Record<string, {id: string; name: string; class: string}> = {
  default: { id: 'default', name: 'افتراضي', class: 'theme-default' },
  forest: { id: 'forest', name: 'غابة', class: 'theme-forest' },
  ocean: { id: 'ocean', name: 'محيط', class: 'theme-ocean' },
};

export const DAILY_CHALLENGES_LIST: Omit<DailyChallenge, 'progress' | 'completed'>[] = [
  { id: 'math_3', description: 'حل 3 مسائل في الجمع والطرح', type: 'math', target: 3 },
  { id: 'arabic_2', description: 'كوّن كلمتين في لعبة تكوين الكلمات', type: 'arabic', target: 2 },
  { id: 'science_4', description: 'صنف 4 أشياء في العلوم', type: 'science', target: 4 },
  { id: 'enrichment_5', description: 'طابق 5 أزواج في لعبة الذاكرة', type: 'enrichment', target: 5 },
];

export const WORLD_ITEM_CATEGORIES: Record<string, string> = {
    nature: 'طبيعة',
    buildings: 'مباني',
    animals: 'حيوانات',
    characters: 'شخصيات',
    sky: 'سماء'
};

export const WORLD_ITEMS: Record<string, { id: string; emoji: string; }[]> = {
  nature: [
    { id: 'tree1', emoji: '🌳' },
    { id: 'tree2', emoji: '🌲' },
    { id: 'flower1', emoji: '🌸' },
    { id: 'flower2', emoji: '🌻' },
    { id: 'flower3', emoji: '🌷' },
    { id: 'mushroom', emoji: '🍄' },
  ],
  buildings: [
    { id: 'house', emoji: '🏠' },
    { id: 'castle', emoji: '🏰' },
    { id: 'tent', emoji: '⛺' },
    { id: 'factory', emoji: '🏭' },
  ],
  animals: [
    { id: 'cat', emoji: '🐈' },
    { id: 'dog', emoji: '🐕' },
    { id: 'bird', emoji: '🐦' },
    { id: 'butterfly', emoji: '🦋' },
    { id: 'rabbit', emoji: '🐇' },
    { id: 'ladybug', emoji: '🐞' },
  ],
  characters: [
    { id: 'child', emoji: '🧑' },
    { id: 'woman', emoji: '👩' },
    { id: 'doctor', emoji: '👨‍⚕️' },
    { id: 'police', emoji: '👮' },
  ],
  sky: [
    { id: 'sun', emoji: '☀️' },
    { id: 'cloud', emoji: '☁️' },
    { id: 'rainbow', emoji: '🌈' },
    { id: 'star', emoji: '⭐' },
    { id: 'moon', emoji: '🌙' },
    { id: 'rocket', emoji: '🚀' },
  ]
};