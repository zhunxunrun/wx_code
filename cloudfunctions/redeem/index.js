// 卡密兑换云函数
const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()
const _ = db.command

// 有效的卡密（可以在云数据库里弄一个codes表，这里先硬编码演示）
const VALID_CODES = {
  'VIP666': 7,    // 7天
  'VIP888': 30,   // 30天
  'LOVE99': 99    // 99天
}

// 云函数入口函数
exports.main = async (event, context) => {
  const { code } = event
  const wxContext = cloud.getWXContext()
  const openid = wxContext.OPENID

  if (!code) {
    return {
      success: false,
      message: '请输入兑换码'
    }
  }

  const codeUpper = code.toUpperCase()

  // 检查卡密是否有效
  const days = VALID_CODES[codeUpper]
  if (!days) {
    // 也可以改成从数据库查询
    return {
      success: false,
      message: '兑换码无效或已使用'
    }
  }

  try {
    // 查询用户
    const { data } = await db.collection('users').where({
      _openid: openid
    }).get()

    if (data.length === 0) {
      return {
        success: false,
        message: '用户不存在'
      }
    }

    const user = data[0]

    // 计算新的过期时间
    let newExpireTime = null
    const now = Date.now()

    if (user.vipExpireTime && user.vipExpireTime > now) {
      // VIP未过期，叠加时间
      newExpireTime = new Date(user.vipExpireTime + days * 24 * 60 * 60 * 1000)
    } else {
      // VIP已过期或从未开通，从现在开始算
      newExpireTime = new Date(now + days * 24 * 60 * 60 * 1000)
    }

    // 更新用户数据
    await db.collection('users').doc(user._id).update({
      data: {
        isVip: true,
        vipExpireTime: newExpireTime,
        updateTime: db.serverDate()
      }
    })

    return {
      success: true,
      message: `兑换成功！获得${days}天VIP`,
      days: days,
      expireTime: newExpireTime
    }
  } catch (e) {
    console.error('兑换失败:', e)
    return {
      success: false,
      message: '兑换失败，请重试'
    }
  }
}
