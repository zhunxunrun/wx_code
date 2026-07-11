Component({
  properties: {
    current: {
      type: Number,
      value: 0
    }
  },

  methods: {
    switchTab(e) {
      const path = e.currentTarget.dataset.path;
      const index = e.currentTarget.dataset.index;

      if (this.data.current === index) return;

      wx.switchTab({
        url: path,
        fail: () => {
          wx.reLaunch({
            url: path
          });
        }
      });
    }
  }
})
