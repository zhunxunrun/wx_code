const app = getApp();
const { chessVersions } = require('../../data/chess-data.js');

Page({
  data: {
    versions: [],
    isVip: false
  },

  onLoad() {
    this.setData({
      versions: chessVersions,
      isVip: app.globalData.isVip
    });
  },

  onShow() {
    this.setData({
      isVip: app.checkVipStatus()
    });
  },

  // 获取卡片图标
  getCardIcon(id) {
    const icons = {
      basic: '🎮',
      couple: '💕',
      xiuxian: '✨',
      private: '🔥',
      explosive: '💥',
      baihe: '🌸',
      sm: '⛓️',
      karaoke: '🎤',
      drinking1: '🍺',
      drinking2: '🥂',
      drinking3: '🍻',
      deeptalk: '💬',
      longdistance: '🌍',
      custom: '✏️'
    };
    return icons[id] || '🎲';
  },

  // 选择版本
  selectVersion(e) {
    const id = e.currentTarget.dataset.id;
    const free = e.currentTarget.dataset.free;

    if (!free && !this.data.isVip) {
      wx.showToast({
        title: '请先开通VIP',
        icon: 'none'
      });
      setTimeout(() => {
        this.goToVip();
      }, 1500);
      return;
    }

    wx.navigateTo({
      url: `/pages/chess/chess?version=${id}`
    });
  },

  // 跳转到VIP页面
  goToVip() {
    wx.navigateTo({
      url: '/pages/vip/vip'
    });
  }
})
