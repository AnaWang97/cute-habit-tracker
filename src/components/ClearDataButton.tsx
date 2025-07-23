"use client";

import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

interface ClearDataButtonProps {
  onClear: () => void;
}

export function ClearDataButton({ onClear }: ClearDataButtonProps) {
  const handleClear = () => {
    if (confirm('确定要清除所有数据并重置应用吗？这个操作无法撤销。')) {
      localStorage.removeItem('cute-habits');
      localStorage.removeItem('cute-habit-completions');
      localStorage.removeItem('cute-user-progress');
      localStorage.removeItem('cute-user-profile');
      onClear();
      window.location.reload();
    }
  };

  return (
    <Button
      onClick={handleClear}
      variant="outline"
      size="sm"
      className="border-red-300 text-red-600 hover:bg-red-50"
    >
      <Trash2 className="w-4 h-4 mr-2" />
      重置数据
    </Button>
  );
}
