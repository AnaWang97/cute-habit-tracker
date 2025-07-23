"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import type { WeeklyReport, MonthlyReport, Habit } from '@/types/habit';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Calendar, TrendingUp, Target, Award, Sparkles } from 'lucide-react';
import { format, parseISO } from 'date-fns';

interface ReportsPanelProps {
  weeklyReport: WeeklyReport;
  monthlyReport: MonthlyReport;
  habits: Habit[];
}

export function ReportsPanel({ weeklyReport, monthlyReport, habits }: ReportsPanelProps) {
  const getHabitName = (habitId: string) => {
    return habits.find(h => h.id === habitId)?.name || 'Unknown';
  };

  const getHabitIcon = (habitId: string) => {
    return habits.find(h => h.id === habitId)?.icon || '📝';
  };

  const weeklyChartData = weeklyReport.habits
    .filter(h => h.completions > 0)
    .map(h => ({
      name: getHabitName(h.habitId).slice(0, 4),
      icon: getHabitIcon(h.habitId),
      completions: h.completions,
      streak: h.streak
    }))
    .sort((a, b) => b.completions - a.completions);

  const categoryData = monthlyReport.categoriesFocused.map((category, index) => {
    const categoryHabits = habits.filter(h => h.category === category);
    const completions = categoryHabits.length * 30; // 估算值
    return {
      name: category,
      value: completions,
      color: `hsl(${(index * 60) % 360}, 70%, 60%)`
    };
  });

  const getMotivationalMessage = (weeklyTotal: number, monthlyAvg: number) => {
    if (weeklyTotal >= 40) return "这周表现超棒！你是习惯养成小天才！✨";
    if (weeklyTotal >= 20) return "本周进步很大！继续保持这个节奏～🌟";
    if (weeklyTotal >= 10) return "每一天的坚持都很棒！你已经在改变了💪";
    return "开始就是成功！下周会更好的～🌸";
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-gray-800 flex items-center justify-center gap-2">
            <Calendar className="w-6 h-6 text-blue-500" />
            成长报告
            <TrendingUp className="w-6 h-6 text-green-500" />
          </CardTitle>
        </CardHeader>
      </Card>

      <Tabs defaultValue="weekly" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 bg-gray-100">
          <TabsTrigger value="weekly" className="data-[state=active]:bg-pink-500 data-[state=active]:text-white">
            📅 本周总结
          </TabsTrigger>
          <TabsTrigger value="monthly" className="data-[state=active]:bg-purple-500 data-[state=active]:text-white">
            📊 本月分析
          </TabsTrigger>
        </TabsList>

        <TabsContent value="weekly" className="space-y-6">
          {/* 周度概览 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {weeklyReport.totalCompletions}
                </div>
                <div className="text-sm text-gray-600">本周总完成</div>
                <Sparkles className="w-5 h-5 text-green-500 mx-auto mt-2" />
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-sky-50 border-blue-200">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {weeklyReport.habits.filter(h => h.completions > 0).length}
                </div>
                <div className="text-sm text-gray-600">活跃习惯数</div>
                <Target className="w-5 h-5 text-blue-500 mx-auto mt-2" />
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {Math.max(...weeklyReport.habits.map(h => h.streak), 0)}
                </div>
                <div className="text-sm text-gray-600">最长连击</div>
                <Award className="w-5 h-5 text-purple-500 mx-auto mt-2" />
              </CardContent>
            </Card>
          </div>

          {/* 本周习惯完成情况 */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-gray-800">本周习惯完成情况</CardTitle>
            </CardHeader>
            <CardContent>
              {weeklyChartData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={weeklyChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => [value, '完成次数']} />
                    <Bar dataKey="completions" fill="#ec4899" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>本周还没有完成任何习惯</p>
                  <p className="text-sm">开始你的第一次打卡吧！</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* 习惯详情列表 */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-gray-800">习惯详情</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {weeklyReport.habits.map((habitStat) => {
                  const habit = habits.find(h => h.id === habitStat.habitId);
                  if (!habit) return null;

                  return (
                    <div key={habitStat.habitId} className="flex items-center justify-between p-4 rounded-lg bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{habit.icon}</div>
                        <div>
                          <h4 className="font-medium text-gray-800">{habit.name}</h4>
                          <Badge variant="outline" className="text-xs">
                            {habit.category}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-semibold text-gray-800">
                          {habitStat.completions} 次
                        </div>
                        <div className="text-sm text-gray-500">
                          连击 {habitStat.streak} 天
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* 鼓励信息 */}
          <Card className="bg-gradient-to-r from-pink-50 to-purple-50 border-pink-200">
            <CardContent className="p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {getMotivationalMessage(weeklyReport.totalCompletions, 0)}
              </h3>
              <p className="text-gray-600">
                这周的时间范围: {format(parseISO(weeklyReport.weekStart), 'MM月dd日')} - {format(parseISO(weeklyReport.weekEnd), 'MM月dd日')}
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="monthly" className="space-y-6">
          {/* 月度概览 */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-gradient-to-br from-pink-50 to-rose-50 border-pink-200">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-pink-600 mb-2">
                  {monthlyReport.totalCompletions}
                </div>
                <div className="text-sm text-gray-600">本月总完成</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {monthlyReport.averageCompletionRate.toFixed(0)}%
                </div>
                <div className="text-sm text-gray-600">平均完成率</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-50 to-yellow-50 border-orange-200">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">
                  {monthlyReport.bestStreak}
                </div>
                <div className="text-sm text-gray-600">最佳连击</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-sky-50 border-blue-200">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {monthlyReport.habitsStarted}
                </div>
                <div className="text-sm text-gray-600">新增习惯</div>
              </CardContent>
            </Card>
          </div>

          {/* 完成率进度条 */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-gray-800">本月表现</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">整体完成率</span>
                    <span className="text-sm text-gray-600">{monthlyReport.averageCompletionRate.toFixed(1)}%</span>
                  </div>
                  <Progress value={monthlyReport.averageCompletionRate} className="h-3" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 分类分布 */}
          {categoryData.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-gray-800">关注领域分布</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                    >
                      {categoryData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}

          {/* 月度总结 */}
          <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
                🎉 {monthlyReport.month} 月度总结
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                <div>
                  <p>• 本月累计完成 {monthlyReport.totalCompletions} 次打卡</p>
                  <p>• 平均完成率达到 {monthlyReport.averageCompletionRate.toFixed(1)}%</p>
                  <p>• 最长连击纪录 {monthlyReport.bestStreak} 天</p>
                </div>
                <div>
                  <p>• 新培养了 {monthlyReport.habitsStarted} 个习惯</p>
                  <p>• 涉及 {monthlyReport.categoriesFocused.length} 个生活领域</p>
                  <p>• 持续在 {monthlyReport.categoriesFocused.join('、')} 方面努力</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
