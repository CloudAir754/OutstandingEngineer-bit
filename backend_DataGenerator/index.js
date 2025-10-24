const express = require('express');
const cors = require('cors');

const generateRouter = require('./router/generateGroupData') // 这个会让函数执行？

const app = express();

app.use(cors());
app.use(express.json()); // 解析 JSON 格式的请求体



app.use('/api/v1',generateRouter);

app.listen(3001, () => {
    console.log(`服务器已启动，监听端口 3001`);
});

