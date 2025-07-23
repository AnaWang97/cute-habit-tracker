"use client";

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useHabits } from '@/hooks/useHabits';
import { defaultHabits } from '@/data/defaultHabits';
import { HabitCard } from '@/components/HabitCard';
import { StatsPanel } from '@/components/StatsPanel';
import { AchievementPanel } from '@/components/AchievementPanel';
import { ReportsPanel } from '@/components/ReportsPanel';
import { AddCustomHabitDialog } from '@/components/AddCustomHabitDialog';
import { ShareProgress } from '@/components/ShareProgress';
import { ClearDataButton } from '@/components/ClearDataButton';
import { UserProfileDialog } from '@/components/UserProfileDialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Heart, Sparkles, Trophy, BarChart3, Star } from 'lucide-react';
import { format } from 'date-fns';
import { AIMotivationService } from '@/services/aiMotivation';

export default function Home() {
  const {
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
    updateUserProfile
  } = useHabits();

  // Initialize with default habits if none exist
  useEffect(() => {
    if (habits.length === 0 && defaultHabits.length > 0) {
      // 延迟初始化，确保组件完全挂载
      const timer = setTimeout(() => {
        for (const habit of defaultHabits) {
          addHabit(habit);
        }
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [habits.length, addHabit]); // 安全的依赖

  const today = format(new Date(), 'yyyy年MM月dd日');
  const completedToday = habits?.length > 0 ? habits.filter(habit => isHabitCompletedToday(habit.id)).length : 0;

  const allStats = habits?.length > 0 ? habits.map(habit => getHabitStats(habit.id)) : [];
  const habitNames = habits?.length > 0 ? habits.reduce((acc, habit) => {
    acc[habit.id] = habit.name;
    return acc;
  }, {} as { [key: string]: string }) : {};

  const habitCategories = habits?.length > 0 ? habits.reduce((acc, habit) => {
    acc[habit.id] = habit.category;
    return acc;
  }, {} as { [key: string]: string }) : {};

  const weeklyReport = getWeeklyReport();
  const monthlyReport = getMonthlyReport();
  const habitsByCategory = getHabitsByCategory();

  // 获取AI激励语（添加错误处理）
  let dailyQuote;
  try {
    if (userProfile?.name && habits && completions) {
      const aiService = AIMotivationService.getInstance();
      dailyQuote = aiService.generateDailyQuote(userProfile.name, habits, completions);
    } else {
      throw new Error('数据未完全加载');
    }
  } catch (error) {
    console.warn('AI服务暂时不可用，使用默认励志语', error);
    dailyQuote = {
      text: "每一个小小的坚持，都是美好改变的开始！",
      category: 'morning' as const
    };
  }

  const addRandomHabit = () => {
    const availableHabits = defaultHabits.filter(
      defaultHabit => !habits.some(habit => habit.name === defaultHabit.name)
    );

    if (availableHabits.length > 0) {
      const randomHabit = availableHabits[Math.floor(Math.random() * availableHabits.length)];
      addHabit(randomHabit);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-400 via-pink-500 to-rose-500 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="relative">
            {/* User Profile in top right */}
            <div className="absolute top-0 right-0">
              {userProfile && (
                <UserProfileDialog
                  userProfile={userProfile}
                  onUpdateProfile={updateUserProfile}
                />
              )}
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Sparkles className="w-8 h-8" />
                <h1 className="text-4xl font-bold">可爱小习惯</h1>
                <Heart className="w-8 h-8" />
              </div>

              {/* User Greeting */}
              <div className="mb-4">
                <p className="text-pink-100 text-xl font-medium">
                  你好，{userProfile?.name || '小可爱'}！{userProfile?.motto && `💫 ${userProfile.motto}`}
                </p>
                {/* AI每日金句 */}
                <div className="mt-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 inline-block">
                  <p className="text-pink-50 text-sm italic">
                    ✨ {dailyQuote?.text || "每一个小小的坚持，都是美好改变的开始！"}
                  </p>
                </div>
              </div>

              <p className="text-pink-100 text-lg mb-2">
                每个小小的坚持，都是美好改变的开始 ✨
              </p>
              <div className="flex flex-col items-center gap-2">
                <p className="text-pink-200 text-sm">
                  {today} • 今天已完成 {completedToday}/{habits.length} 个习惯 • 等级 {userProgress.level} • 经验 {userProgress.experience}
                </p>
                <div className="flex items-center gap-4">
                  {habits.length > 0 && userProfile && userProgress && (
                    <ShareProgress
                      userProgress={userProgress}
                      userProfile={userProfile}
                      allStats={allStats}
                      totalHabits={habits.length}
                      completedToday={completedToday}
                      habits={habits}
                      completions={completions}
                    />
                  )}
                  <ClearDataButton onClear={() => {}} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="habits" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white shadow-lg rounded-full p-2">
            <TabsTrigger
              value="habits"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-rose-500 data-[state=active]:text-white rounded-full flex items-center gap-2"
            >
              <Heart className="w-4 h-4" />
              <span className="hidden sm:inline">我的习惯</span>
            </TabsTrigger>
            <TabsTrigger
              value="stats"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white rounded-full flex items-center gap-2"
            >
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">数据统计</span>
            </TabsTrigger>
            <TabsTrigger
              value="achievements"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500 data-[state=active]:to-orange-500 data-[state=active]:text-white rounded-full flex items-center gap-2"
            >
              <Trophy className="w-4 h-4" />
              <span className="hidden sm:inline">成就殿堂</span>
            </TabsTrigger>
            <TabsTrigger
              value="reports"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-500 data-[state=active]:text-white rounded-full flex items-center gap-2"
            >
              <Star className="w-4 h-4" />
              <span className="hidden sm:inline">成长报告</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="habits" className="space-y-6">
            {/* Add Habit Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                onClick={addRandomHabit}
                className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                disabled={habits.length >= defaultHabits.length}
              >
                <Plus className="w-5 h-5 mr-2" />
                {habits.length >= defaultHabits.length ? '所有预设都添加了！' : '添加预设习惯'}
              </Button>

              <AddCustomHabitDialog onAddHabit={addHabit} />
            </div>

            {/* Habits by Category */}
            {habits.length > 0 ? (
              <div className="space-y-8">
                {Object.entries(habitsByCategory).map(([category, categoryHabits]) => (
                  <div key={category} className="space-y-4">
                    <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                      <div className="w-1 h-6 bg-gradient-to-b from-pink-500 to-purple-500 rounded-full" />
                      {category}
                      <span className="text-sm font-normal text-gray-500">({categoryHabits.length}个习惯)</span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {categoryHabits.map(habit => (
                        <HabitCard
                          key={habit.id}
                          habit={habit}
                          stats={getHabitStats(habit.id)}
                          isCompletedToday={isHabitCompletedToday(habit.id)}
                          onToggleCompletion={() => toggleHabitCompletion(habit.id)}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <Card className="max-w-md mx-auto bg-gradient-to-br from-pink-50 to-purple-50 border-pink-200">
                <CardContent className="p-8 text-center">
                  <div className="text-6xl mb-4">🌸</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    开始你的习惯之旅
                  </h3>
                  <p className="text-gray-600 mb-4">
                    点击上方按钮添加你的第一个小习惯，让美好的改变从今天开始！
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="stats" className="space-y-6">
            {habits.length > 0 ? (
              <StatsPanel allStats={allStats} habitNames={habitNames} />
            ) : (
              <Card className="max-w-md mx-auto bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
                <CardContent className="p-8 text-center">
                  <div className="text-6xl mb-4">📊</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    还没有统计数据
                  </h3>
                  <p className="text-gray-600">
                    开始添加习惯并打卡，就能看到美丽的数据图表啦！
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <AchievementPanel
              userProgress={userProgress}
              allStats={allStats}
              habitCategories={habitCategories}
            />
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            {habits.length > 0 ? (
              <ReportsPanel
                weeklyReport={weeklyReport}
                monthlyReport={monthlyReport}
                habits={habits}
              />
            ) : (
              <Card className="max-w-md mx-auto bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                <CardContent className="p-8 text-center">
                  <div className="text-6xl mb-4">📈</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    成长报告等你来解锁
                  </h3>
                  <p className="text-gray-600">
                    坚持打卡一段时间后，就能看到详细的成长分析报告！
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>

        {/* Motivational Footer */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-md border border-pink-200">
            <Sparkles className="w-5 h-5 text-pink-500" />
            <span className="text-gray-700 font-medium">
              坚持就是胜利，你已经很棒了！
            </span>
            <Heart className="w-5 h-5 text-pink-500" />
          </div>
        </div>
      </div>
    </div>
  );
}
