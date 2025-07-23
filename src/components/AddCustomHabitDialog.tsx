"use client";

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { HabitCategory } from '@/types/habit';
import { Plus, Sparkles } from 'lucide-react';

interface AddCustomHabitDialogProps {
  onAddHabit: (habit: {
    name: string;
    icon: string;
    color: string;
    description: string;
    category: HabitCategory;
    isCustom: boolean;
  }) => void;
}

const emojiOptions = [
  '✨', '🌟', '💫', '⭐', '🌸', '🌺', '🌻', '🌷', '🌹', '💐',
  '🦋', '🐝', '🌈', '☀️', '🌙', '⚡', '💖', '💕', '💝', '🎀',
  '🏃‍♀️', '🧘‍♀️', '📚', '✍️', '🎨', '🎵', '🍎', '🥗', '💧', '😴',
  '🏠', '💻', '📱', '☕', '🍵', '🥛', '🧴', '🪴', '📝', '🎯'
];

const colorOptions = [
  { name: '粉色', value: 'bg-pink-100 border-pink-200' },
  { name: '紫色', value: 'bg-purple-100 border-purple-200' },
  { name: '蓝色', value: 'bg-blue-100 border-blue-200' },
  { name: '绿色', value: 'bg-green-100 border-green-200' },
  { name: '黄色', value: 'bg-yellow-100 border-yellow-200' },
  { name: '橙色', value: 'bg-orange-100 border-orange-200' },
  { name: '红色', value: 'bg-red-100 border-red-200' },
  { name: '青色', value: 'bg-cyan-100 border-cyan-200' }
];

const categories: { name: HabitCategory; description: string }[] = [
  { name: '健康管理', description: '身体健康、作息规律相关习惯' },
  { name: '职场进阶', description: '技能提升、工作效率、人脉建设' },
  { name: '精神充电', description: '心理健康、减压放松、精神成长' },
  { name: '理财规划', description: '记账理财、投资学习、财务管理' },
  { name: '社交人脉', description: '维护友情、拓展圈子、社交技能' },
  { name: '兴趣爱好', description: '艺术创作、运动娱乐、个人爱好' },
  { name: '自我提升', description: '学习成长、能力提升、个人发展' },
  { name: '生活品质', description: '生活美学、居家环境、品味提升' }
];

export function AddCustomHabitDialog({ onAddHabit }: AddCustomHabitDialogProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    icon: '✨',
    color: 'bg-pink-100 border-pink-200',
    description: '',
    category: '健康管理' as HabitCategory
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.description.trim()) return;

    onAddHabit({
      ...formData,
      isCustom: true
    });

    setFormData({
      name: '',
      icon: '✨',
      color: 'bg-pink-100 border-pink-200',
      description: '',
      category: '健康管理'
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
          <Plus className="w-5 h-5 mr-2" />
          创建自定义习惯
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[500px] bg-gradient-to-br from-pink-50 to-purple-50 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold text-gray-800 flex items-center justify-center gap-2">
            <Sparkles className="w-6 h-6 text-pink-500" />
            创建你的专属习惯
            <Sparkles className="w-6 h-6 text-pink-500" />
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              习惯名称 *
            </label>
            <Input
              placeholder="例如：每天写感恩日记"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="border-pink-200 focus:border-pink-400"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              选择图标
            </label>
            <div className="grid grid-cols-10 gap-2">
              {emojiOptions.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, icon: emoji }))}
                  className={`p-2 text-xl rounded-lg border-2 transition-all duration-200 hover:scale-110 ${
                    formData.icon === emoji
                      ? 'border-pink-400 bg-pink-100'
                      : 'border-gray-200 hover:border-pink-300'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              选择颜色
            </label>
            <div className="grid grid-cols-4 gap-2">
              {colorOptions.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, color: color.value }))}
                  className={`p-3 rounded-lg border-2 text-sm transition-all duration-200 ${
                    formData.color === color.value
                      ? 'border-pink-400 ring-2 ring-pink-200'
                      : 'border-gray-200 hover:border-pink-300'
                  } ${color.value}`}
                >
                  {color.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              选择分类
            </label>
            <Select
              value={formData.category}
              onValueChange={(value: HabitCategory) =>
                setFormData(prev => ({ ...prev, category: value }))
              }
            >
              <SelectTrigger className="border-pink-200 focus:border-pink-400">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.name} value={category.name}>
                    <div>
                      <div className="font-medium">{category.name}</div>
                      <div className="text-xs text-gray-500">{category.description}</div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              习惯描述 *
            </label>
            <Textarea
              placeholder="描述一下这个习惯对你的意义，让自己更有动力坚持～"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              className="border-pink-200 focus:border-pink-400 min-h-[80px]"
              required
            />
          </div>

          <div className="flex gap-3 pt-4 sticky bottom-0 bg-gradient-to-br from-pink-50 to-purple-50 pb-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="flex-1 border-gray-300"
            >
              取消
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white"
              disabled={!formData.name.trim() || !formData.description.trim()}
            >
              <Sparkles className="w-4 h-4 mr-2" />
              创建习惯
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
