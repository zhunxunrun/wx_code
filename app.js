App({
  globalData: {
    userInfo: null,
    isVip: false,
    vipExpireTime: null,
    musicPlaying: false,
    shareCount: 0,
    openid: null,
    cloudReady: false
  },

  onLaunch() {
    // 初始化云开发
    this.initCloud();
  },

  // 初始化云开发
  initCloud() {
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力');
      wx.showToast({
        title: '微信版本过低',
        icon: 'none'
      });
      return;
    }

    wx.cloud.init({
      env: 'your-env-id', // 用户需要把这个换成自己的云环境ID
      traceUser: true,
    });

    this.globalData.cloudReady = true;
    console.log('云开发初始化完成');

    // 尝试登录
    this.login();
  },

  // 登录
  async login() {
    wx.showLoading({
      title: '登录中...',
      mask: true
    });

    try {
      // 调用云函数登录
      const res = await wx.cloud.callFunction({
        name: 'login',
      });

      if (res.result && res.result.openid) {
        this.globalData.openid = res.result.openid;
        console.log('登录成功，openid:', res.result.openid);

        // 从云端同步用户数据
        await this.syncUserFromCloud();
      }
    } catch (e) {
      console.warn('云函数登录失败，使用本地模式:', e);
      // 如果云函数失败，先加载本地数据
      this.loadUserData();
    } finally {
      wx.hideLoading();
    }
  },

  // 从云端同步用户数据
  async syncUserFromCloud() {
    try {
      const db = wx.cloud.database();
      const { data } = await db.collection('users').where({
        _openid: '{openid}' // 这个是特殊语法，表示只查当前用户的数据
      }).get();

      if (data.length > 0) {
        const userData = data[0];
        this.globalData.userInfo = {
          nickname: userData.nickname || '',
          avatar: userData.avatar || ''
        };
        this.globalData.isVip = userData.isVip || false;
        this.globalData.vipExpireTime = userData.vipExpireTime || null;
        this.globalData.shareCount = userData.shareCount || 0;

        // 也保存到本地
        this.saveUserData();
        console.log('从云端同步用户数据成功');
      } else {
        // 云端没有数据，先加载本地数据
        this.loadUserData();
        // 尝试把本地数据同步到云端
        if (this.globalData.userInfo) {
          await this.saveUserToCloud();
        }
      }
    } catch (e) {
      console.warn('云端同步失败，使用本地数据:', e);
      this.loadUserData();
    }
  },

  // 保存用户数据到云端
  async saveUserToCloud() {
    if (!this.globalData.cloudReady || !this.globalData.openid) {
      console.log('云开发未就绪，暂不同步');
      return;
    }

    try {
      const db = wx.cloud.database();

      // 先查询是否存在
      const { data } = await db.collection('users').where({
        _openid: '{openid}'
      }).get();

      const userData = {
        nickname: this.globalData.userInfo?.nickname || '',
        avatar: this.globalData.userInfo?.avatar || '',
        isVip: this.globalData.isVip,
        vipExpireTime: this.globalData.vipExpireTime,
        shareCount: this.globalData.shareCount,
        updateTime: db.serverDate()
      };

      if (data.length > 0) {
        // 更新
        await db.collection('users').doc(data[0]._id).update({
          data: userData
        });
        console.log('用户数据更新到云端成功');
      } else {
        // 新增
        await db.collection('users').add({
          data: {
            ...userData,
            createTime: db.serverDate()
          }
        });
        console.log('用户数据保存到云端成功');
      }
    } catch (e) {
      console.warn('保存到云端失败:', e);
    }
  },

  // 加载本地存储的用户数据
  loadUserData() {
    try {
      const userInfo = wx.getStorageSync('userInfo');
      const isVip = wx.getStorageSync('isVip');
      const vipExpireTime = wx.getStorageSync('vipExpireTime');
      const shareCount = wx.getStorageSync('shareCount');

      if (userInfo) {
        this.globalData.userInfo = userInfo;
      }
      if (isVip) {
        this.globalData.isVip = isVip;
      }
      if (vipExpireTime) {
        this.globalData.vipExpireTime = vipExpireTime;
      }
      if (shareCount) {
        this.globalData.shareCount = shareCount;
      }
    } catch (e) {
      console.error('加载用户数据失败', e);
    }
  },

  // 检查VIP是否过期
  checkVipStatus() {
    if (!this.globalData.isVip) return false;
    if (!this.globalData.vipExpireTime) return true;

    const now = Date.now();
    if (now > this.globalData.vipExpireTime) {
      this.globalData.isVip = false;
      wx.setStorageSync('isVip', false);
      // 同步到云端
      this.saveUserToCloud();
      return false;
    }
    return true;
  },

  // 保存用户数据（本地 + 云端）
  async saveUserData() {
    try {
      if (this.globalData.userInfo) {
        wx.setStorageSync('userInfo', this.globalData.userInfo);
      }
      wx.setStorageSync('isVip', this.globalData.isVip);
      wx.setStorageSync('vipExpireTime', this.globalData.vipExpireTime);
      wx.setStorageSync('shareCount', this.globalData.shareCount);

      // 同时保存到云端
      await this.saveUserToCloud();
    } catch (e) {
      console.error('保存用户数据失败', e);
    }
  }
})
