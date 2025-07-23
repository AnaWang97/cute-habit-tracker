"use client";

import { useState, useEffect } from 'react';
import { format, isToday, parseISO, startOfMonth, endOfMonth, eachDayOfInterval, startOfWeek, endOfWeek } from 'date-fns';
import type { Habit, HabitCompletion, HabitStats, UserProgress, WeeklyReport, MonthlyReport, UserProfile } from '@/types/habit';

const STORAGE_KEYS = {
  HABITS: 'cute-habits',
  COMPLETIONS: 'cute-habit-completions',
  USER_PROGRESS: 'cute-user-progress',
  USER_PROFILE: 'cute-user-profile'
};

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [completions, setCompletions] = useState<HabitCompletion[]>([]);
  const [userProgress, setUserProgress] = useState<UserProgress>({
    level: 1,
    experience: 0,
    totalCompletions: 0,
    achievements: []
  });
  const [userProfile, setUserProfile] = useState<UserProfile>({
    id: 'user_1',
    name: '小可爱',
    avatar: '🌸',
    joinDate: new Date(),
    motto: '每天进步一点点，做最好的自己～'
  });

  // Load data from localStorage on mount
  useEffect(() => {
    const savedHabits = localStorage.getItem(STORAGE_KEYS.HABITS);
    const savedCompletions = localStorage.getItem(STORAGE_KEYS.COMPLETIONS);
    const savedProgress = localStorage.getItem(STORAGE_KEYS.USER_PROGRESS);
    const savedProfile = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);

    if (savedHabits) {
      setHabits(JSON.parse(savedHabits));
    }
    if (savedCompletions) {
      setCompletions(JSON.parse(savedCompletions));
    }
    if (savedProgress) {
      setUserProgress(JSON.parse(savedProgress));
    }
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    }
  }, []);

  // Save habits to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.HABITS, JSON.stringify(habits));
  }, [habits]);

  // Save completions to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COMPLETIONS, JSON.stringify(completions));
  }, [completions]);

  // Save user progress to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER_PROGRESS, JSON.stringify(userProgress));
  }, [userProgress]);

  // Save user profile to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(userProfile));
  }, [userProfile]);

  const addHabit = (habit: Omit<Habit, 'id' | 'createdAt'>) => {
    const newHabit: Habit = {
      ...habit,
      id: `habit_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date()
    };
    setHabits(prev => [...prev, newHabit]);
  };

  const toggleHabitCompletion = (habitId: string, date?: Date) => {
    const targetDate = format(date || new Date(), 'yyyy-MM-dd');
    const existingCompletion = completions.find(
      c => c.habitId === habitId && c.date === targetDate
    );

    let isAdding = false;

    if (existingCompletion) {
      setCompletions(prev =>
        prev.map(c =>
          c.habitId === habitId && c.date === targetDate
            ? { ...c, completed: !c.completed }
            : c
        )
      );
      isAdding = !existingCompletion.completed;
    } else {
      setCompletions(prev => [
        ...prev,
        { habitId, date: targetDate, completed: true }
      ]);
      isAdding = true;
    }

    // Update user progress
    if (isAdding) {
      setUserProgress(prev => ({
        ...prev,
        totalCompletions: prev.totalCompletions + 1,
        experience: prev.experience + 10,
        level: Math.floor((prev.experience + 10) / 100) + 1
      }));
    } else {
      setUserProgress(prev => ({
        ...prev,
        totalCompletions: Math.max(0, prev.totalCompletions - 1),
        experience: Math.max(0, prev.experience - 10),
        level: Math.max(1, Math.floor(Math.max(0, prev.experience - 10) / 100) + 1)
      }));
    }
  };

  const getHabitStats = (habitId: string): HabitStats => {
    const habitCompletions = completions.filter(c => c.habitId === habitId);
    const completedDays = habitCompletions.filter(c => c.completed).length;

    // Calculate streaks
    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;

    const today = new Date();
    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const dateStr = format(checkDate, 'yyyy-MM-dd');
      const completion = habitCompletions.find(c => c.date === dateStr);

      if (completion?.completed) {
        tempStreak++;
        if (i === 0) currentStreak = tempStreak;
      } else {
        longestStreak = Math.max(longestStreak, tempStreak);
        tempStreak = 0;
        if (i === 0) currentStreak = 0;
      }
    }
    longestStreak = Math.max(longestStreak, tempStreak);

    const totalDays = habitCompletions.length;
    const completionRate = totalDays > 0 ? (completedDays / totalDays) * 100 : 0;

    return {
      habitId,
      totalDays,
      completedDays,
      currentStreak,
      longestStreak,
      completionRate
    };
  };

  const isHabitCompletedToday = (habitId: string): boolean => {
    const todayStr = format(new Date(), 'yyyy-MM-dd');
    const completion = completions.find(c => c.habitId === habitId && c.date === todayStr);
    return completion?.completed || false;
  };

  const getWeeklyReport = (weekStart?: Date): WeeklyReport => {
    const startDate = weekStart || startOfWeek(new Date());
    const endDate = endOfWeek(startDate);

    const weekCompletions = completions.filter(c => {
      const completionDate = parseISO(c.date);
      return completionDate >= startDate && completionDate <= endDate && c.completed;
    });

    const habitStats = habits.map(habit => {
      const habitCompletions = weekCompletions.filter(c => c.habitId === habit.id);
      const stats = getHabitStats(habit.id);
      return {
        habitId: habit.id,
        completions: habitCompletions.length,
        streak: stats.currentStreak
      };
    });

    return {
      weekStart: format(startDate, 'yyyy-MM-dd'),
      weekEnd: format(endDate, 'yyyy-MM-dd'),
      totalCompletions: weekCompletions.length,
      habits: habitStats,
      newAchievements: [] // TODO: implement achievement tracking
    };
  };

  const getMonthlyReport = (month?: string): MonthlyReport => {
    const targetMonth = month || format(new Date(), 'yyyy-MM');
    const monthStart = startOfMonth(parseISO(`${targetMonth}-01`));
    const monthEnd = endOfMonth(monthStart);

    const monthCompletions = completions.filter(c => {
      const completionDate = parseISO(c.date);
      return completionDate >= monthStart && completionDate <= monthEnd && c.completed;
    });

    const allStats = habits.map(habit => getHabitStats(habit.id));
    const avgCompletionRate = allStats.length > 0
      ? allStats.reduce((sum, stat) => sum + stat.completionRate, 0) / allStats.length
      : 0;

    const bestStreak = Math.max(...allStats.map(stat => stat.longestStreak), 0);
    const categoriesFocused = [...new Set(habits.map(habit => habit.category))];

    return {
      month: targetMonth,
      totalCompletions: monthCompletions.length,
      averageCompletionRate: avgCompletionRate,
      bestStreak,
      habitsStarted: habits.filter(habit =>
        parseISO(habit.createdAt.toString()) >= monthStart &&
        parseISO(habit.createdAt.toString()) <= monthEnd
      ).length,
      categoriesFocused,
      newAchievements: [] // TODO: implement achievement tracking
    };
  };

  const getHabitsByCategory = () => {
    return habits.reduce((acc, habit) => {
      if (!acc[habit.category]) {
        acc[habit.category] = [];
      }
      acc[habit.category].push(habit);
      return acc;
    }, {} as Record<string, Habit[]>);
  };

  const deleteHabit = (habitId: string) => {
    setHabits(prev => prev.filter(habit => habit.id !== habitId));
    setCompletions(prev => prev.filter(completion => completion.habitId !== habitId));
  };

  const initializeDefaultHabits = (defaultHabits: Omit<Habit, 'id' | 'createdAt'>[]) => {
    if (habits.length === 0) {
      const initialHabits = defaultHabits.map((habit, index) => ({
        ...habit,
        id: `habit_${Date.now()}_${index}_${Math.random().toString(36).substr(2, 9)}`,
        createdAt: new Date()
      }));

      setHabits(initialHabits);
    }
  };

  const updateUserProfile = (profile: UserProfile) => {
    setUserProfile(profile);
  };

  return {
    habits,
    completions,
    userProgress,
    userProfile,
    addHabit,
    toggleHabitCompletion,
    getHabitStats,
    isHabitCompletedToday,
    getWeeklyReport,
    getMonthlyReport,
    getHabitsByCategory,
    deleteHabit,
    initializeDefaultHabits,
    updateUserProfile
  };
}
