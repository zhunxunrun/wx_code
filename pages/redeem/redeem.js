const app = getApp();

Page({
  data: {
    code: ''
  },

  onCodeInput(e) {
    this.setData({
      code: e.detail.value
    });
  },

  async redeem() {
    if (!this.data.code.trim()) {
      wx.showToast({
        title: '请输入兑换码',
        icon: 'none'
      });
      return;
    }

    wx.showLoading({
      title: '验证中...'
    });

    try {
      // 调用云函数验证卡密
      const res = await wx.cloud.callFunction({
        name: 'redeem',
        data: {
          code: this.data.code.trim()
        }
      });

      wx.hideLoading();

      if (res.result && res.result.success) {
        // 更新本地状态
        app.globalData.isVip = true;
        app.globalData.vipExpireTime = new Date(res.result.expireTime).getTime();

        // 保存到本地
        wx.setStorageSync('isVip', true);
        wx.setStorageSync('vipExpireTime', app.globalData.vipExpireTime);

        wx.showToast({
          title: res.result.message || '兑换成功！',
          icon: 'success'
        });

        setTimeout(() => {
          wx.navigateBack();
        }, 1500);
      } else {
        wx.showToast({
          title: res.result?.message || '兑换失败',
          icon: 'none'
        });
      }
    } catch (e) {
      wx.hideLoading();
      console.error('兑换失败:', e);

      // 云函数调用失败，降级到本地验证（备用方案）
      this.redeemLocal();
    }
  },

  // 本地备用验证方案
  redeemLocal() {
    // 简单演示：VIP666 可以兑换成功
    if (this.data.code.toUpperCase() === 'VIP666') {
      const expireTime = Date.now() + 7 * 24 * 60 * 60 * 1000; // 7天
      app.globalData.isVip = true;
      app.globalData.vipExpireTime = expireTime;
      app.saveUserData();

      wx.showToast({
        title: '兑换成功！',
        icon: 'success'
      });

      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    } else {
      wx.showToast({
        title: '兑换码无效',
        icon: 'none'
      });
    }
  }
})
