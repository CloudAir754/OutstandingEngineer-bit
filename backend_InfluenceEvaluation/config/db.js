//数据库配置
const mysql = require("mysql2/promise");
const fs = require('fs');
const path = require('path');

// 从文件的指定行读取密码
function readPasswordFromLine(lineNumber = 1) {
    try {
        const configFile = path.join(__dirname, '..', 'config', 'secrets.txt');
        const content = fs.readFileSync(configFile, 'utf8');
        const lines = content.split('\n');
        return lines[lineNumber - 1].trim(); // lineNumber从1开始
    } catch (error) {
        console.error('读取配置文件失败:', error);
        return 'AAA'; // 默认密码
    }
}

const pool = mysql.createPool({
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: readPasswordFromLine(1), // 读取第一行作为密码
    database: 'community_influence' // 注意这个数据库名 TODO
});

module.exports = pool;