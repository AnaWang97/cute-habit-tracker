import type { Habit } from '@/types/habit';

export const defaultHabits: Omit<Habit, 'id' | 'createdAt'>[] = [
  // 健康管理
  {
    name: '早起打卡',
    icon: '☀️',
    color: 'bg-yellow-100 border-yellow-200',
    description: '早起的鸟儿有虫吃，养成早起习惯迎接美好一天！',
    category: '健康管理',
    isCustom: false
  },
  {
    name: '运动健身',
    icon: '💪',
    color: 'bg-orange-100 border-orange-200',
    description: '每天运动30分钟，保持身材，释放工作压力～',
    category: '健康管理',
    isCustom: false
  },
  {
    name: '健康饮食',
    icon: '🥗',
    color: 'bg-green-100 border-green-200',
    description: '告别外卖，自己动手做营养餐，身体是革命的本钱！',
    category: '健康管理',
    isCustom: false
  },
  {
    name: '充足睡眠',
    icon: '😴',
    color: 'bg-purple-100 border-purple-200',
    description: '早睡早起，拒绝熬夜，给肌肤和大脑充分休息时间！',
    category: '健康管理',
    isCustom: false
  },

  // 职场进阶
  {
    name: '技能学习',
    icon: '📈',
    color: 'bg-blue-100 border-blue-200',
    description: '每天学习新技能，提升职场竞争力，升职加薪指日可待！',
    category: '职场进阶',
    isCustom: false
  },
  {
    name: '工作总结',
    icon: '📋',
    color: 'bg-indigo-100 border-indigo-200',
    description: '每日复盘工作得失，积累经验，让明天更高效！',
    category: '职场进阶',
    isCustom: false
  },
  {
    name: '人脉维护',
    icon: '🤝',
    color: 'bg-teal-100 border-teal-200',
    description: '主动联系同事朋友，维护人际关系，机会总是给有准备的人！',
    category: '职场进阶',
    isCustom: false
  },

  // 精神充电
  {
    name: '冥想减压',
    icon: '🧘',
    color: 'bg-pink-100 border-pink-200',
    description: '每天10分钟冥想，缓解焦虑，找回内心平静！',
    category: '精神充电',
    isCustom: false
  },
  {
    name: '阅读充电',
    icon: '📚',
    color: 'bg-amber-100 border-amber-200',
    description: '读书丰富精神世界，在书海中寻找人生答案！',
    category: '精神充电',
    isCustom: false
  },
  {
    name: '音乐放松',
    icon: '🎵',
    color: 'bg-rose-100 border-rose-200',
    description: '听音乐放松心情，让美妙旋律洗涤疲惫的心灵～',
    category: '精神充电',
    isCustom: false
  },

  // 理财规划
  {
    name: '记账理财',
    icon: '💰',
    color: 'bg-emerald-100 border-emerald-200',
    description: '每笔支出都要记录，理性消费，为未来攒下第一桶金！',
    category: '理财规划',
    isCustom: false
  },
  {
    name: '投资学习',
    icon: '📊',
    color: 'bg-cyan-100 border-cyan-200',
    description: '学习投资理财知识，让钱为你工作，实现财务自由！',
    category: '理财规划',
    isCustom: false
  },

  // 社交人脉
  {
    name: '联系朋友',
    icon: '👫',
    color: 'bg-violet-100 border-violet-200',
    description: '主动联系老朋友，维护友情，在忙碌中不忘珍贵的友谊！',
    category: '社交人脉',
    isCustom: false
  },
  {
    name: '拓展圈子',
    icon: '🌐',
    color: 'bg-sky-100 border-sky-200',
    description: '参加活动认识新朋友，扩大社交圈，人脉就是财脉！',
    category: '社交人脉',
    isCustom: false
  },

  // 兴趣爱好
  {
    name: '创意时光',
    icon: '🎨',
    color: 'bg-fuchsia-100 border-fuchsia-200',
    description: '培养艺术爱好，画画、手工、摄影，让生活更有色彩！',
    category: '兴趣爱好',
    isCustom: false
  },
  {
    name: '运动爱好',
    icon: '🏸',
    color: 'bg-lime-100 border-lime-200',
    description: '坚持喜欢的运动，羽毛球、瑜伽、跑步，健康快乐两不误！',
    category: '兴趣爱好',
    isCustom: false
  },

  // 自我提升
  {
    name: '写作表达',
    icon: '✍️',
    color: 'bg-slate-100 border-slate-200',
    description: '记录生活感悟，提升文字表达能力，让思想更有深度！',
    category: '自我提升',
    isCustom: false
  },
  {
    name: '英语学习',
    icon: '🌍',
    color: 'bg-red-100 border-red-200',
    description: '每天背单词练口语，提升英语水平，为职业发展加分！',
    category: '自我提升',
    isCustom: false
  },

  // 生活品质
  {
    name: '护肤保养',
    icon: '✨',
    color: 'bg-pink-100 border-pink-200',
    description: '精致护肤，保持年轻状态，让岁月在脸上留下温柔痕迹！',
    category: '生活品质',
    isCustom: false
  },
  {
    name: '整理收纳',
    icon: '🏠',
    color: 'bg-gray-100 border-gray-200',
    description: '保持居住环境整洁，物品井然有序，心情也会更美好！',
    category: '生活品质',
    isCustom: false
  }
];
