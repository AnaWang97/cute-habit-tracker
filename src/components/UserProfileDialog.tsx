"use client";

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { UserProfile } from '@/types/habit';
import { User, Camera, Sparkles, Edit } from 'lucide-react';

interface UserProfileDialogProps {
  userProfile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
}

const avatarOptions = [
  '👧', '👦', '👩', '👨', '👩‍💻', '👨‍💻', '👩‍🎨', '👨‍🎨',
  '👩‍🌾', '👨‍🌾', '👩‍🍳', '👨‍🍳', '👩‍🎓', '👨‍🎓', '👩‍💼', '👨‍💼',
  '🦄', '🌟', '🌸', '🦋', '🌺', '🐱', '🐶', '🐰',
  '🌞', '🌙', '⭐', '💫', '🌈', '☀️', '🌻', '🦊'
];

export function UserProfileDialog({ userProfile, onUpdateProfile }: UserProfileDialogProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: userProfile.name,
    avatar: userProfile.avatar,
    motto: userProfile.motto || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    onUpdateProfile({
      ...userProfile,
      name: formData.name.trim(),
      avatar: formData.avatar,
      motto: formData.motto.trim()
    });

    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="flex items-center gap-2 text-white hover:bg-white/10">
          <div className="text-2xl">{userProfile.avatar}</div>
          <div className="text-left">
            <div className="text-sm font-medium">{userProfile.name}</div>
            <div className="text-xs opacity-75">点击编辑</div>
          </div>
          <Edit className="w-4 h-4 opacity-75" />
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[500px] bg-gradient-to-br from-pink-50 to-purple-50">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold text-gray-800 flex items-center justify-center gap-2">
            <User className="w-6 h-6 text-pink-500" />
            我的信息
            <Sparkles className="w-6 h-6 text-pink-500" />
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              昵称 *
            </label>
            <Input
              placeholder="请输入你的昵称"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="border-pink-200 focus:border-pink-400"
              required
              maxLength={20}
            />
            <div className="text-xs text-gray-500 mt-1">
              {formData.name.length}/20 个字符
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block flex items-center gap-2">
              <Camera className="w-4 h-4" />
              选择头像
            </label>
            <div className="grid grid-cols-8 gap-2">
              {avatarOptions.map((avatar) => (
                <button
                  key={avatar}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, avatar }))}
                  className={`p-3 text-2xl rounded-lg border-2 transition-all duration-200 hover:scale-110 ${
                    formData.avatar === avatar
                      ? 'border-pink-400 bg-pink-100 ring-2 ring-pink-200'
                      : 'border-gray-200 hover:border-pink-300'
                  }`}
                >
                  {avatar}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              个性签名
            </label>
            <Textarea
              placeholder="分享一句激励自己的话～"
              value={formData.motto}
              onChange={(e) => setFormData(prev => ({ ...prev, motto: e.target.value }))}
              className="border-pink-200 focus:border-pink-400 min-h-[80px]"
              maxLength={100}
            />
            <div className="text-xs text-gray-500 mt-1">
              {formData.motto.length}/100 个字符
            </div>
          </div>

          <div className="flex gap-3 pt-4">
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
              disabled={!formData.name.trim()}
            >
              <Sparkles className="w-4 h-4 mr-2" />
              保存
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
