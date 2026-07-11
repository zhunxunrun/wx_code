Page({
  goRedeem() {
    wx.navigateTo({
      url: '/pages/redeem/redeem'
    });
  },

  goShare() {
    wx.navigateTo({
      url: '/pages/share/share'
    });
  }
})
