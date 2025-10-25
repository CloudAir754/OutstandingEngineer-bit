const { ar } = require('faker/lib/locales');
const { generateUserData } = require('../utils/generateData'); 
const express = require('express');

const router = express.Router();



// 获取用户数据；处理post请求
router.post('/userData', (req, res) => {
    // console.log(req.body);

    const { area,communitySize = 20 } = req.body;  // 构赋值语法
    /*
        上一行语句要求Postman做如下设计
        1. 请求方式：POST
        2. 请求头：Content-Type: application/json
        3. 请求体（选择raw，json格式）：
            {
            "area": "北京",
            "communitySize":30
            }
        
    */

    if (!area) {
        return res.status(400).json({ error: 'area is required' });
    }

    const users = generateUserData(area, communitySize);


    // 返回响应
    res.json({
        code: 200,
        message: '获取社群数据成功',
        data: { users },
        data_size: users.length
    });
});

module.exports = router;

