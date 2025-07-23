// AI激励金句服务
import type { Habit, HabitCompletion } from '@/types/habit';
export interface MotivationalQuote {
  text: string;
  author?: string;
  category: 'morning' | 'achievement' | 'persistence' | 'growth' | 'weekend' | 'evening';
}

const quotes: MotivationalQuote[] = [
  // 早晨激励
  {
    text: "新的一天，新的开始，新的可能性在等待着你！",
    category: 'morning'
  },
  {
    text: "每个清晨都是上天给你的一份礼物，好好珍惜吧～",
    category: 'morning'
  },
  {
    text: "早起的你已经赢过了90%的同龄人，今天也要加油哦！",
    category: 'morning'
  },

  // 成就激励
  {
    text: "又完成了一个小目标！你真的很棒，继续保持这份坚持！",
    category: 'achievement'
  },
  {
    text: "每一次打卡都是对更好自己的投资，今天的你比昨天又进步了一点！",
    category: 'achievement'
  },
  {
    text: "成功不是一蹴而就的，而是每天一点点积累出来的，你正在路上！",
    category: 'achievement'
  },

  // 坚持激励
  {
    text: "坚持是世界上最难也最值得的事情，你已经在做了！",
    category: 'persistence'
  },
  {
    text: "习惯的力量是复利的，今天的坚持就是明天的收获！",
    category: 'persistence'
  },
  {
    text: "别小看每天的一小步，积累起来就是人生的一大步！",
    category: 'persistence'
  },

  // 成长激励
  {
    text: "学习是一辈子的事情，今天学到的每一点都让你更强大！",
    category: 'growth'
  },
  {
    text: "投资自己永远不会亏本，你在为未来的自己加码！",
    category: 'growth'
  },
  {
    text: "技能在手，天下我有！继续提升自己，机会总是青睐有准备的人！",
    category: 'growth'
  },

  // 周末激励
  {
    text: "周末也不忘记提升自己，这就是优秀的人和普通人的差距！",
    category: 'weekend'
  },
  {
    text: "趁着周末给自己充充电，下周的你会感谢现在努力的自己！",
    category: 'weekend'
  },

  // 晚上激励
  {
    text: "今天的任务完成了，给辛苦一天的自己一个大大的拥抱！",
    category: 'evening'
  },
  {
    text: "回顾今天的收获，为明天制定新的计划，你真的很棒！",
    category: 'evening'
  }
];

// 90后专属金句
const ninetiesdQuotes: MotivationalQuote[] = [
  {
    text: "30岁前的每一天都很珍贵，不要浪费在迷茫和焦虑上！",
    category: 'growth'
  },
  {
    text: "别让年龄成为借口，90后的我们正值人生最好的时光！",
    category: 'achievement'
  },
  {
    text: "房贷车贷工作压力都不算什么，保持学习的心态最重要！",
    category: 'persistence'
  },
  {
    text: "比同龄人多一点坚持，就能获得不一样的人生！",
    category: 'morning'
  },
  {
    text: "在这个内卷的时代，持续学习就是最好的反内卷！",
    category: 'growth'
  },
  {
    text: "副业、理财、技能提升，90后的我们要多线程发展！",
    category: 'achievement'
  },
  {
    text: "今天的努力是为了明天有更多选择的权利！",
    category: 'persistence'
  },
  {
    text: "不要被短视频和游戏偷走你的时间，投资自己才是王道！",
    category: 'evening'
  }
];

export class AIMotivationService {
  private static instance: AIMotivationService;

  static getInstance(): AIMotivationService {
    if (!AIMotivationService.instance) {
      AIMotivationService.instance = new AIMotivationService();
    }
    return AIMotivationService.instance;
  }

  // 根据时间和完成情况生成激励语
  generateQuote(context: {
    timeOfDay: 'morning' | 'afternoon' | 'evening';
    completionRate: number;
    currentStreak: number;
    isWeekend: boolean;
    userName: string;
  }): MotivationalQuote {
    const { timeOfDay, completionRate, currentStreak, isWeekend, userName } = context;

    let availableQuotes: MotivationalQuote[] = [];

    // 根据时间选择基础金句库
    if (timeOfDay === 'morning') {
      availableQuotes = [...quotes.filter(q => q.category === 'morning'), ...ninetiesdQuotes.filter(q => q.category === 'morning')];
    } else if (timeOfDay === 'evening') {
      availableQuotes = [...quotes.filter(q => q.category === 'evening'), ...ninetiesdQuotes.filter(q => q.category === 'evening')];
    } else {
      availableQuotes = [...quotes, ...ninetiesdQuotes];
    }

    // 根据完成率调整金句类型
    if (completionRate >= 80) {
      availableQuotes = availableQuotes.filter(q => q.category === 'achievement');
    } else if (completionRate >= 50) {
      availableQuotes = availableQuotes.filter(q => q.category === 'persistence' || q.category === 'growth');
    }

    // 周末特殊处理
    if (isWeekend) {
      const weekendQuotes = quotes.filter(q => q.category === 'weekend');
      if (weekendQuotes.length > 0) {
        availableQuotes = [...availableQuotes, ...weekendQuotes];
      }
    }

    // 如果连击数较高，优先选择成就类金句
    if (currentStreak >= 7) {
      const achievementQuotes = availableQuotes.filter(q => q.category === 'achievement');
      if (achievementQuotes.length > 0) {
        availableQuotes = achievementQuotes;
      }
    }

    // 随机选择一个金句
    const selectedQuote = availableQuotes[Math.floor(Math.random() * availableQuotes.length)] || quotes[0];

    // 个性化处理，加入用户名
    const personalizedText = this.personalizeQuote(selectedQuote.text, userName, context);

    return {
      ...selectedQuote,
      text: personalizedText
    };
  }

  private personalizeQuote(text: string, userName: string, context: { timeOfDay: string; completionRate: number; currentStreak: number; isWeekend: boolean }): string {
    // 简单的个性化处理
    const personalizedTexts = [
      `${userName}，${text}`,
      `${text} 加油，${userName}！`,
      `嗨${userName}～ ${text}`,
      text // 有时候不加名字也很好
    ];

    return personalizedTexts[Math.floor(Math.random() * personalizedTexts.length)];
  }

  // 生成每日专属金句
  generateDailyQuote(userName: string, habits: Habit[], completions: HabitCompletion[]): MotivationalQuote {
    const now = new Date();
    const hour = now.getHours();
    const isWeekend = now.getDay() === 0 || now.getDay() === 6;

    let timeOfDay: 'morning' | 'afternoon' | 'evening';
    if (hour < 12) timeOfDay = 'morning';
    else if (hour < 18) timeOfDay = 'afternoon';
    else timeOfDay = 'evening';

    const todayCompletions = completions.filter(c => {
      const today = new Date().toISOString().split('T')[0];
      return c.date === today && c.completed;
    });

    const completionRate = habits.length > 0 ? (todayCompletions.length / habits.length) * 100 : 0;

    // 简单计算当前连击（这里简化处理）
    let currentStreak = 0;
    const recentCompletions = completions.slice(-7); // 最近7天
    if (recentCompletions.length > 0) {
      currentStreak = Math.floor(Math.random() * 10); // 简化处理
    }

    return this.generateQuote({
      timeOfDay,
      completionRate,
      currentStreak,
      isWeekend,
      userName
    });
  }
}
