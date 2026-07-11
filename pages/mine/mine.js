const app = getApp();

Page({
  data: {
    userInfo: {},
    isVip: false
  },

  onLoad() {
    this.loadUserInfo();
  },

  onShow() {
    this.loadUserInfo();
  },

  loadUserInfo() {
    const userInfo = app.globalData.userInfo || wx.getStorageSync('userInfo') || {};
    this.setData({
      userInfo,
      isVip: app.checkVipStatus()
    });
  },

  goProfile() {
    wx.navigateTo({
      url: '/pages/profile/profile'
    });
  },

  goVip() {
    wx.navigateTo({
      url: '/pages/vip/vip'
    });
  },

  goShare() {
    wx.navigateTo({
      url: '/pages/share/share'
    });
  },

  goRedeem() {
    wx.navigateTo({
      url: '/pages/redeem/redeem'
    });
  },

  goOrders() {
    wx.navigateTo({
      url: '/pages/orders/orders'
    });
  },

  goRecommend() {
    wx.showToast({
      title: '更多精彩敬请期待',
      icon: 'none'
    });
  },

  goNotifications() {
    wx.navigateTo({
      url: '/pages/notifications/notifications'
    });
  },

  goShareApp() {
    wx.showShareMenu({
      withShareTicket: true
    });
  },

  goHelp() {
    wx.navigateTo({
      url: '/pages/help/help'
    });
  },

  goFeedback() {
    wx.navigateTo({
      url: '/pages/feedback/feedback'
    });
  },

  goContact() {
    wx.navigateTo({
      url: '/pages/contact/contact'
    });
  },

  onShareAppMessage() {
    return {
      title: '情侣时空 - 情侣互动小游戏',
      path: '/pages/index/index'
    };
  }
})
