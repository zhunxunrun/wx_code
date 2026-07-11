const app = getApp();
const { minesweeperVersions } = require('../../data/minesweeper-data.js');

Page({
  data: {
    versions: [],
    isVip: false
  },

  onLoad() {
    this.setData({
      versions: minesweeperVersions,
      isVip: app.globalData.isVip
    });
  },

  onShow() {
    this.setData({
      isVip: app.checkVipStatus()
    });
  },

  getCardIcon(id) {
    const icons = {
      basic: '🎮',
      couple: '💕',
      xiuxian: '✨',
      private: '🔥',
      explosive: '💥',
      custom: '✏️'
    };
    return icons[id] || '💣';
  },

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
      url: `/pages/minesweeper-game/minesweeper-game?version=${id}`
    });
  },

  goToVip() {
    wx.navigateTo({
      url: '/pages/vip/vip'
    });
  }
})
