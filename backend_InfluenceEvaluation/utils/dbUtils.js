//用于数据库查询的一些方法
const pool = require("../config/db")
const achievementToken = require("../config/achievementToken")

/**
 * 根据地区名称获取社群ID
 * @param {string} area - 地区名称，用于模糊匹配社群名称
 * @returns {Promise<number>} 返回匹配到的社群ID
 * @throws {Error} 当未找到符合条件的社群时抛出错误
 */
async function getCommunityId(area) {
    const communityQuery = `
        SELECT community_id
        FROM community
        WHERE name LIKE ?
        LIMIT 1
      `;
    const [communityResults] = await pool.execute(communityQuery, [`%${area}%`]);
    if (communityResults.length === 0) {
        throw new Error('未找到符合条件的社群');
    }
    return communityResults[0].community_id;
}

/**
 * 根据社群ID和用户ID列表获取所有用户的等级信息
 * @param {number} communityId - 社群ID
 * @param {Array<number>} userIds - 用户ID数组
 * @returns {Promise<Array>} 返回包含用户ID和当前等级的对象数组
 */
async function getUserLevels(communityId, userIds) {
    if (userIds.length === 0) return [];
    // 构造SQL查询中的占位符字符串
    const placeholders = userIds.map(() => '?').join(',');
    const promotionQuery = `
        SELECT user_id, current_level
        FROM UserPromotionRecord
        WHERE community_id = ?
        AND user_id IN (${placeholders})
      `;
    const [promotionResults] = await pool.execute(promotionQuery, [communityId, ...userIds]);
    return promotionResults;
}

/**
 * 获取指定社群内所有用户的成就信息
 * @param {number} communityId - 社群ID
 * @returns {Promise<Array>} 返回包含用户成就记录的数组，每条记录包含用户ID、成就ID、是否达成、达成日期等信息
 */
async function getCommunityAchievements(communityId){
    try {
        // 查询某社群所有用户的成就信息
        const query = `
            SELECT user_id,  achievement_id, achieved, achievement_date
            FROM UserAchievementRecord 
            WHERE community_id = ?
        `;
        const [rows] = await pool.execute(query, [communityId]);
        return rows;
    } catch (error) {
        console.error(`Error in getAchievement: ${error.message}`);
    }
}


module.exports = { getUserLevels, getCommunityId, getCommunityAchievements };