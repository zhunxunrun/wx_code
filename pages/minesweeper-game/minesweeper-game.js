const app = getApp();
const { minesweeperData } = require('../../data/minesweeper-data.js');

Page({
  data: {
    version: 'basic',
    versionData: null,
    board: [],
    currentTurn: 'boy',
    bombCount: 3,
    plantingBomb: false,
    showTask: false,
    currentTask: '',
    showHelpPopup: false,
    boyAvatar: '',
    girlAvatar: ''
  },

  onLoad(options) {
    const version = options.version || 'basic';
    const versionData = minesweeperData[version];

    // 获取用户头像
    const userInfo = app.globalData.userInfo || wx.getStorageSync('userInfo') || {};

    this.setData({
      version,
      versionData,
      boyAvatar: userInfo.avatar || '',
      girlAvatar: userInfo.avatar || ''
    });

    this.initBoard();
  },

  // 初始化棋盘 - 8行6列 = 48格
  initBoard() {
    const board = [];
    const mineCount = 20; // 20个地雷

    // 先创建空棋盘
    for (let i = 0; i < 48; i++) {
      board.push({
        revealed: false,
        isMine: false,
        hasBomb: false
      });
    }

    // 随机放置地雷
    let placed = 0;
    while (placed < mineCount) {
      const idx = Math.floor(Math.random() * 48);
      if (!board[idx].isMine) {
        board[idx].isMine = true;
        placed++;
      }
    }

    this.setData({ board });
  },

  // 点击格子
  tapCell(e) {
    const index = e.currentTarget.dataset.index;
    const cell = this.data.board[index];

    if (cell.revealed) return;

    if (this.data.plantingBomb) {
      // 放置炸弹
      const board = this.data.board;
      board[index].hasBomb = true;
      board[index].isMine = false; // 不是地雷，是炸弹
      this.setData({
        board,
        plantingBomb: false,
        bombCount: this.data.bombCount - 1
      });
      wx.showToast({
        title: '炸弹已放置！',
        icon: 'none'
      });
      return;
    }

    // 翻开格子
    const board = this.data.board;
    board[index].revealed = true;

    this.setData({ board });

    if (cell.isMine || cell.hasBomb) {
      // 踩到雷或炸弹
      setTimeout(() => {
        this.triggerTask();
      }, 400);
    } else {
      // 安全，切换回合
      this.switchTurn();
    }
  },

  // 触发惩罚任务
  triggerTask() {
    const tasks = this.data.versionData.tasks;
    const task = tasks[Math.floor(Math.random() * tasks.length)];

    this.setData({
      showTask: true,
      currentTask: task
    });
  },

  // 任务确认
  onTaskConfirm() {
    this.setData({ showTask: false });
    this.switchTurn();
  },

  // 切换回合
  switchTurn() {
    this.setData({
      currentTurn: this.data.currentTurn === 'boy' ? 'girl' : 'boy'
    });
  },

  // 开始放置炸弹
  startPlantBomb() {
    this.setData({ plantingBomb: true });
  },

  // 取消放置炸弹
  cancelPlantBomb() {
    this.setData({ plantingBomb: false });
  },

  // 显示帮助
  showHelp() {
    this.setData({ showHelpPopup: true });
  },

  // 关闭帮助
  closeHelp() {
    this.setData({ showHelpPopup: false });
  },

  // 空函数阻止冒泡
  empty() {},

  // 结束游戏
  endGame() {
    wx.navigateBack();
  }
})
