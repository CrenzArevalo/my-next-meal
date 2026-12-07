import type { Dispatch, SetStateAction } from 'react';
import type { LucideIcon } from 'lucide-react';

export type SetState<T> = Dispatch<SetStateAction<T>>;

export interface AuthModalState {
  open: boolean;
  mode: 'signin' | 'signup';
}

export type CategoryId =
  | 'breakfast'
  | 'lunch'
  | 'brunch'
  | 'dinner'
  | 'snack_drink'
  | 'workout';

export interface ActivityLog {
  id: string;
  category: CategoryId | string;
  title: string;
  logged_at: string;
}

export interface EnrichedLog extends ActivityLog {
  gapLabel: string | null;
}

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  defaultTitle: string;
  placeholder: string;
  suggestions: string[];
  icon: LucideIcon;
  isFood: boolean;
  lightBadge: string;
  darkBadge: string;
  pillActiveLight: string;
  pillActiveDark: string;
}

export interface CalendarDayCell {
  day: number;
  dateKey: string;
  items: ActivityLog[];
}

export interface ToastState {
  message: string;
  deletedEntry: ActivityLog | null;
}

export interface DiaryEntry {
  content: string;
  updatedAt: string;
}

export interface NeonPalette {
  name: string;
  hex: string;
  rgb: string;
  buttonText: string;
  darkBg: string;
  lightBg: string;
  darkTextarea: string;
}

export interface DayDetails {
  dateKey: string;
  heading: string;
  items: EnrichedLog[];
  mainMealCount: number;
  snackDrinkCount: number;
  workoutCount: number;
}
