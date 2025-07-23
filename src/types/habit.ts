export type HabitCategory = '健康管理' | '职场进阶' | '精神充电' | '理财规划' | '社交人脉' | '兴趣爱好' | '自我提升' | '生活品质';

export interface Habit {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  category: HabitCategory;
  createdAt: Date;
  isCustom: boolean;
}

export interface HabitCompletion {
  habitId: string;
  date: string; // YYYY-MM-DD format
  completed: boolean;
}

export interface HabitStats {
  habitId: string;
  totalDays: number;
  completedDays: number;
  currentStreak: number;
  longestStreak: number;
  completionRate: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  requirement: {
    type: 'streak' | 'total_completions' | 'completion_rate' | 'habit_count' | 'category_completions';
    value: number;
    category?: HabitCategory;
  };
  unlockedAt?: Date;
}

export interface UserProgress {
  level: number;
  experience: number;
  totalCompletions: number;
  achievements: string[]; // achievement IDs
}

export interface WeeklyReport {
  weekStart: string;
  weekEnd: string;
  totalCompletions: number;
  habits: {
    habitId: string;
    completions: number;
    streak: number;
  }[];
  newAchievements: string[];
}

export interface MonthlyReport {
  month: string; // YYYY-MM format
  totalCompletions: number;
  averageCompletionRate: number;
  bestStreak: number;
  habitsStarted: number;
  categoriesFocused: HabitCategory[];
  newAchievements: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  joinDate: Date;
  motto?: string;
}
