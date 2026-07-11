// 扫雷题库数据
const minesweeperData = {
  // 基础版 - 免费轻度
  basic: {
    name: '基础版玩法',
    free: true,
    tasks: [
      '做5个俯卧撑',
      '学猫叫',
      '说一个笑话',
      '唱一首歌',
      '做一个鬼脸',
      '跳一段舞',
      '说一句土味情话',
      '学狗叫10秒',
      '念绕口令',
      '模仿一个动物'
    ]
  },
  // 情侣版
  couple: {
    name: '情侣版玩法',
    free: false,
    tasks: [
      '给对方一个拥抱',
      '亲吻对方额头',
      '牵对方的手',
      '说一句情话',
      '给对方唱歌',
      '喂对方吃东西',
      '帮对方按摩',
      '夸对方一句',
      '跟对方撒娇',
      '给对方飞吻'
    ]
  },
  // 修仙版
  xiuxian: {
    name: '修仙定制版',
    free: false,
    tasks: [
      '道友请受我一拜',
      '一起打坐10秒',
      '喊对方"上仙"',
      '说一句修仙台词',
      '比划御剑飞行',
      '喊对方"师尊"',
      '做修炼姿势',
      '说"金丹期修士参见"',
      '比划结印手势',
      '说"吾道不孤"'
    ]
  },
  // 私密版
  private: {
    name: '私密版玩法',
    free: false,
    tasks: [
      '脱一件衣服',
      '吻对方脖子',
      '摸对方胸',
      '咬对方耳朵',
      '舌吻10秒',
      '摸对方大腿',
      '亲对方锁骨',
      '摸对方屁股',
      '说一句骚话',
      '揉对方胸10秒'
    ]
  },
  // 炸裂版
  explosive: {
    name: '炸裂版玩法',
    free: false,
    tasks: [
      '脱光上衣',
      '舌吻30秒',
      '摸对方隐私部位',
      '说最骚的话',
      '把对方压在身下',
      '亲对方私处',
      '脱对方内裤',
      '摸自己给对方看',
      '现场激吻',
      '脱对方全部衣服'
    ]
  },
  // 自定义版
  custom: {
    name: '自定义玩法',
    free: false,
    tasks: [
      '自定义惩罚1',
      '自定义惩罚2',
      '自定义惩罚3',
      '自定义惩罚4',
      '自定义惩罚5',
      '自定义惩罚6',
      '自定义惩罚7',
      '自定义惩罚8',
      '自定义惩罚9',
      '自定义惩罚10'
    ]
  }
};

// 版本列表（首页展示顺序）
const minesweeperVersions = [
  { id: 'basic', ...minesweeperData.basic },
  { id: 'couple', ...minesweeperData.couple },
  { id: 'xiuxian', ...minesweeperData.xiuxian },
  { id: 'private', ...minesweeperData.private },
  { id: 'explosive', ...minesweeperData.explosive },
  { id: 'custom', ...minesweeperData.custom }
];

module.exports = {
  minesweeperData,
  minesweeperVersions
};
