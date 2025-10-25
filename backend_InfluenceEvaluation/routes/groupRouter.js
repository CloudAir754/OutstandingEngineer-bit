const express = require('express');
const pool = require("../config/db")
const router = express.Router();

/**
 * 模糊匹配社群接口
 * 通过传入的区域名称模糊查询符合条件的社群信息
 * @param {Object} req - 请求对象，包含请求体body
 * @param {Object} req.body - 请求体对象    
 * @param {string} req.body.area - 搜索区域名称，用于模糊匹配社群名称
 * @param {Object} res - 响应对象，用于返回查询结果
 * @returns {Object} 返回JSON格式的响应数据，包含社群列表信息或错误信息
 */
router.post('/community', async (req, res) => {
    const { area } = req.body;

    try {
        // 查询符合条件的社群
        const query = `
          SELECT community_id AS id, name, user_count
          FROM community
          WHERE name LIKE ?
        `;
        const [results] = await pool.execute(query, [`%${area}%`]);

        console.log(results);

        // 返回查询结果
        res.status(200).json({ code: 200, message: '查询社群成功', data:{communities: results}  });

    } catch (error) {
        console.error('查询社群失败：', error);
        res.status(500).json({ message: '服务器错误' });
    }
});

module.exports = router;