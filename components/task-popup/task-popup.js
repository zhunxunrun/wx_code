Component({
  properties: {
    show: {
      type: Boolean,
      value: false
    },
    title: {
      type: String,
      value: '任务'
    },
    task: {
      type: String,
      value: ''
    }
  },

  methods: {
    onMaskTap() {
      // 点击遮罩不关闭，必须完成任务
    },
    empty() {
      // 空函数，阻止冒泡
    },
    onConfirm() {
      this.triggerEvent('confirm');
    }
  }
})
