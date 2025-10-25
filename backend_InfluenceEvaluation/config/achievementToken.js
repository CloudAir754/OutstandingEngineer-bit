//外界访问成就接口，需要token做身份认证
// utils/authenticate.js 的 authenticateToken 引用了该token
// service/getAchievement.js 引用了上面的函数

module.exports = {
    token: "bit"
}