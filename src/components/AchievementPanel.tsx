"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Achievement, HabitStats, UserProgress } from '@/types/habit';
import { achievements } from '@/data/achievements';
import { Trophy, Lock, Sparkles, Crown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AchievementPanelProps {
  userProgress: UserProgress;
  allStats: HabitStats[];
  habitCategories: { [key: string]: string };
}

export function AchievementPanel({ userProgress, allStats, habitCategories }: AchievementPanelProps) {
  const checkAchievementUnlocked = (achievement: Achievement): boolean => {
    const { requirement } = achievement;

    switch (requirement.type) {
      case 'streak':
        return Math.max(...allStats.map(stat => stat.currentStreak), 0) >= requirement.value;

      case 'total_completions':
        return userProgress.totalCompletions >= requirement.value;

      case 'completion_rate': {
        const avgRate = allStats.length > 0
          ? allStats.reduce((sum, stat) => sum + stat.completionRate, 0) / allStats.length
          : 0;
        return avgRate >= requirement.value;
      }

      case 'habit_count':
        return allStats.length >= requirement.value;

      case 'category_completions': {
        if (!requirement.category) return false;
        const categoryCompletions = allStats
          .filter(stat => habitCategories[stat.habitId] === requirement.category)
          .reduce((sum, stat) => sum + stat.completedDays, 0);
        return categoryCompletions >= requirement.value;
      }

      default:
        return false;
    }
  };

  const unlockedAchievements = achievements.filter(achievement =>
    checkAchievementUnlocked(achievement)
  );

  const lockedAchievements = achievements.filter(achievement =>
    !checkAchievementUnlocked(achievement)
  );

  const getProgressText = (achievement: Achievement): string => {
    const { requirement } = achievement;

    switch (requirement.type) {
      case 'streak': {
        const currentStreak = Math.max(...allStats.map(stat => stat.currentStreak), 0);
        return `${Math.min(currentStreak, requirement.value)}/${requirement.value}`;
      }

      case 'total_completions':
        return `${Math.min(userProgress.totalCompletions, requirement.value)}/${requirement.value}`;

      case 'completion_rate': {
        const avgRate = allStats.length > 0
          ? allStats.reduce((sum, stat) => sum + stat.completionRate, 0) / allStats.length
          : 0;
        return `${Math.min(Math.round(avgRate), requirement.value)}%/${requirement.value}%`;
      }

      case 'habit_count':
        return `${Math.min(allStats.length, requirement.value)}/${requirement.value}`;

      case 'category_completions': {
        if (!requirement.category) return '0/0';
        const categoryCompletions = allStats
          .filter(stat => habitCategories[stat.habitId] === requirement.category)
          .reduce((sum, stat) => sum + stat.completedDays, 0);
        return `${Math.min(categoryCompletions, requirement.value)}/${requirement.value}`;
      }

      default:
        return '0/0';
    }
  };

  const getProgressPercentage = (achievement: Achievement): number => {
    const progressText = getProgressText(achievement);
    const [current, total] = progressText.split('/').map(str => Number.parseInt(str.replace('%', '')) || 0);
    return Math.min((current / total) * 100, 100);
  };

  return (
    <div className="space-y-6">
      {/* 头部统计 */}
      <Card className="bg-gradient-to-r from-yellow-50 via-orange-50 to-pink-50 border-yellow-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-yellow-100 rounded-full">
                <Crown className="w-8 h-8 text-yellow-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">成就殿堂</h3>
                <p className="text-gray-600">收集徽章，见证你的成长足迹</p>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600">
                {unlockedAchievements.length}
              </div>
              <div className="text-sm text-gray-600">
                已解锁 / {achievements.length}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 已解锁成就 */}
      {unlockedAchievements.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-yellow-600">
              <Trophy className="w-5 h-5" />
              已获得徽章
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {unlockedAchievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={cn(
                    "p-4 rounded-lg border-2 relative overflow-hidden",
                    achievement.color,
                    "shadow-lg transform hover:scale-105 transition-all duration-300"
                  )}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="text-2xl">{achievement.icon}</div>
                    <div>
                      <h4 className="font-semibold text-gray-800">{achievement.name}</h4>
                      <Badge className="bg-yellow-100 text-yellow-700 text-xs">
                        已获得
                      </Badge>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">{achievement.description}</p>

                  {/* 闪光效果 */}
                  <div className="absolute top-1 right-1">
                    <Sparkles className="w-4 h-4 text-yellow-500" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* 待解锁成就 */}
      {lockedAchievements.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-600">
              <Lock className="w-5 h-5" />
              待解锁徽章
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {lockedAchievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="p-4 rounded-lg border-2 border-gray-200 bg-gray-50 relative"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="text-2xl grayscale opacity-50">{achievement.icon}</div>
                    <div>
                      <h4 className="font-semibold text-gray-600">{achievement.name}</h4>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {getProgressText(achievement)}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 mb-3">{achievement.description}</p>

                  {/* 进度条 */}
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-pink-400 to-purple-400 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${getProgressPercentage(achievement)}%` }}
                    />
                  </div>

                  <div className="absolute top-2 right-2">
                    <Lock className="w-4 h-4 text-gray-400" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* 鼓励信息 */}
      <Card className="bg-gradient-to-r from-pink-50 to-purple-50 border-pink-200">
        <CardContent className="p-6 text-center">
          <Sparkles className="w-8 h-8 text-pink-500 mx-auto mb-2" />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            每个小成就都值得庆祝！
          </h3>
          <p className="text-gray-600">
            继续坚持你的小习惯，更多精美徽章等你来收集～
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
