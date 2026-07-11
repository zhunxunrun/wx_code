const app = getApp();

Page({
  data: {
    userInfo: {},
    uploading: false
  },

  onLoad() {
    this.setData({
      userInfo: app.globalData.userInfo || wx.getStorageSync('userInfo') || {}
    });
  },

  // 选择头像
  chooseAvatar() {
    const that = this;
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      async success(res) {
        const tempFilePath = res.tempFiles[0].tempFilePath;
        that.setData({ uploading: true });

        wx.showLoading({
          title: '上传中...'
        });

        try {
          // 上传头像到云存储
          const cloudPath = 'avatars/' + Date.now() + '-' + Math.random().toString(36).substr(2, 9) + '.jpg';
          const uploadRes = await wx.cloud.uploadFile({
            cloudPath: cloudPath,
            filePath: tempFilePath,
          });

          // 更新头像
          that.setData({
            'userInfo.avatar': uploadRes.fileID,
            uploading: false
          });

          wx.hideLoading();
          wx.showToast({
            title: '上传成功',
            icon: 'success'
          });
        } catch (e) {
          console.error('上传失败:', e);
          wx.hideLoading();
          // 上传失败，还是用本地图片
          that.setData({
            'userInfo.avatar': tempFilePath,
            uploading: false
          });
          wx.showToast({
            title: '上传失败，使用本地图片',
            icon: 'none'
          });
        }
      }
    });
  },

  onNicknameInput(e) {
    this.setData({
      'userInfo.nickname': e.detail.value
    });
  },

  async saveProfile() {
    app.globalData.userInfo = this.data.userInfo;

    wx.showLoading({
      title: '保存中...'
    });

    try {
      // 保存到本地和云端
      await app.saveUserData();

      wx.hideLoading();
      wx.showToast({
        title: '保存成功',
        icon: 'success'
      });

      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    } catch (e) {
      wx.hideLoading();
      wx.showToast({
        title: '保存失败',
        icon: 'none'
      });
    }
  }
})
