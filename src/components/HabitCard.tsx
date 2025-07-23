"use client";

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import type { Habit, HabitStats } from '@/types/habit';
import { Check, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HabitCardProps {
  habit: Habit;
  stats: HabitStats;
  isCompletedToday: boolean;
  onToggleCompletion: () => void;
}

export function HabitCard({ habit, stats, isCompletedToday, onToggleCompletion }: HabitCardProps) {
  return (
    <Card className={cn(
      "relative overflow-hidden transition-all duration-300 hover:shadow-lg",
      habit.color,
      isCompletedToday && "ring-2 ring-pink-400 shadow-pink-200 shadow-lg"
    )}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="text-3xl">{habit.icon}</div>
            <div>
              <h3 className="font-semibold text-gray-800 text-lg">{habit.name}</h3>
              <p className="text-sm text-gray-600 mt-1">{habit.description}</p>
            </div>
          </div>

          <Button
            size="sm"
            variant={isCompletedToday ? "default" : "outline"}
            onClick={onToggleCompletion}
            className={cn(
              "transition-all duration-300 transform hover:scale-105",
              isCompletedToday
                ? "bg-pink-500 hover:bg-pink-600 text-white shadow-lg"
                : "border-pink-300 text-pink-600 hover:bg-pink-50"
            )}
          >
            {isCompletedToday ? (
              <>
                <Check className="w-4 h-4 mr-1" />
                完成了！
              </>
            ) : (
              "打卡"
            )}
          </Button>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">完成率</span>
            <span className="text-sm font-semibold text-pink-600">
              {stats.completionRate.toFixed(0)}%
            </span>
          </div>

          <Progress
            value={stats.completionRate}
            className="h-2 bg-gray-200"
          />

          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-yellow-500" />
              <span className="text-gray-600">连续</span>
              <Badge variant="secondary" className="bg-yellow-100 text-yellow-700">
                {stats.currentStreak} 天
              </Badge>
            </div>

            <div className="text-gray-500">
              {stats.completedDays}/{stats.totalDays} 天
            </div>
          </div>
        </div>

        {isCompletedToday && (
          <div className="absolute top-2 right-2">
            <div className="w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
