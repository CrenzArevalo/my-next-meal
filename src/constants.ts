import { Sun, Utensils, Cookie, Coffee, Dumbbell, Flame } from 'lucide-react';
import type { CategoryId, CategoryMeta, NeonPalette } from './types';

export const STORAGE_KEY_LOGS = 'nekolog_activity_logs_v2';
export const STORAGE_KEY_THEME = 'nekolog_theme_preference_v2';
export const STORAGE_KEY_TARGET = 'nekolog_fasting_target_v2';
export const STORAGE_KEY_CLOCK_MODE = 'nekolog_clock_military_v2';
export const STORAGE_KEY_DIARIES = 'nekolog_daily_diaries_v1';
export const STORAGE_KEY_NOTEPAD_NEON = 'nekolog_notepad_neon_idx_v1';

export const NOTEPAD_NEON_THEMES: NeonPalette[] = [
  {
    name: 'Neon Pink',
    hex: '#FF10F0',
    rgb: '255, 16, 240',
    buttonText: '#FFFFFF',
    darkBg: 'rgba(23, 11, 30, 0.94)',
    lightBg: 'rgba(255, 245, 253, 0.96)',
    darkTextarea: 'rgba(36, 16, 48, 0.88)',
  },
  {
    name: 'Neon Green',
    hex: '#39FF14',
    rgb: '57, 255, 20',
    buttonText: '#090D16',
    darkBg: 'rgba(10, 26, 16, 0.94)',
    lightBg: 'rgba(243, 255, 241, 0.96)',
    darkTextarea: 'rgba(15, 38, 22, 0.88)',
  },
  {
    name: 'Neon Cyan',
    hex: '#00F5FF',
    rgb: '0, 245, 255',
    buttonText: '#090D16',
    darkBg: 'rgba(9, 24, 32, 0.94)',
    lightBg: 'rgba(240, 254, 255, 0.96)',
    darkTextarea: 'rgba(14, 36, 46, 0.88)',
  },
  {
    name: 'Neon Purple',
    hex: '#BC13FE',
    rgb: '188, 19, 254',
    buttonText: '#FFFFFF',
    darkBg: 'rgba(22, 11, 36, 0.94)',
    lightBg: 'rgba(250, 243, 255, 0.96)',
    darkTextarea: 'rgba(34, 16, 54, 0.88)',
  },
  {
    name: 'Neon Orange',
    hex: '#FF5F1F',
    rgb: '255, 95, 31',
    buttonText: '#FFFFFF',
    darkBg: 'rgba(32, 16, 10, 0.94)',
    lightBg: 'rgba(255, 247, 242, 0.96)',
    darkTextarea: 'rgba(46, 22, 14, 0.88)',
  },
  {
    name: 'Neon Yellow',
    hex: '#F5FF00',
    rgb: '245, 255, 0',
    buttonText: '#090D16',
    darkBg: 'rgba(26, 26, 10, 0.94)',
    lightBg: 'rgba(254, 255, 238, 0.96)',
    darkTextarea: 'rgba(38, 38, 14, 0.88)',
  },
];

export const CATEGORIES: Record<CategoryId, CategoryMeta> = {
  breakfast: {
    id: 'breakfast',
    label: 'Breakfast',
    defaultTitle: 'Morning Breakfast',
    placeholder: 'e.g., Avocado toast & eggs, Oatmeal bowl...',
    suggestions: ['Avocado Toast & Eggs', 'Oatmeal & Berries', 'Banana Pancakes'],
    icon: Sun,
    isFood: true,
    lightBadge: 'bg-amber-500/20 text-amber-950 border-amber-500/40',
    darkBadge: 'bg-amber-400/20 text-amber-200 border-amber-400/35',
    pillActiveLight: 'bg-amber-500 text-white border-amber-600 shadow-amber-500/25',
    pillActiveDark: 'bg-amber-400 text-slate-950 border-amber-300 shadow-amber-400/25',
  },
  lunch: {
    id: 'lunch',
    label: 'Lunch',
    defaultTitle: 'Midday Lunch',
    placeholder: 'e.g., Chicken rice bowl, Salmon salad...',
    suggestions: ['Chicken Rice Bowl', 'Grilled Salmon Salad', 'Turkey Wrap'],
    icon: Utensils,
    isFood: true,
    lightBadge: 'bg-orange-500/20 text-orange-950 border-orange-500/40',
    darkBadge: 'bg-orange-400/20 text-orange-200 border-orange-400/35',
    pillActiveLight: 'bg-orange-500 text-white border-orange-600 shadow-orange-500/25',
    pillActiveDark: 'bg-orange-400 text-slate-950 border-orange-300 shadow-orange-400/25',
  },
  brunch: {
    id: 'brunch',
    label: 'Brunch',
    defaultTitle: 'Weekend Brunch',
    placeholder: 'e.g., Eggs Benedict, French toast & latte...',
    suggestions: ['Eggs Benedict', 'Brioche French Toast', 'Shakshuka & Sourdough'],
    icon: Coffee,
    isFood: true,
    lightBadge: 'bg-rose-500/20 text-rose-950 border-rose-500/40',
    darkBadge: 'bg-rose-400/20 text-rose-200 border-rose-400/35',
    pillActiveLight: 'bg-rose-500 text-white border-rose-600 shadow-rose-500/25',
    pillActiveDark: 'bg-rose-400 text-slate-950 border-rose-300 shadow-rose-400/25',
  },
  dinner: {
    id: 'dinner',
    label: 'Dinner',
    defaultTitle: 'Evening Dinner',
    placeholder: 'e.g., Teriyaki tofu & rice, Steak & veggies...',
    suggestions: ['Teriyaki Tofu & Rice', 'Herb Chicken & Veggies', 'Miso Ramen Bowl'],
    icon: Flame,
    isFood: true,
    lightBadge: 'bg-indigo-500/20 text-indigo-950 border-indigo-500/40',
    darkBadge: 'bg-indigo-400/20 text-indigo-200 border-indigo-400/35',
    pillActiveLight: 'bg-indigo-600 text-white border-indigo-700 shadow-indigo-500/25',
    pillActiveDark: 'bg-indigo-400 text-slate-950 border-indigo-300 shadow-indigo-400/25',
  },
  snack_drink: {
    id: 'snack_drink',
    label: 'Snack or Drinks',
    defaultTitle: 'Snack / Drink',
    placeholder: 'e.g., Iced Matcha Latte, Greek yogurt, Water...',
    suggestions: ['Iced Matcha Latte', 'Greek Yogurt & Honey', 'Water (500ml)'],
    icon: Cookie,
    isFood: true,
    lightBadge: 'bg-sky-500/20 text-sky-950 border-sky-500/40',
    darkBadge: 'bg-sky-400/20 text-sky-200 border-sky-400/35',
    pillActiveLight: 'bg-sky-600 text-white border-sky-700 shadow-sky-500/25',
    pillActiveDark: 'bg-sky-400 text-slate-950 border-sky-300 shadow-sky-400/25',
  },
  workout: {
    id: 'workout',
    label: 'Workout',
    defaultTitle: 'Workout Session',
    placeholder: 'e.g., 35m Dumbbell routine, 45m Brisk walk...',
    suggestions: ['35m Dumbbell Routine', '45m Brisk Walk', '30m Pilates & Core'],
    icon: Dumbbell,
    isFood: false,
    lightBadge: 'bg-emerald-500/20 text-emerald-950 border-emerald-500/40',
    darkBadge: 'bg-emerald-400/20 text-emerald-200 border-emerald-400/35',
    pillActiveLight: 'bg-emerald-600 text-white border-emerald-700 shadow-emerald-500/25',
    pillActiveDark: 'bg-emerald-400 text-slate-950 border-emerald-300 shadow-emerald-400/25',
  },
};

/**
 * Safely resolves category metadata (including backward compatibility for legacy keys)
 */
export function getCategoryMeta(catId: string): CategoryMeta {
  if (catId in CATEGORIES) {
    return CATEGORIES[catId as CategoryId];
  }
  if (catId === 'meal') return CATEGORIES.lunch;
  if (catId === 'snack' || catId === 'drink') return CATEGORIES.snack_drink;
  return CATEGORIES.lunch;
}

export const TARGET_OPTIONS: Array<{ hours: number; label: string }> = [
  { hours: 4, label: '4h Meal Gap' },
  { hours: 8, label: '8h Gap' },
  { hours: 12, label: '12h Fast' },
  { hours: 16, label: '16h Fast' },
];
