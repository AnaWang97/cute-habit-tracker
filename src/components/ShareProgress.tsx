"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { HabitStats, UserProgress, UserProfile, Habit, HabitCompletion } from '@/types/habit';
import { Share2, Copy, Download, Sparkles, Trophy, Target, TrendingUp, Crown, Star } from 'lucide-react';
import { format } from 'date-fns';
import { AIMotivationService } from '@/services/aiMotivation';

interface ShareProgressProps {
  userProgress: UserProgress;
  userProfile: UserProfile;
  allStats: HabitStats[];
  totalHabits: number;
  completedToday: number;
  habits: Habit[];
  completions: HabitCompletion[];
}

export function ShareProgress({
  userProgress,
  userProfile,
  allStats,
  totalHabits,
  completedToday,
  habits,
  completions
}: ShareProgressProps) {
  const [copied, setCopied] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<'modern' | 'classic'>('modern');

  const avgCompletionRate = allStats.length > 0
    ? allStats.reduce((sum, stat) => sum + stat.completionRate, 0) / allStats.length
    : 0;

  const maxStreak = Math.max(...allStats.map(stat => stat.currentStreak), 0);

  // 获取AI生成的激励语
  const aiService = AIMotivationService.getInstance();
  const motivationalQuote = aiService.generateDailyQuote(userProfile.name, habits, completions);

  const generateShareText = () => {
    const today = format(new Date(), 'yyyy年MM月dd日');

    return `🌟 ${userProfile.name}的习惯养成日记 🌟

📅 ${today}
✨ 等级: Lv.${userProgress.level}
🎯 完成率: ${avgCompletionRate.toFixed(1)}%
🔥 最长连击: ${maxStreak} 天
📊 今日进度: ${completedToday}/${totalHabits}
🏆 总完成: ${userProgress.totalCompletions} 次

💫 今日金句：${motivationalQuote.text}

每一个小习惯都是通往理想生活的阶梯！
一起来养成好习惯，成为更好的自己吧～

#习惯养成 #自律生活 #90后成长 #可爱小习惯`;
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(generateShareText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('复制失败:', err);
    }
  };

  // 现代风格分享卡片
  const ModernShareCard = () => (
    <div className="w-full max-w-sm mx-auto">
      {/* 渐变背景卡片 */}
      <div className="relative bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-600 p-1 rounded-3xl shadow-2xl">
        <div className="bg-white rounded-3xl p-6 h-full">
          {/* 头部 - 用户信息 */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
              {userProfile.avatar}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">{userProfile.name}</h2>
              <p className="text-sm text-gray-500">的习惯成长记录</p>
              <div className="flex items-center gap-1 mt-1">
                <Crown className="w-4 h-4 text-yellow-500" />
                <span className="text-sm font-semibold text-purple-600">Lv.{userProgress.level}</span>
              </div>
            </div>
          </div>

          {/* 数据展示 */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-2xl text-center">
              <div className="text-2xl font-bold text-blue-600">{avgCompletionRate.toFixed(0)}%</div>
              <div className="text-xs text-blue-500">完成率</div>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-2xl text-center">
              <div className="text-2xl font-bold text-orange-600">{maxStreak}</div>
              <div className="text-xs text-orange-500">连击天数</div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-2xl text-center">
              <div className="text-2xl font-bold text-green-600">{completedToday}</div>
              <div className="text-xs text-green-500">今日完成</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-2xl text-center">
              <div className="text-2xl font-bold text-purple-600">{userProgress.totalCompletions}</div>
              <div className="text-xs text-purple-500">总完成数</div>
            </div>
          </div>

          {/* AI金句 */}
          <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-4 rounded-2xl mb-6">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-pink-500" />
              <span className="text-sm font-medium text-gray-700">今日金句</span>
            </div>
            <p className="text-sm text-gray-600 italic leading-relaxed">
              "{motivationalQuote.text}"
            </p>
          </div>

          {/* 底部 */}
          <div className="text-center">
            <div className="text-xs text-gray-400 mb-2">
              {format(new Date(), 'yyyy年MM月dd日')}
            </div>
            <div className="flex items-center justify-center gap-1 text-xs text-pink-500">
              <Star className="w-3 h-3" />
              <span>可爱小习惯</span>
              <Star className="w-3 h-3" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // 经典风格分享卡片
  const ClassicShareCard = () => (
    <div className="w-full max-w-sm mx-auto">
      <div className="bg-white border-2 border-pink-200 rounded-2xl p-6 shadow-xl">
        {/* 头部装饰 */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-medium mb-3">
            <Trophy className="w-4 h-4" />
            习惯养成达人
          </div>
          <div className="text-3xl mb-2">{userProfile.avatar}</div>
          <h2 className="text-xl font-bold text-gray-800">{userProfile.name}</h2>
          <p className="text-sm text-gray-500">持续进步第 {userProgress.level} 级</p>
        </div>

        {/* 进度环形图风格展示 */}
        <div className="space-y-4 mb-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">今日完成度</span>
            <span className="text-lg font-bold text-pink-600">{completedToday}/{totalHabits}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-pink-500 to-purple-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${totalHabits > 0 ? (completedToday / totalHabits) * 100 : 0}%` }}
            />
          </div>

          <div className="flex justify-between text-sm">
            <div className="text-center">
              <div className="font-bold text-blue-600">{avgCompletionRate.toFixed(0)}%</div>
              <div className="text-gray-500">完成率</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-orange-600">{maxStreak}天</div>
              <div className="text-gray-500">最长连击</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-green-600">{userProgress.totalCompletions}</div>
              <div className="text-gray-500">总完成</div>
            </div>
          </div>
        </div>

        {/* 金句展示 */}
        <div className="bg-gray-50 p-4 rounded-xl mb-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">每日励志</span>
          </div>
          <p className="text-sm text-gray-600 text-center italic">
            "{motivationalQuote.text}"
          </p>
        </div>

        {/* 底部标记 */}
        <div className="text-center border-t border-gray-100 pt-4">
          <div className="text-xs text-gray-400 mb-1">
            {format(new Date(), 'MM月dd日')} · 第{Math.ceil(new Date().getTime() / (1000 * 60 * 60 * 24))}天
          </div>
          <div className="text-xs text-pink-500 font-medium">
            💫 坚持就是胜利 · 可爱小习惯 💫
          </div>
        </div>
      </div>
    </div>
  );

  const handleDownloadCard = () => {
    // 这里可以实现下载功能
    alert('图片下载功能开发中，敬请期待！可以先截图分享哦～');
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="border-pink-300 text-pink-600 hover:bg-pink-50"
        >
          <Share2 className="w-4 h-4 mr-2" />
          分享进步
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[600px] bg-gradient-to-br from-pink-50 to-purple-50">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-bold text-gray-800 flex items-center justify-center gap-2">
            <Share2 className="w-5 h-5 text-pink-500" />
            分享我的成长足迹
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* 模板选择 */}
          <Tabs value={selectedTemplate} onValueChange={(value) => setSelectedTemplate(value as 'modern' | 'classic')}>
            <TabsList className="grid w-full grid-cols-2 bg-white">
              <TabsTrigger value="modern" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-500 data-[state=active]:text-white">
                🎨 现代风格
              </TabsTrigger>
              <TabsTrigger value="classic" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-500 data-[state=active]:text-white">
                📊 经典风格
              </TabsTrigger>
            </TabsList>

            <TabsContent value="modern" className="mt-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">现代渐变风格</h3>
                <ModernShareCard />
              </div>
            </TabsContent>

            <TabsContent value="classic" className="mt-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">经典简约风格</h3>
                <ClassicShareCard />
              </div>
            </TabsContent>
          </Tabs>

          {/* 分享选项 */}
          <div className="space-y-3">
            <Button
              onClick={handleCopyText}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
            >
              <Copy className="w-4 h-4 mr-2" />
              {copied ? '已复制到剪贴板！' : '复制文字分享'}
            </Button>

            <Button
              onClick={handleDownloadCard}
              variant="outline"
              className="w-full border-pink-300 text-pink-600 hover:bg-pink-50"
            >
              <Download className="w-4 h-4 mr-2" />
              保存图片到相册
            </Button>
          </div>

          {/* 分享提示 */}
          <div className="text-center text-sm text-gray-600 bg-white/50 p-4 rounded-lg">
            <Target className="w-5 h-5 text-pink-500 mx-auto mb-2" />
            <p className="mb-1">
              <strong>分享你的成长，激励更多90后小伙伴！</strong>
            </p>
            <p className="text-xs text-gray-500">
              适合发朋友圈、微博、小红书等平台，让更多人看到你的蜕变～
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
