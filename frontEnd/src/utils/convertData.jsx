/**
 * 生成格式化数据函数
 * 该函数将原始数据转换为按日期分组的格式化数据结构
 * @param {Array} resultData - 包含用户影响力数据的数组，每个元素包含用户id和最近7天的影响力数据
 * @returns {Array} 返回格式化后的数据数组，每个元素代表一天的数据，包含日期和各用户的影响力值
 */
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

// resultData 是原始数据，包含用户id和最近7天的影响力数据
/**
 * resultData 应该是一个数组，其中每个元素代表一个用户及其最近7天的影响力数据。具体来说，每个元素应具有以下属性：
 * id: 用户的唯一标识符（数字或字符串）。
 * recent_influence: 一个包含7个数值的数组，表示该用户在过去7天内的影响力值。
 *      近期影响力数据 (recent_influence): 
 *          这是一个长度为7的数组，包含了对应用户在过去7天内每天的影响力值。
 *          这些值可能是基于某种算法计算得出的，例如用户的活跃度、贡献度等指标。
 * resultData 的结构大致如下所示(猜测)：
 * [
        {
            id: 1,
            recent_influence: [10, 20, 30, 40, 50, 60, 70]
        },
        {
            id: 2,
            recent_influence: [5, 15, 25, 35, 45, 55, 65]
        }
    ]

 * 最终返回一个新的数组，其中每个元素代表一天的数据，包括日期和各个用户的影响力值。   
    [
        { name: '2023-09-20', user1: 10, user2: 5 },
        { name: '2023-09-21', user1: 20, user2: 15 },
        ...
    ]
 */

export default generateFormattedData;