const express = require('express');
const router = express.Router();
const authToken = require("../utils/authenticate")
const {getUserLevels, getCommunityId, getCommunityAchievements} = require("../utils/dbUtils")

/**
 * 处理获取社群用户成就数据的POST请求
 * @param {Object} req - HTTP请求对象
 * @param {Object} req.body - 请求体
 * @param {string} req.body.area - 区域信息
 * @param {Object} req.headers - 请求头
 * @param {string} req.headers.token - 认证令牌
 * @param {Object} res - HTTP响应对象
 * @returns {Object} 返回包含用户成就数据的JSON响应
 */
router.post('/achievements', async (req, res) => {

    const { area } = req.body;
    const { token } = req.headers;

    // 验证必需参数
    if (!area) {
        return res.status(400).json({ error: 'area is required' });
    }

    // 验证用户认证令牌
    if(!authToken(token)){
        return res.status(403).json({ error: 'Authentication failed: Invalid token' });
    }

    // 获取社群ID和用户成就数据
    const communityId = await getCommunityId(area);
    const userAchievements = await getCommunityAchievements(communityId);

    res.json({
        code: 200,
        message: '获取社群用户成就数据成功',
        data: { userAchievements }
    });
});

module.exports = router;