// 生活记录主题 - 聚焦于捕捉日常生活的美好瞬间
export const LIFE_THEMES = [
  {
    title: "今日的阳光",
    description: "记录今天光线最美的那一刻，可以是洒在桌上的晨光，或是傍晚的金色余晖。",
    prompt: "寻找今天让你感到温暖的光线，它可能出现在任何角落。",
    category: "光影",
  },
  {
    title: "一杯饮品",
    description: "拍下你今天喝的第一杯/最后一杯饮品，记录这个小小的仪式感。",
    prompt: "咖啡、茶、果汁...它陪伴了你怎样的时刻？",
    category: "日常",
  },
  {
    title: "路过的风景",
    description: "今天上班/上学/出门路上，有什么让你想停下脚步的画面？",
    prompt: "不用刻意寻找，只是记录你路过时被触动的瞬间。",
    category: "街景",
  },
  {
    title: "今日色彩",
    description: "寻找今天你周围出现最多的颜色，或者让你心情愉悦的色彩组合。",
    prompt: "颜色会影响心情，记录让你感觉美好的色彩搭配。",
    category: "色彩",
  },
  {
    title: "一个细节",
    description: "发现生活中容易被忽略的小细节：一朵路边的花、老物件的纹理、雨后的水珠。",
    prompt: "放慢脚步，观察那些微小而美好的事物。",
    category: "细节",
  },
  {
    title: "今天的天空",
    description: "抬头看看今天的天空是什么样子，每一天都不一样。",
    prompt: "清晨、正午、傍晚或夜晚，天空总有值得记录的瞬间。",
    category: "自然",
  },
  {
    title: "我的桌面",
    description: "记录你工作、学习或用餐时的桌面，它反映了此刻的你。",
    prompt: "杂乱也好，整齐也罢，这就是真实的生活。",
    category: "空间",
  },
  {
    title: "一餐饭",
    description: "拍下今天的一顿饭，不必是精致大餐，日常便饭也值得记录。",
    prompt: "食物承载着生活的味道和回忆。",
    category: "美食",
  },
  {
    title: "窗外的世界",
    description: "透过你身边的窗户看出去，外面是什么样的景象？",
    prompt: "窗户是观察世界的画框，记录你的独特视角。",
    category: "视角",
  },
  {
    title: "温暖的角落",
    description: "拍下家里或常去的地方让你感到舒适温馨的角落。",
    prompt: "那个让你想窝着不动的地方，是属于你的小确幸。",
    category: "空间",
  },
  {
    title: "今日植物",
    description: "记录你遇见的植物，可以是窗台的绿植、路边的野花或公园的大树。",
    prompt: "植物总是静静生长，它们的生命力值得记录。",
    category: "自然",
  },
  {
    title: "光与影",
    description: "寻找有趣的光影效果，阳光穿过百叶窗、树叶间隙、或者建筑投下的影子。",
    prompt: "光影游戏无处不在，等你发现。",
    category: "光影",
  },
  {
    title: "手边的物品",
    description: "拍下此刻你手边最近的物品，它为什么会在这里？",
    prompt: "每个物品都有它的故事，记录这个随机的相遇。",
    category: "物件",
  },
  {
    title: "今天的足迹",
    description: "拍下你今天走过的路、停留的地方或者鞋子踩过的地面。",
    prompt: "你的脚步带你去了哪里？记录这段旅程。",
    category: "街景",
  },
];

// 根据日期获取今日主题
export const getTodayTheme = () => {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
  const index = dayOfYear % LIFE_THEMES.length;
  return LIFE_THEMES[index];
};

// 风格推荐
export const STYLE_REFERENCES = [
  {
    name: "日系清新",
    description: "高曝光、低对比度、淡雅色调",
    tips: ["保持画面明亮通透", "使用大光圈虚化背景", "选择简洁干净的背景"],
  },
  {
    name: "胶片质感",
    description: "颗粒感、复古色调、自然氛围",
    tips: ["适当增加颗粒感", "降低高光、提升阴影", "偏暖或偏青的色调"],
  },
  {
    name: "极简主义",
    description: "留白、简洁、突出主体",
    tips: ["大面积留白", "减少画面元素", "注重线条和形状"],
  },
  {
    name: "温暖治愈",
    description: "暖色调、柔和光线、舒适感",
    tips: ["寻找自然光源", "偏暖的白平衡", "捕捉温馨瞬间"],
  },
];
