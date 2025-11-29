const pool = require('../backend_InfluenceEvaluation/config/db');

async function createTestData() {
    try {
        console.log('开始创建测试数据...');
        
        // 1. 创建测试用户
        await pool.execute('INSERT INTO User (user_id) VALUES (1), (2), (3), (4), (5), (6), (7), (8), (9), (10) ON DUPLICATE KEY UPDATE user_id = user_id');
        console.log('✅ 测试用户创建完成');
        
        // 2. 创建社群记录
        await pool.execute(`INSERT INTO community (community_id, name, user_count, activity_threshold) VALUES 
            (1, '北京社群', 100, 10),
            (2, '上海社群', 80, 15),
            (3, '广州社群', 60, 8)
            ON DUPLICATE KEY UPDATE name = VALUES(name)`);
        console.log('✅ 社群记录创建完成');
        
        // 3. 检查现有社群
        const [communities] = await pool.execute('SELECT community_id, name FROM community');
        console.log('现有社群:', communities.map(c => c.name).join(', '));
        
        // 3. 创建用户晋级记录
        await pool.execute(`INSERT INTO UserPromotionRecord (user_id, community_id, current_level, active_days) VALUES 
            (1, 1, 3, 45), 
            (2, 1, 4, 95), 
            (3, 1, 2, 15),
            (4, 3, 1, 5),
            (5, 2, 3, 35),
            (6, 1, 2, 20),
            (7, 2, 4, 85),
            (8, 3, 2, 18),
            (9, 1, 1, 8),
            (10, 2, 3, 42)
            ON DUPLICATE KEY UPDATE user_id = user_id`);
        console.log('✅ 用户晋级记录创建完成');
        
        // 4. 创建今日影响力数据
        const today = new Date().toISOString().split('T')[0];
        await pool.execute(`INSERT INTO UserCommunityInfluence (user_id, community_id, record_date, influence_score, inactivity_days) VALUES 
            (1, 1, '${today}', 85.5, 0),
            (2, 1, '${today}', 92.3, 0),
            (3, 1, '${today}', 38.7, 2),
            (4, 3, '${today}', 15.8, 0),
            (5, 2, '${today}', 67.1, 0),
            (6, 1, '${today}', 42.5, 1),
            (7, 2, '${today}', 88.9, 0),
            (8, 3, '${today}', 45.2, 0),
            (9, 1, '${today}', 25.4, 3),
            (10, 2, '${today}', 71.8, 1)
            ON DUPLICATE KEY UPDATE influence_score = VALUES(influence_score)`);
        console.log('✅ 今日影响力数据创建完成');
        
        // 5. 创建历史数据（用于增长/下降计算）
        for (let i = 1; i <= 7; i++) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];
            
            await pool.execute(`INSERT INTO UserCommunityInfluence (user_id, community_id, record_date, influence_score, inactivity_days) VALUES 
                (1, 1, '${dateStr}', ${85.5 - i * 2}, ${i % 3}),
                (2, 1, '${dateStr}', ${92.3 - i * 1.5}, 0),
                (3, 1, '${dateStr}', ${38.7 + i * 0.8}, ${i % 2}),
                (4, 3, '${dateStr}', ${15.8 - i * 0.5}, ${i % 4}),
                (5, 2, '${dateStr}', ${67.1 + i * 0.3}, ${i % 2}),
                (6, 1, '${dateStr}', ${42.5 + i * 1.2}, ${i % 3}),
                (7, 2, '${dateStr}', ${88.9 - i * 1.8}, 0),
                (8, 3, '${dateStr}', ${45.2 - i * 0.7}, ${i % 4}),
                (9, 1, '${dateStr}', ${25.4 + i * 0.5}, ${i % 2}),
                (10, 2, '${dateStr}', ${71.8 - i * 0.9}, ${i % 3})
                
                ON DUPLICATE KEY UPDATE influence_score = VALUES(influence_score)`);
        }
        console.log('✅ 历史影响力数据创建完成');
        
        // 6. 创建成就记录
        await pool.execute(`INSERT INTO UserAchievementRecord (user_id, community_id, achievement_id, achieved, achievement_date) VALUES 
            (1, 1, 1, true, '${today}'),
            (2, 1, 2, true, '${today}'),
            (5, 2, 3, true, '${today}'),
            (6, 1, 3, true, '${today}'),
            (7, 2, 1, true, '${today}')
            ON DUPLICATE KEY UPDATE user_id = user_id`);
        console.log('✅ 用户成就记录创建完成');
        
        console.log('🎉 所有测试数据创建完成！');
        
    } catch (err) {
        console.error('❌ 创建测试数据失败:', err.message);
    } finally {
        await pool.end();
    }
}

createTestData();