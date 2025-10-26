const { generateUserData } = require('../utils/generateData');
const express = require('express');

const router = express.Router();

router.post('/userData', (req, res) => {
    console.log(req.body);

    const { area } = req.body;

    if (!area) {
        return res.status(400).json({ error: 'area is required' });
    }

    const communitySize = 20;
    const users = generateUserData(area, communitySize);

    // 返回响应
    res.json({
        code: 200,
        message: '获取社群数据成功',
        data: { users }
    });
});

module.exports = router;
