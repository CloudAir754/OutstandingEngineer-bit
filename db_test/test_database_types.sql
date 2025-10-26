-- 数据库数据类型测试脚本
-- 用于显示数据库表结构和数据类型定义

USE community_influence;
-- 1. 显示数据库中的表
SHOW TABLES;

-- 2. 显示每个表的详细结构（字段名、数据类型、约束等）
-- SystemUser表
DESCRIBE SystemUser;

-- Community表  
DESCRIBE Community;

-- User表
DESCRIBE User;

-- LevelSetting表
DESCRIBE LevelSetting;

-- UserPromotionRecord表
DESCRIBE UserPromotionRecord;

-- UserCommunityInfluence表
DESCRIBE UserCommunityInfluence;

-- Achievement表
DESCRIBE Achievement;

-- UserAchievementRecord表
DESCRIBE UserAchievementRecord;

-- 3. 显示表之间的关系（外键约束）
SELECT 
    TABLE_NAME,
    COLUMN_NAME,
    CONSTRAINT_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE 
WHERE TABLE_SCHEMA = 'community_influence' 
AND REFERENCED_TABLE_NAME IS NOT NULL
ORDER BY TABLE_NAME, COLUMN_NAME;

-- 4. 显示索引信息
SHOW INDEX FROM SystemUser;
SHOW INDEX FROM Community;
SHOW INDEX FROM User;
SHOW INDEX FROM LevelSetting;
SHOW INDEX FROM UserPromotionRecord;
SHOW INDEX FROM UserCommunityInfluence;
SHOW INDEX FROM Achievement;
SHOW INDEX FROM UserAchievementRecord;

-- 5. 显示数据类型统计
SELECT 
    DATA_TYPE,
    COUNT(*) as count
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_SCHEMA = 'community_influence'
GROUP BY DATA_TYPE
ORDER BY count DESC;

-- 6. 显示基础数据示例
-- SystemUser表数据
SELECT user_id, username, created_at FROM SystemUser ORDER BY user_id;

-- LevelSetting表数据
SELECT level_id, level_name, days_required FROM LevelSetting ORDER BY level_id;

-- Achievement表数据
SELECT achievement_id, achievement_name, description FROM Achievement ORDER BY achievement_id;

-- 7. 显示每个表的数据量
SELECT 'SystemUser' as table_name, COUNT(*) as record_count FROM SystemUser
UNION ALL
SELECT 'Community' as table_name, COUNT(*) as record_count FROM Community
UNION ALL
SELECT 'User' as table_name, COUNT(*) as record_count FROM User
UNION ALL
SELECT 'LevelSetting' as table_name, COUNT(*) as record_count FROM LevelSetting
UNION ALL
SELECT 'UserPromotionRecord' as table_name, COUNT(*) as record_count FROM UserPromotionRecord
UNION ALL
SELECT 'UserCommunityInfluence' as table_name, COUNT(*) as record_count FROM UserCommunityInfluence
UNION ALL
SELECT 'Achievement' as table_name, COUNT(*) as record_count FROM Achievement
UNION ALL
SELECT 'UserAchievementRecord' as table_name, COUNT(*) as record_count FROM UserAchievementRecord
ORDER BY table_name;