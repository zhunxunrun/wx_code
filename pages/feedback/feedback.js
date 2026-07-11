Page({
  data: {
    type: 0,
    typeText: '问题反馈',
    content: '',
    contact: ''
  },

  onContentInput(e) {
    this.setData({
      content: e.detail.value
    });
  },

  onContactInput(e) {
    this.setData({
      contact: e.detail.value
    });
  },

  submit() {
    if (!this.data.content.trim()) {
      wx.showToast({
        title: '请输入反馈内容',
        icon: 'none'
      });
      return;
    }

    wx.showToast({
      title: '提交成功！',
      icon: 'success'
    });

    setTimeout(() => {
      wx.navigateBack();
    }, 1500);
  }
})
