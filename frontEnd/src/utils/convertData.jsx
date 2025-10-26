const generateFormattedData = (resultData) => {
    const today = new Date(); // 获取今天的日期

    // 生成过去 7 天的日期数组
    const dateArray = Array.from({ length: 7 }, (_, i) => {
        const date = new Date(today);
        date.setDate(date.getDate() - (6 - i)); // 从 7 天前到今天
        return date.toISOString().split('T')[0]; // 格式化为 YYYY-MM-DD
    });

    // 构建每一天的对象，初始化每个用户的值为 0
    const formattedData = dateArray.map((date, dayIndex) => {
        const dayData = { name: date };
        resultData.forEach((user) => {
            dayData[`user${user.id}`] = user.recent_influence[dayIndex] || 0;
        });
        return dayData;
    });

    console.log(formattedData);

    return formattedData;
};

export default generateFormattedData;