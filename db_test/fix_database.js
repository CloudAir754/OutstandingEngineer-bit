const pool = require('../backend_InfluenceEvaluation/config/db');

async function fixDatabase() {
    try {
        console.log('开始修复数据库...');
        
        // 1. 检查并插入等级设置数据
        const [levelCount] = await pool.execute('SELECT COUNT(*) as count FROM LevelSetting');
        if (levelCount[0].count === 0) {
            await pool.execute(`INSERT INTO LevelSetting (level_id, level_name, days_required) VALUES 
                (1, '新手', 0), 
                (2, '初级', 7), 
                (3, '中级', 30), 
                (4, '高级', 90), 
                (5, '专家', 365)`);
            console.log('✅ 等级设置数据已插入');
        }
        
        // 2. 检查并插入成就数据
        const [achievementCount] = await pool.execute('SELECT COUNT(*) as count FROM Achievement');
        if (achievementCount[0].count === 0) {
            await pool.execute(`INSERT INTO Achievement (achievement_id, achievement_name, description, criteria, reward_points) VALUES 
                (1, '备受瞩目', '成为社群影响力最高者', '当日影响力排名第一', 100),
                (2, '乐于交流', '积极参与社群讨论', '评论数超过10条', 50),
                (3, '活跃用户', '保持活跃状态', '连续活跃7天', 80)`);
            console.log('✅ 成就数据已插入');
        }
        
        // 3. 创建测试用户
        await pool.execute('INSERT INTO User (user_id) VALUES (1), (2), (3), (4), (5) ON DUPLICATE KEY UPDATE user_id = user_id');
        console.log('✅ 测试用户创建完成');
        
        // 4. 创建用户晋级记录
        await pool.execute(`INSERT INTO UserPromotionRecord (user_id, community_id, current_level, active_days) VALUES 
            (1, 1, 3, 45), 
            (2, 1, 4, 95), 
            (3, 1, 2, 15),
            (4, 3, 1, 5),
            (5, 2, 3, 35) 
            ON DUPLICATE KEY UPDATE user_id = user_id`);
        console.log('✅ 用户晋级记录创建完成');
        
        // 5. 创建今日影响力数据
        const today = new Date().toISOString().split('T')[0];
        await pool.execute(`INSERT INTO UserCommunityInfluence (user_id, community_id, record_date, influence_score, inactivity_days) VALUES 
            (1, 1, '${today}', 85.5, 0),
            (2, 1, '${today}', 92.3, 0),
            (3, 1, '${today}', 38.7, 2),
            (4, 3, '${today}', 15.8, 0),
            (5, 2, '${today}', 67.1, 0)
            ON DUPLICATE KEY UPDATE influence_score = VALUES(influence_score)`);
        console.log('✅ 今日影响力数据创建完成');
        
        // 6. 创建历史数据（用于增长/下降计算）
        for (let i = 1; i <= 7; i++) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];
            
            await pool.execute(`INSERT INTO UserCommunityInfluence (user_id, community_id, record_date, influence_score, inactivity_days) VALUES 
                (1, 1, '${dateStr}', ${85.5 - i * 2}, ${i % 3}),
                (2, 1, '${dateStr}', ${92.3 - i * 1.5}, 0),
                (3, 1, '${dateStr}', ${38.7 + i * 0.8}, ${i % 2})
                ON DUPLICATE KEY UPDATE influence_score = VALUES(influence_score)`);
        }
        console.log('✅ 历史影响力数据创建完成');
        
        // 7. 创建用户成就记录
        await pool.execute(`INSERT INTO UserAchievementRecord (user_id, community_id, achievement_id, achieved, achievement_date) VALUES 
            (1, 1, 1, true, '${today}'),
            (2, 1, 2, true, '${today}'),
            (5, 2, 3, true, '${today}')
            ON DUPLICATE KEY UPDATE user_id = user_id`);
        console.log('✅ 用户成就记录创建完成');
        
        console.log('🎉 数据库修复完成！');
        
    } catch (err) {
        console.error('❌ 修复失败:', err.message);
    } finally {
        await pool.end();
    }
}

fixDatabase();