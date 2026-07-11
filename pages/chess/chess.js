const app = getApp();
const { chessData } = require('../../data/chess-data.js');

Page({
  data: {
    version: 'basic',
    versionData: null,
    board: [],
    boyPos: 0,
    girlPos: 0,
    currentTurn: 'boy',
    diceValue: '🎲',
    rolling: false,
    showTask: false,
    currentTask: '',
    showWin: false,
    winner: '',
    pendingPos: 0,
    boyAvatar: '',
    girlAvatar: ''
  },

  onLoad(options) {
    const version = options.version || 'basic';
    const versionData = chessData[version];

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

  // 初始化棋盘 - 回字形47格
  initBoard() {
    const board = [];
    const tasks = this.data.versionData.tasks;

    // 创建47个格子的位置（回字形）
    // 外圈布局
    const positions = this.generateBoardPositions();

    for (let i = 0; i < 47; i++) {
      let type = 'normal';
      let content = '';

      if (i === 0) {
        type = 'start';
        content = '起点';
      } else if (i === 46) {
        type = 'end';
        content = '终点';
      } else if (i === 8 || i === 18 || i === 28 || i === 38) {
        type = 'special';
        content = '✈️';
      } else if (i === 15 || i === 35) {
        type = 'back';
        content = '🔙';
      } else {
        // 普通格子，用可爱的emoji装饰
        const emojis = ['💕', '💗', '💖', '💝', '💕', '💗', '💖', '💝', '💕', '💗'];
        content = emojis[i % emojis.length];
      }

      board.push({
        type,
        content,
        style: positions[i]
      });
    }

    this.setData({ board });
  },

  // 生成棋盘位置样式
  generateBoardPositions() {
    const positions = [];
    const cellSize = 85;

    // 回字形布局，从左下角开始顺时针
    // 第一行：底部从左到右 (0-7)
    for (let i = 0; i < 8; i++) {
      positions.push(`left: ${i * cellSize}rpx; bottom: 0rpx;`);
    }
    // 第二行：右边从下到上 (8-15)
    for (let i = 0; i < 8; i++) {
      positions.push(`right: 0rpx; bottom: ${(i + 1) * cellSize}rpx;`);
    }
    // 第三行：顶部从右到左 (16-23)
    for (let i = 0; i < 8; i++) {
      positions.push(`right: ${(i + 1) * cellSize}rpx; top: 0rpx;`);
    }
    // 第四行：左边从上到下 (24-31)
    for (let i = 0; i < 8; i++) {
      positions.push(`left: 0rpx; top: ${(i + 1) * cellSize}rpx;`);
    }
    // 内圈：底部从左到右 (32-37)
    for (let i = 0; i < 6; i++) {
      positions.push(`left: ${(i + 1) * cellSize}rpx; bottom: ${cellSize}rpx;`);
    }
    // 内圈：右边从下到上 (38-42)
    for (let i = 0; i < 5; i++) {
      positions.push(`right: ${cellSize}rpx; bottom: ${(i + 2) * cellSize}rpx;`);
    }
    // 内圈：顶部从右到左 (43-45)
    for (let i = 0; i < 3; i++) {
      positions.push(`right: ${(i + 2) * cellSize}rpx; top: ${cellSize}rpx;`);
    }
    // 终点 (46)
    positions.push(`left: ${3 * cellSize}rpx; top: ${2 * cellSize}rpx;`);

    return positions;
  },

  // 掷骰子
  rollDice() {
    if (this.data.rolling || this.data.showTask || this.data.showWin) return;

    this.setData({ rolling: true });

    // 骰子动画
    let count = 0;
    const diceAnim = setInterval(() => {
      this.setData({ diceValue: Math.floor(Math.random() * 6) + 1 });
      count++;
      if (count >= 10) {
        clearInterval(diceAnim);

        const finalValue = Math.floor(Math.random() * 6) + 1;
        this.setData({
          diceValue: finalValue,
          rolling: false
        });

        this.movePlayer(finalValue);
      }
    }, 80);
  },

  // 移动玩家
  movePlayer(steps) {
    const currentTurn = this.data.currentTurn;
    const currentPos = currentTurn === 'boy' ? this.data.boyPos : this.data.girlPos;
    let newPos = currentPos + steps;

    // 检查是否到达终点（必须正好到达）
    if (newPos >= 46) {
      if (newPos === 46) {
        // 正好到达终点
        this.setData({
          [currentTurn === 'boy' ? 'boyPos' : 'girlPos']: 46
        });

        setTimeout(() => {
          this.showWin(currentTurn);
        }, 500);
        return;
      } else {
        // 超过了，不能移动
        wx.showToast({
          title: '需要正好到达终点！',
          icon: 'none'
        });
        this.switchTurn();
        return;
      }
    }

    this.setData({
      [currentTurn === 'boy' ? 'boyPos' : 'girlPos']: newPos,
      pendingPos: newPos
    });

    // 检查格子类型
    setTimeout(() => {
      this.checkCell(newPos);
    }, 600);
  },

  // 检查格子类型
  checkCell(pos) {
    const cell = this.data.board[pos];

    if (cell.type === 'special') {
      // 特殊格子：跳5格
      const currentTurn = this.data.currentTurn;
      let newPos = pos + 5;

      if (newPos >= 46) {
        newPos = 46;
      }

      this.setData({
        [currentTurn === 'boy' ? 'boyPos' : 'girlPos']: newPos,
        pendingPos: newPos
      });

      wx.showToast({
        title: '飞机跳5格！',
        icon: 'none'
      });

      setTimeout(() => {
        if (newPos === 46) {
          this.showWin(currentTurn);
        } else {
          this.checkCell(newPos);
        }
      }, 800);

    } else if (cell.type === 'back') {
      // 后退格子：退2格
      const currentTurn = this.data.currentTurn;
      let newPos = pos - 2;

      if (newPos < 0) {
        newPos = 0;
      }

      this.setData({
        [currentTurn === 'boy' ? 'boyPos' : 'girlPos']: newPos,
        pendingPos: newPos
      });

      wx.showToast({
        title: '后退2格～',
        icon: 'none'
      });

      setTimeout(() => {
        this.checkCell(newPos);
      }, 800);

    } else if (cell.type === 'normal') {
      // 普通格子：显示任务
      const tasks = this.data.versionData.tasks;
      const taskIndex = (pos - 1) % tasks.length;
      const task = tasks[taskIndex];

      this.setData({
        showTask: true,
        currentTask: task
      });

    } else {
      // 起点或其他，直接切换
      this.switchTurn();
    }
  },

  // 任务确认
  onTaskConfirm() {
    this.setData({ showTask: false });
    this.switchTurn();
  },

  // 切换回合
  switchTurn() {
    this.setData({
      currentTurn: this.data.currentTurn === 'boy' ? 'girl' : 'boy',
      diceValue: '🎲'
    });
  },

  // 显示胜利
  showWin(winner) {
    this.setData({
      showWin: true,
      winner
    });
  },

  // 重新开始
  restart() {
    this.setData({
      boyPos: 0,
      girlPos: 0,
      currentTurn: 'boy',
      diceValue: '🎲',
      rolling: false,
      showTask: false,
      currentTask: '',
      showWin: false,
      winner: '',
      pendingPos: 0
    });
  },

  // 返回首页
  goBack() {
    wx.navigateBack();
  }
})
