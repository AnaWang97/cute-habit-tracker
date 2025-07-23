import type { Achievement } from '@/types/habit';

export const achievements: Achievement[] = [
  // 连击相关成就
  {
    id: 'first_week',
    name: '初心不改',
    description: '连续打卡7天！开始就是胜利～',
    icon: '🌱',
    color: 'bg-green-100 border-green-300',
    requirement: {
      type: 'streak',
      value: 7
    }
  },
  {
    id: 'half_month',
    name: '小有所成',
    description: '连续打卡15天！坚持让你闪闪发光✨',
    icon: '⭐',
    color: 'bg-yellow-100 border-yellow-300',
    requirement: {
      type: 'streak',
      value: 15
    }
  },
  {
    id: 'full_month',
    name: '月度达人',
    description: '连续打卡30天！你是习惯养成专家！',
    icon: '🏆',
    color: 'bg-orange-100 border-orange-300',
    requirement: {
      type: 'streak',
      value: 30
    }
  },
  {
    id: 'hundred_days',
    name: '百日坚持',
    description: '连续打卡100天！传说中的毅力小仙女！',
    icon: '💎',
    color: 'bg-purple-100 border-purple-300',
    requirement: {
      type: 'streak',
      value: 100
    }
  },

  // 总完成次数相关
  {
    id: 'hundred_completions',
    name: '百花齐放',
    description: '累计完成100次打卡！小习惯大改变～',
    icon: '🌸',
    color: 'bg-pink-100 border-pink-300',
    requirement: {
      type: 'total_completions',
      value: 100
    }
  },
  {
    id: 'five_hundred_completions',
    name: '习惯大师',
    description: '累计完成500次打卡！你就是生活的艺术家！',
    icon: '🎨',
    color: 'bg-indigo-100 border-indigo-300',
    requirement: {
      type: 'total_completions',
      value: 500
    }
  },

  // 完成率相关
  {
    id: 'perfectionist',
    name: '完美主义',
    description: '完成率达到100%！追求完美的小天使～',
    icon: '💯',
    color: 'bg-rose-100 border-rose-300',
    requirement: {
      type: 'completion_rate',
      value: 100
    }
  },
  {
    id: 'excellent_rate',
    name: '优秀标兵',
    description: '完成率达到90%！你真的超级棒！',
    icon: '🌟',
    color: 'bg-yellow-100 border-yellow-300',
    requirement: {
      type: 'completion_rate',
      value: 90
    }
  },

  // 习惯数量相关
  {
    id: 'habit_collector',
    name: '习惯收集家',
    description: '培养了10个不同的习惯！多才多艺小可爱～',
    icon: '🗂️',
    color: 'bg-blue-100 border-blue-300',
    requirement: {
      type: 'habit_count',
      value: 10
    }
  },

  // 分类相关成就
  {
    id: 'health_master',
    name: '健康管理专家',
    description: '在健康管理分类完成50次打卡！活出精彩人生～',
    icon: '💪',
    color: 'bg-green-100 border-green-300',
    requirement: {
      type: 'category_completions',
      value: 50,
      category: '健康管理'
    }
  },
  {
    id: 'career_master',
    name: '职场精英',
    description: '在职场进阶分类完成50次打卡！升职加薪不是梦！',
    icon: '🚀',
    color: 'bg-blue-100 border-blue-300',
    requirement: {
      type: 'category_completions',
      value: 50,
      category: '职场进阶'
    }
  },
  {
    id: 'wellness_master',
    name: '精神富足者',
    description: '在精神充电分类完成50次打卡！内心强大无敌～',
    icon: '🌟',
    color: 'bg-purple-100 border-purple-300',
    requirement: {
      type: 'category_completions',
      value: 50,
      category: '精神充电'
    }
  },
  {
    id: 'finance_master',
    name: '理财小能手',
    description: '在理财规划分类完成50次打卡！财务自由在路上！',
    icon: '💎',
    color: 'bg-emerald-100 border-emerald-300',
    requirement: {
      type: 'category_completions',
      value: 50,
      category: '理财规划'
    }
  },
  {
    id: 'social_master',
    name: '社交达人',
    description: '在社交人脉分类完成50次打卡！人脉王者就是你！',
    icon: '👑',
    color: 'bg-pink-100 border-pink-300',
    requirement: {
      type: 'category_completions',
      value: 50,
      category: '社交人脉'
    }
  },
  {
    id: 'hobby_master',
    name: '生活艺术家',
    description: '在兴趣爱好分类完成50次打卡！让生活充满创意！',
    icon: '🎨',
    color: 'bg-orange-100 border-orange-300',
    requirement: {
      type: 'category_completions',
      value: 50,
      category: '兴趣爱好'
    }
  }
];
