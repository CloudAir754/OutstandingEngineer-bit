const pool = require("../config/db")

/**
 * 判定与用户当天数据相关的成就（如评论数、点赞数）
 * @param {string|number} communityId - 社群ID
 * @param {Object} user - 用户对象，需包含 userid, comments, likes 字段
 * @returns {Promise<void>}
 */
async function judgeAchievements(communityId, user){
    await judgeAch2(communityId, user);
    await judgeAch3(communityId, user);
}

/**
 * 判定与用户在社群中影响力排名相关的成就
 * @param {string|number} communityId - 社群ID
 * @returns {Promise<void>}
 */
async function judgeInfluenceAchievements(communityId){
    await judgeAch1(communityId);
}

/**
 * 判定成就“备受瞩目”：当日社群影响力最高的用户获得该成就
 * @param {string|number} communityId - 社群ID
 * @returns {Promise<void>}
 */
async function judgeAch1(communityId) {
    try {
        // 查询某社群按影响力降序排列的用户数据，并取第一名
        const query = `
            SELECT user_id 
            FROM UserCommunityInfluence 
            WHERE community_id = ? AND record_date = CURDATE() 
            ORDER BY influence_score DESC
            LIMIT 1;
        `;
        const [rows] = await pool.execute(query, [communityId]);

        if (rows.length > 0) {
            // 用户是影响力最高者，更新其成就记录状态
            let userid = rows[0].user_id;

            const updateQuery = `
                UPDATE UserAchievementRecord
                SET achieved = TRUE, achievement_date = NOW()
                WHERE user_id = ? AND community_id = ? AND achievement_id = 1;
            `;
            await pool.execute(updateQuery, [userid, communityId]);
            console.log(`成就“备受瞩目”已更新，用户ID: ${userid}`);
        }
    } catch (error) {
        console.error(`Error in judgeAch1: ${error.message}`);
    }
}

/**
 * 判定成就“乐于交流”：用户单日评论数超过10条时获得该成就
 * @param {string|number} communityId - 社群ID
 * @param {Object} user - 用户信息对象，必须包括 userid 和 comments 属性
 * @returns {Promise<void>}
 */
async function judgeAch2(communityId, user) {
    try {
        let { userid, comments } = user;
        if (comments > 10) {
            // 更新用户成就记录为已完成状态
            const updateQuery = `
                UPDATE UserAchievementRecord
                SET achieved = TRUE, achievement_date = NOW()
                WHERE user_id = ? AND community_id = ? AND achievement_id = 2;
            `;
            await pool.execute(updateQuery, [userid, communityId]);
            console.log(`成就“乐于交流”已更新，用户ID: ${userid}`);
        }
    } catch (error) {
        console.error(`Error in judgeAch2: ${error.message}`);
    }
}

/**
 * 判定成就“有口皆碑”：用户单日点赞数超过1000时获得该成就
 * @param {string|number} communityId - 社群ID
 * @param {Object} user - 用户信息对象，必须包括 userid 和 likes 属性
 * @returns {Promise<void>}
 */
async function judgeAch3(communityId, user) {
    try {
        let { userid, likes } = user;
        if (likes > 1000) {
            // 更新用户成就记录为已完成状态
            const updateQuery = `
                UPDATE UserAchievementRecord
                SET achieved = TRUE, achievement_date = NOW()
                WHERE user_id = ? AND community_id = ? AND achievement_id = 3;
            `;
            await pool.execute(updateQuery, [userid, communityId]);
            console.log(`成就“有口皆碑”已更新，用户ID: ${userid}`);
        }
    } catch (error) {
        console.error(`Error in judgeAch3: ${error.message}`);
    }
}


module.exports = {judgeAchievements,judgeInfluenceAchievements};