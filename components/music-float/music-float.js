Component({
  properties: {
    // 是否显示
    show: {
      type: Boolean,
      value: true
    }
  },

  data: {
    playing: false,
    hidden: false,
    floatTimer: null
  },

  lifetimes: {
    attached() {
      // 5秒后自动隐藏一半
      this.data.floatTimer = setTimeout(() => {
        this.setData({ hidden: true });
      }, 5000);
    },
    detached() {
      if (this.data.floatTimer) {
        clearTimeout(this.data.floatTimer);
      }
      this.stopMusic();
    }
  },

  methods: {
    // 切换浮窗显示
    toggleFloat() {
      if (this.data.hidden) {
        this.setData({ hidden: false });
      }
    },

    // 切换音乐
    toggleMusic(e) {
      e.stopPropagation();
      const newPlaying = !this.data.playing;
      this.setData({ playing: newPlaying });

      if (newPlaying) {
        this.playMusic();
      } else {
        this.stopMusic();
      }

      // 触发父组件事件
      this.triggerEvent('musicChange', { playing: newPlaying });
    },

    // 播放音乐（这里用占位，你后面可以换成真实的音乐文件）
    playMusic() {
      // wx.createInnerAudioContext() 可以用来播放音乐
      console.log('音乐开始播放');
    },

    // 停止音乐
    stopMusic() {
      console.log('音乐停止');
    }
  }
})
