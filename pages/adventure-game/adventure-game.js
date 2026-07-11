const app = getApp();
const { adventureData } = require('../../data/adventure-data.js');

Page({
  data: {
    version: 'basic',
    versionData: null,
    phase: 'start', // start, selected, choice, result
    spinning: false,
    selectedPlayer: '',
    selectedAvatar: '',
    boyAvatar: '',
    girlAvatar: '',
    resultType: '',
    resultContent: '',
    showChoices: false
  },

  onLoad(options) {
    const version = options.version || 'basic';
    const versionData = adventureData[version];

    // 获取用户头像
    const userInfo = app.globalData.userInfo || wx.getStorageSync('userInfo') || {};

    this.setData({
      version,
      versionData,
      boyAvatar: userInfo.avatar || '',
      girlAvatar: userInfo.avatar || '' // 可以让用户设置不同的头像，这里先用同一个
    });
  },

  // 开始游戏
  startGame() {
    if (this.data.spinning) return;

    this.setData({ spinning: true });

    // 更慢的旋转动画
    setTimeout(() => {
      // 随机选择
      const random = Math.floor(Math.random() * 200);
      const selectedPlayer = random < 100 ? 'boy' : 'girl';
      const selectedAvatar = selectedPlayer === 'boy' ? this.data.boyAvatar : this.data.girlAvatar;

      this.setData({
        spinning: false,
        selectedPlayer,
        selectedAvatar,
        phase: 'selected'
      });

      // 显示选中的玩家后，打开幕布显示选项
      setTimeout(() => {
        this.setData({
          phase: 'choice',
          showChoices: true
        });
      }, 1000);

    }, 2000); // 旋转2秒
  },

  // 选择真心话大冒险
  selectChoice(e) {
    const type = e.currentTarget.dataset.type;
    const data = this.data.versionData;
    const list = type === 'truth' ? data.truth : data.dare;
    const content = list[Math.floor(Math.random() * list.length)];

    this.setData({
      resultType: type,
      resultContent: content,
      phase: 'result',
      showChoices: false
    });
  },

  // 下一轮
  nextRound() {
    this.setData({
      phase: 'start',
      selectedPlayer: '',
      resultType: '',
      resultContent: '',
      showChoices: false
    });
  },

  // 结束游戏
  endGame() {
    wx.navigateBack();
  }
})
