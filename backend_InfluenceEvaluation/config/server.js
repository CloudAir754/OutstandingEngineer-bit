//server配置
// 这个问价暂时没有被使用

module.exports = {
    port: 3000, // 服务器端口号（监听）
    secretKey: 'bit', //jwt token生成用的，部署上线时改为环境变量（如process.env.SECRET_KEY）
}