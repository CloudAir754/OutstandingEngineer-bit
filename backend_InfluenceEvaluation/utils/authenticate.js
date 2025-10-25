const pool = require("../config/db")
const achievementToken = require("../config/achievementToken")

/**
 * 验证令牌是否有效
 * 
 * @param {string} token - 待验证的令牌字符串
 * @returns {boolean} 令牌验证结果，有效返回true，无效返回false
 */
function authenticateToken(token){
    // 生成当前日期的格式化字符串(YYYYMMDD)
    const currentDate = new Date();
    const formattedDate = `${currentDate.getFullYear()}${(currentDate.getMonth() + 1)
        .toString()
        .padStart(2, '0')}${currentDate.getDate().toString().padStart(2, '0')}`;

    // formattedDate :20230228

    // 构造期望的令牌格式：配置令牌前缀+当前日期
    const expectedToken = `${achievementToken.token}${formattedDate}`;
    console.log("token和expectedToken");
    console.log(token);
    console.log(expectedToken);

    // 比较传入令牌与期望令牌是否一致
    return token === expectedToken;
}

module.exports = authenticateToken;