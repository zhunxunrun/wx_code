const app = getApp();
const { adventureVersions } = require('../../data/adventure-data.js');

Page({
  data: {
    versions: [],
    isVip: false
  },

  onLoad() {
    this.setData({
      versions: adventureVersions,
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
      spicy: '🔥',
      mild: '🌸',
      wild: '💥',
      extreme: '⛓️',
      longdistance: '🌍',
      deeptalk: '💬',
      karaoke: '🎤',
      drinking1: '🍺',
      drinking2: '🥂',
      drinking3: '🍻',
      custom: '✏️'
    };
    return icons[id] || '🎲';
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
      url: `/pages/adventure-game/adventure-game?version=${id}`
    });
  },

  goToVip() {
    wx.navigateTo({
      url: '/pages/vip/vip'
    });
  }
})
