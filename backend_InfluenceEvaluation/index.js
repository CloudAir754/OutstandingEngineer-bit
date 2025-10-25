/**
 * 主应用入口文件
 * 配置Express服务器，加载中间件和路由
 */

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const serverConfig = require('./config/server');
const app = express();
const PORT = serverConfig.port;

const userRouter = require('./routes/userRouter')
const levelRouter = require('./routes/levelRouter');
const userInfluenceRouter = require('./routes/userInfluenceRouter')
const groupRouter = require('./routes/groupRouter')
const indexRouter = require('./routes/InfIndexRouter')
const achievementRouter = require('./routes/achievementRouter')

const achievementService = require('./service/getAchievement')

// 配置请求体解析中间件，用于解析JSON格式的请求体
app.use(bodyParser.json());

// 配置跨域资源共享中间件，允许不同域的请求访问
app.use(cors());

//路由配置
// 注册用户相关路由
app.use(userRouter);
// 注册用户影响力相关路由
app.use(userInfluenceRouter);
// 注册等级相关路由
app.use(levelRouter);
// 注册群组相关路由
app.use(groupRouter);
// 注册索引相关路由
app.use(indexRouter);
// 注册成就相关路由
app.use(achievementRouter); // 挂载到 跟路由；由route组件再定义路径

//本系统提供的服务
// 注册成就服务接口，提供获取成就相关功能
app.use('/api/v1', achievementService);

// 启动服务器并监听指定端口
app.listen(PORT, () => {
    console.log(`服务器已启动，监听端口 ${PORT}`);
});