-- 社群影响力评估系统数据库构建脚本
-- 数据库名称: community_influence
-- 设置字符集
SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;
SET CHARSET utf8mb4;
SET character_set_results = utf8mb4;


-- 创建数据库
CREATE DATABASE IF NOT EXISTS community_influence CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE community_influence;

-- 1. 系统用户表 (SystemUser)
-- 用于系统登录认证
CREATE TABLE IF NOT EXISTS SystemUser (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. 社群表 (Community)  
-- 存储社群基本信息
CREATE TABLE IF NOT EXISTS Community (
    community_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) UNIQUE NOT NULL,
    user_count INT DEFAULT 0,
    activity_threshold INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 3. 用户表 (User)
-- 存储用户基本信息
CREATE TABLE IF NOT EXISTS User (
    user_id INT PRIMARY KEY,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 4. 等级设置表 (LevelSetting)
-- 定义各等级所需的活跃天数
CREATE TABLE IF NOT EXISTS LevelSetting (
    level_id INT PRIMARY KEY,
    level_name VARCHAR(50) NOT NULL,
    days_required INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. 用户晋级记录表 (UserPromotionRecord)
-- 存储用户在社群中的等级和活跃信息
CREATE TABLE IF NOT EXISTS UserPromotionRecord (
    record_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    community_id INT NOT NULL,
    current_level INT DEFAULT 1,
    active_days INT DEFAULT 0,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES User(user_id),
    FOREIGN KEY (community_id) REFERENCES Community(community_id),
    FOREIGN KEY (current_level) REFERENCES LevelSetting(level_id),
    UNIQUE KEY unique_user_community (user_id, community_id)
);

-- 6. 用户社群影响力表 (UserCommunityInfluence)
-- 存储用户每日影响力数据，这是核心表
CREATE TABLE IF NOT EXISTS UserCommunityInfluence (
    influence_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    community_id INT NOT NULL,
    record_date DATE NOT NULL,
    influence_score DECIMAL(10,1) DEFAULT 0.0,
    inactivity_days INT DEFAULT 0,
    updated_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES User(user_id),
    FOREIGN KEY (community_id) REFERENCES Community(community_id),
    UNIQUE KEY unique_user_community_date (user_id, community_id, record_date)
);

-- 7. 成就表 (Achievement)
-- 定义系统中的成就类型
CREATE TABLE IF NOT EXISTS Achievement (
    achievement_id INT PRIMARY KEY,
    achievement_name VARCHAR(100) NOT NULL,
    description TEXT,
    criteria TEXT,
    reward_points INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. 用户成就记录表 (UserAchievementRecord)
-- 记录用户获得的成就
CREATE TABLE IF NOT EXISTS UserAchievementRecord (
    record_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    community_id INT NOT NULL,
    achievement_id INT NOT NULL,
    achieved BOOLEAN DEFAULT FALSE,
    achievement_date TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES User(user_id),
    FOREIGN KEY (community_id) REFERENCES Community(community_id),
    FOREIGN KEY (achievement_id) REFERENCES Achievement(achievement_id),
    UNIQUE KEY unique_user_community_achievement (user_id, community_id, achievement_id)
);

-- 插入基础数据

-- 插入系统用户（默认管理员）
INSERT INTO SystemUser (username, password) VALUES 
('admin', 'admin123'),
('test', 'test123');

-- 插入等级设置数据
INSERT INTO LevelSetting (level_id, level_name, days_required) VALUES 
(1, '新手', 0),
(2, '初级', 7),
(3, '中级', 30),
(4, '高级', 90),
(5, '专家', 365);

-- 插入成就数据
INSERT INTO Achievement (achievement_id, achievement_name, description, criteria, reward_points) VALUES 
(1, '备受瞩目', '成为社群影响力最高者', '当日影响力排名第一', 100),
(2, '乐于交流', '积极参与社群讨论', '评论数超过10条', 50),
(3, '活跃用户', '保持活跃状态', '连续活跃7天', 80);

-- 创建索引优化查询性能
CREATE INDEX idx_community_name ON Community(name);
CREATE INDEX idx_user_community_influence_date ON UserCommunityInfluence(community_id, record_date);
CREATE INDEX idx_user_community_influence_user ON UserCommunityInfluence(user_id, community_id);
CREATE INDEX idx_user_promotion_community ON UserPromotionRecord(community_id);
CREATE INDEX idx_user_promotion_user ON UserPromotionRecord(user_id);
CREATE INDEX idx_user_achievement_community ON UserAchievementRecord(community_id);
CREATE INDEX idx_user_achievement_user ON UserAchievementRecord(user_id);

-- 验证创建结果
SHOW DATABASES;