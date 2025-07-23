"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import type { HabitStats } from '@/types/habit';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Trophy, Target, Flame, Star } from 'lucide-react';

interface StatsPanelProps {
  allStats: HabitStats[];
  habitNames: { [key: string]: string };
}

export function StatsPanel({ allStats, habitNames }: StatsPanelProps) {
  const totalHabits = allStats.length;
  const avgCompletionRate = allStats.length > 0
    ? allStats.reduce((sum, stat) => sum + stat.completionRate, 0) / allStats.length
    : 0;
  const totalStreaks = allStats.reduce((sum, stat) => sum + stat.currentStreak, 0);
  const maxStreak = Math.max(...allStats.map(stat => stat.longestStreak), 0);

  const chartData = allStats.map(stat => ({
    name: habitNames[stat.habitId] || 'Unknown',
    fullName: habitNames[stat.habitId] || 'Unknown',
    completion: Math.round(stat.completionRate),
    streak: stat.currentStreak
  }));

  const pieData = allStats.map((stat, index) => ({
    name: habitNames[stat.habitId] || 'Unknown',
    value: stat.completedDays,
    color: `hsl(${(index * 45) % 360}, 70%, 60%)`
  }));

  const getMotivationalMessage = () => {
    if (avgCompletionRate >= 80) return "太棒了！你是习惯养成小达人！🌟";
    if (avgCompletionRate >= 60) return "很不错哦！继续保持这个节奏～💪";
    if (avgCompletionRate >= 40) return "加油加油！每一天的坚持都很棒！🌸";
    return "开始就是成功的一半，你已经很棒了！✨";
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Overview Stats */}
      <Card className="bg-gradient-to-br from-pink-50 to-rose-50 border-pink-200">
        <CardContent className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-pink-100 rounded-full">
              <Target className="w-6 h-6 text-pink-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">总完成率</p>
              <p className="text-2xl font-bold text-pink-600">{avgCompletionRate.toFixed(0)}%</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
        <CardContent className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-100 rounded-full">
              <Flame className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">当前连击</p>
              <p className="text-2xl font-bold text-orange-600">{totalStreaks} 天</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200">
        <CardContent className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 rounded-full">
              <Trophy className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">最长连击</p>
              <p className="text-2xl font-bold text-purple-600">{maxStreak} 天</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
        <CardContent className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-full">
              <Star className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">习惯数量</p>
              <p className="text-2xl font-bold text-green-600">{totalHabits}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Motivational Message */}
      <Card className="md:col-span-2 lg:col-span-4 bg-gradient-to-r from-pink-100 via-purple-50 to-indigo-100 border-pink-200">
        <CardContent className="p-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Star className="w-5 h-5 text-yellow-500" />
            <h3 className="text-lg font-semibold text-gray-800">今日鼓励</h3>
            <Star className="w-5 h-5 text-yellow-500" />
          </div>
          <p className="text-gray-700 text-lg">{getMotivationalMessage()}</p>
        </CardContent>
      </Card>

      {/* Charts */}
      {chartData.length > 0 && (
        <>
          <Card className="md:col-span-2 lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-gray-800 text-center">习惯完成率</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12 }}
                    interval={0}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis />
                  <Tooltip
                    formatter={(value, name) => [`${value}%`, '完成率']}
                    labelFormatter={(label) => {
                      const item = chartData.find(d => d.name === label);
                      return item?.fullName || label;
                    }}
                  />
                  <Bar dataKey="completion" fill="#ec4899" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="md:col-span-2 lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-gray-800 text-center">完成天数分布</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    dataKey="value"
                  >
                    {pieData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
