/*
    用户管理模块
 */
const express = require('express');
const pool = require("../config/db")
const router = express.Router();
const jwt = require('jsonwebtoken');
const serverConfig = require("../config/server");

/**
 * 用户登录接口
 * @param {Object} req - 请求对象，包含用户名和密码
 * @param {string} req.body.id - 用户名
 * @param {string} req.body.password - 密码
 * @param {Object} res - 响应对象
 * @returns {Object} 登录结果，包含状态码、消息和token（成功时）
 */
router.post('/login', async(req, res) => {
    const { id, password } = req.body;

    // 验证用户名和密码是否为空
    if (!id || !password) {
        return res.status(400).json({ code: 400, message: '用户名或密码不能为空' });
    }

    // 查询数据库验证用户信息
    const query = 'SELECT * FROM SystemUser WHERE username = ? AND password = ?';
    try {
        const [results] = await pool.query(query, [id, password]);

        console.log(results);

        if (results.length > 0) {
            // 生成JWT token
            const token = jwt.sign({ id }, serverConfig.secretKey, { expiresIn: '1h' });

            return res.status(200).json({ code: 200, message: '登录成功', token });
        } else {
            return res.status(401).json({ code: 401, message: '用户名或密码错误' });
        }
    } catch (error) {
        console.error('数据库查询错误:', error);

        // 假设通过了
        // 后期正式上线 或者 正确配置了Mysql，需要注释掉这一行
        // return res.status(200).json({ code: 200, message: '登录成功', token:'token'});

        return res.status(500).json({ code: 500, message: '数据库查询错误' });
    }
});

/*
 * 重置指定用户密码接口
 * @param {Object} req - 请求对象，包含用户名和新密码
 * @param {string} req.body.id - 用户名
 * @param {string} req.body.password - 新密码
 * @param {Object} res - 响应对象
 * @returns {Object} 修改结果，包含状态码和消息
 */
router.put('/reset', async (req, res) => {
    const { id, password } = req.body;

    // 更新指定用户的密码
    const query = 'UPDATE SystemUser SET password = ? where username = ?';

    try {
        const [result] = await pool.query(query, [password, id]);
        if (result.affectedRows > 0) {
            return res.status(200).json({ code: 200, message: '修改密码成功' });
        } else {
            return res.status(401).json({ code: 401, message: '该用户名不存在' });
        }
    } catch (error) {
        console.error('数据库查询错误:', error);
        return res.status(500).json({ code: 500, message: '数据库查询错误' });
    }
});

/*
 * 重置所有用户密码接口
 * @param {Object} req - 请求对象，包含新密码
 * @param {string} req.body.password - 新密码
 * @param {Object} res - 响应对象
 * @returns {Object} 修改结果，包含状态码和消息
 */
router.put('/reset', async (req, res) => {
    const { password } = req.body;

    // 更新所有用户的密码
    const query = 'UPDATE SystemUser SET password = ?';

    try {
        const [result] = await pool.query(query, [password]);
        if (result.affectedRows > 0) {
            return res.status(200).json({ code: 200, message: '修改密码成功' });
        } else {
            return res.status(401).json({ code: 401, message: '该用户名不存在' });
        }
    } catch (error) {
        console.error('数据库查询错误:', error);
        return res.status(500).json({ code: 500, message: '数据库查询错误' });
    }
});


module.exports = router;