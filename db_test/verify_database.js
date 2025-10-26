const pool = require('../backend_InfluenceEvaluation/config/db');

async function verifyDatabase() {
    try {
        console.log('=== 数据库验证结果 ===');
        
        // 检查各表数据量
        const tables = ['community', 'UserCommunityInfluence', 'UserPromotionRecord', 'Achievement', 'UserAchievementRecord', 'SystemUser', 'User', 'LevelSetting'];
        for (const table of tables) {
            const [rows] = await pool.execute('SELECT COUNT(*) as count FROM ' + table);
            console.log(`${table}: ${rows[0].count} 条数据`);
        }
        
        console.log('\n=== 今日影响力数据示例 ===');
        const today = new Date().toISOString().split('T')[0];
        const [todayData] = await pool.execute(`
            SELECT u.user_id, c.name as community, uci.influence_score 
            FROM UserCommunityInfluence uci 
            JOIN User u ON uci.user_id = u.user_id 
            JOIN community c ON uci.community_id = c.community_id 
            WHERE uci.record_date = ? 
            ORDER BY uci.influence_score DESC 
            LIMIT 5
        `, [today]);
        
        console.log('今日影响力Top 5:');
        todayData.forEach(row => {
            console.log(`  用户${row.user_id} - ${row.community}: ${row.influence_score}分`);
        });
        
        console.log('\n=== 用户晋级记录示例 ===');
        const [promotionData] = await pool.execute(`
            SELECT u.user_id, c.name as community, ls.level_name, upr.active_days
            FROM UserPromotionRecord upr
            JOIN User u ON upr.user_id = u.user_id
            JOIN community c ON upr.community_id = c.community_id
            JOIN LevelSetting ls ON upr.current_level = ls.level_id
            LIMIT 5
        `);
        
        console.log('用户晋级记录:');
        promotionData.forEach(row => {
            console.log(`  用户${row.user_id} - ${row.community}: ${row.level_name} (活跃${row.active_days}天)`);
        });
        
        console.log('\n🎉 数据库验证完成！');
        
    } catch (err) {
        console.error('❌ 验证失败:', err.message);
    } finally {
        await pool.end();
    }
}

verifyDatabase();