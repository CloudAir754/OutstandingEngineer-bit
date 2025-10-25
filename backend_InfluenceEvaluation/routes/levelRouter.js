const express = require('express');
const pool = require("../config/db")
const router = express.Router();

/**
 * 处理用户等级查询请求
 * @param {Object} req - HTTP请求对象
 * @param {Object} req.body - 请求体数据
 * @param {string} req.body.area - 社区名称
 * @param {string|number} req.body.user_id - 用户ID（支持模糊匹配）
 * @param {Object} res - HTTP响应对象
 * @returns {Object} JSON格式的响应数据，包含用户等级信息或错误信息
 */
router.post('/level', async (req, res) => {
    const { area, user_id } = req.body;

    // 校验输入参数
    if (!area || user_id === undefined) {
        return res.status(400).json({ error: 'area and user_id are required' });
    }

    try {
        // 查询 Community 表获取 community_id
        const [communityResult] = await pool.query(
            'SELECT community_id FROM Community WHERE name = ?',
            [area]
        );

        console.log(communityResult);

        if (communityResult.length === 0) {
            return res.status(404).json({ error: 'Community not found' });
        }

        const communityId = communityResult[0].community_id;

        // 查询 UserPromotionRecord 表获取用户信息（模糊匹配 user_id）
        const [userRecords] = await pool.query(`
            SELECT user_id AS id, current_level AS level, active_days
            FROM UserPromotionRecord
            WHERE community_id = ? AND user_id LIKE ?
        `, [communityId, `%${user_id}%`]);

        // 返回结果
        if (userRecords.length === 0) {
            return res.status(404).json({ error: 'No matching users found' });
        }

        res.status(200).json({  code: 200, message:"success", data:{users_level: userRecords }});
    } catch (error) {
        console.error('Error fetching user levels:', error);
        res.status(500).json({ error: '服务器出现故障' });
    }
});

module.exports = router;