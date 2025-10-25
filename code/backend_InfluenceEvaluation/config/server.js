//server配置
module.exports = {
    port: 3005,  // 端口改为3005，避免冲突
    secretKey: 'lbz', //jwt token生成用的，部署上线时改为环境变量（如process.env.SECRET_KEY）
}