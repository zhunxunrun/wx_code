// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  const openid = wxContext.OPENID

  try {
    // 查询用户是否已存在
    const { data } = await db.collection('users').where({
      _openid: openid
    }).get()

    let userData = null

    if (data.length === 0) {
      // 创建新用户
      const addResult = await db.collection('users').add({
        data: {
          nickname: '',
          avatar: '',
          isVip: false,
          vipExpireTime: null,
          shareCount: 0,
          createTime: db.serverDate(),
          updateTime: db.serverDate()
        }
      })

      // 获取刚创建的用户数据
      const { data: newUser } = await db.collection('users').doc(addResult._id).get()
      userData = newUser
    } else {
      userData = data[0]
    }

    return {
      success: true,
      openid: openid,
      userInfo: userData
    }
  } catch (e) {
    console.error('登录失败:', e)
    return {
      success: false,
      error: e.message,
      openid: openid
    }
  }
}
