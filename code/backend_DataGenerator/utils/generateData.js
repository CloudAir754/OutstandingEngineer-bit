const faker = require('faker');

const generateUserData = (area, communitySize) => {
    const users = [];
    const usedIds = new Set(); // 记录已生成的唯一ID
    const activeUsers = Math.max(communitySize * 0.1, 1);

    for (let i = 0; i < communitySize; i++) {
        let userid;

        // 确保生成唯一的ID
        do {
            userid = faker.datatype.number({ min: 1, max: communitySize * 3 });
        } while (usedIds.has(userid));
        usedIds.add(userid); // 记录生成的ID

        const postCount = faker.datatype.number({ min: 0, max: communitySize*100 });
        const readCount = faker.datatype.number({ min: postCount * 10, max: postCount * 100 });
        const likeCount = Math.floor(faker.datatype.number({ min: postCount * 1, max: postCount * 10 }));
        const treadCount = Math.floor(faker.datatype.number({ min: 0, max: postCount * 2 }));
        const commentCount = faker.datatype.number({ min: 0, max: readCount * 0.2 });

        users.push({
            userid, // 使用唯一ID
            post: postCount,
            read: readCount,
            likes: likeCount,
            tread: treadCount,
            comments: commentCount
        });
    }

    // 确保至少10%的活跃用户新发帖量超过 5 条
    users.slice(0, activeUsers).forEach(user => {
        user.post = faker.datatype.number({ min: 6, max: 20 });
        user.read = faker.datatype.number({ min: user.post * 10, max: user.post * 100 });
        user.likes = Math.floor(faker.datatype.number({ min: user.post * 1, max: user.post * 20 }));
        user.tread = Math.floor(faker.datatype.number({ min: 0, max: user.post * 2 }));
        user.comments = faker.datatype.number({ min: 0, max: user.read * 0.2 });
    });

    // 确保80%的用户点赞数和点踩数比例保持在10:1左右，20%用户有异常较高的点赞或点踩数
    users.forEach(user => {
        if (Math.random() < 0.8) {
            user.likes = Math.floor(user.tread * 10); // 10:1
        } else {
            user.likes = Math.floor(faker.datatype.number({ min: 0, max: user.tread * 50 })); // 异常值
        }
    });

    return users;
};


const generateUserDataByInfluence = (area, communitySize, targetInfluence, targetCount) => {
    const users = [];
    const usedIds = new Set(); // 记录已生成的唯一ID
    const activeUsers = Math.max(communitySize * 0.1, 1);

    // 方法：根据影响力 I 生成随机数据
    const generateByInfluence = (I) => {
        let remainingI = I;

        // 发帖量（0 到 I 的 5 倍之间）
        const postCount = faker.datatype.number({ min: 0, max: Math.floor(remainingI / 0.2) });
        remainingI -= 0.2 * postCount;

        // 阅读量（根据剩余 I 动态调整范围）
        const readCount = faker.datatype.number({ min: 0, max: Math.floor(remainingI / 0.01) });
        remainingI -= 0.01 * readCount;

        // 点赞量
        const likeCount = faker.datatype.number({ min: 0, max: Math.floor(remainingI / 0.05) });
        remainingI -= 0.05 * likeCount;

        // 点踩量
        const treadCount = faker.datatype.number({ min: 0, max: Math.floor(remainingI / -0.1) });
        remainingI -= -0.1 * treadCount;

        // 评论量（最后一项取整）
        const commentCount = Math.floor(remainingI / 0.25);

        return { post: postCount, read: readCount, likes: likeCount, tread: treadCount, comments: commentCount };
    };

    // 生成指定数量的满足影响力的用户
    for (let i = 0; i < targetCount; i++) {
        let userid;
        do {
            userid = faker.datatype.number({ min: 1, max: communitySize * 3 });
        } while (usedIds.has(userid));
        usedIds.add(userid);

        const influenceData = generateByInfluence(targetInfluence);
        users.push({ userid, ...influenceData });
    }

    // 为剩余用户生成随机数据
    for (let i = targetCount; i < communitySize; i++) {
        let userid;
        do {
            userid = faker.datatype.number({ min: 1, max: communitySize * 3 });
        } while (usedIds.has(userid));
        usedIds.add(userid);

        const postCount = faker.datatype.number({ min: 0, max: communitySize * 100 });
        const readCount = faker.datatype.number({ min: postCount * 10, max: postCount * 100 });
        const likeCount = Math.floor(faker.datatype.number({ min: postCount * 1, max: postCount * 10 }));
        const treadCount = Math.floor(faker.datatype.number({ min: 0, max: postCount * 2 }));
        const commentCount = faker.datatype.number({ min: 0, max: readCount * 0.2 });

        users.push({
            userid,
            post: postCount,
            read: readCount,
            likes: likeCount,
            tread: treadCount,
            comments: commentCount
        });
    }

    // 确保至少10%的活跃用户新发帖量超过5条
    users.slice(0, activeUsers).forEach(user => {
        user.post = faker.datatype.number({ min: 6, max: 20 });
        user.read = faker.datatype.number({ min: user.post * 10, max: user.post * 100 });
        user.likes = Math.floor(faker.datatype.number({ min: user.post * 1, max: user.post * 20 }));
        user.tread = Math.floor(faker.datatype.number({ min: 0, max: user.post * 2 }));
        user.comments = faker.datatype.number({ min: 0, max: user.read * 0.2 });
    });

    // 确保80%的用户点赞数和点踩数比例保持在10:1左右，20%用户有异常值
    users.forEach(user => {
        if (Math.random() < 0.8) {
            user.likes = Math.floor(user.tread * 10); // 10:1
        } else {
            user.likes = Math.floor(faker.datatype.number({ min: 0, max: user.tread * 50 })); // 异常值
        }
    });

    return users;
};

// 测试生成
const result = generateUserData("Tech", 100, 50, 10);
console.log(result);



module.exports = { generateUserData,generateUserDataByInfluence };
