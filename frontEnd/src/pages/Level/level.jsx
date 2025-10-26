import React, { useState } from 'react';
import { Input, Button, List, Card, Row, Col, Typography } from 'antd';
import axios from 'axios';
import { levelConfig } from '../../config/levelConfig.js';
import { UserOutlined, SearchOutlined } from '@ant-design/icons';
import config from '../../config/serverConfig.js';
const { Title, Text } = Typography;

const LevelManage = () => {
    const [area, setArea] = useState('');
    const [userId, setUserId] = useState('');
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        if (!area || !userId) {
            return alert('请输入社群名称和用户ID');
        }

        setLoading(true);
        try {
            const response = await axios.post(`${config.serverURL}/level`, { area, user_id: userId });
            console.log(response.data.data);
            setData(response.data.data.users_level || []);
        } catch (error) {
            console.error('查询失败:', error);
            alert('查询失败，请检查输入并重试');
        } finally {
            setLoading(false);
        }
    };

    const getLevelDetails = (level, activeDays) => {
        const currentLevel = levelConfig.find(item => item.level === level);
        const nextLevel = levelConfig.find(item => item.level === level + 1);

        return {
            title: currentLevel?.title || '未知',
            daysToNextLevel: nextLevel ? nextLevel.daysRequired - activeDays : null,
        };
    };

    return (
        <div style={{ padding: '20px',marginBottom: '40px' }}>
            {/* 搜索栏 */}
            <Row gutter={16} align="middle">
                {/* 社群名称 */}
                <Col>
                    <Text>领域名称：</Text>
                </Col>
                <Col>
                    <Input
                        placeholder="请输入领域名称"
                        value={area}
                        onChange={e => setArea(e.target.value)}
                    />
                </Col>

                {/* 用户ID */}
                <Col>
                    <Text>用户ID：</Text>
                </Col>
                <Col>
                    <Input
                        placeholder="请输入用户ID"
                        value={userId}
                        onChange={e => setUserId(e.target.value)}
                    />
                </Col>

                {/* 查询按钮 */}
                <Col>
                    <Button
                        type="primary"
                        icon={<SearchOutlined />}
                        onClick={handleSearch}
                        loading={loading}
                    >
                        查询
                    </Button>
                </Col>
            </Row>

            {/* 用户信息列表 */}
            <List
                grid={{ gutter: 16, column: 1 }}
                dataSource={data}
                renderItem={(item, index) => {
                    const { title, daysToNextLevel } = getLevelDetails(item.level, item.active_days);

                    return (
                        <List.Item>
                            <Card>
                                <Row align="middle" gutter={16}>
                                    {/* 第1列：排名 */}
                                    <Col span={2}>
                                        <Title level={4}>{index + 1}</Title>
                                    </Col>

                                    {/* 第2列：头像和用户ID */}
                                    <Col span={6}>
                                        <UserOutlined style={{ fontSize: '24px', color: '#1890ff', marginRight: '8px' }} />
                                        <Text strong>ID: {item.id}</Text>
                                    </Col>

                                    {/* 第3列：等级信息 */}
                                    <Col span={8}>
                                        <Text strong style={{ fontSize: '16px' }}>
                                            等级：{item.level} {title}
                                        </Text>
                                    </Col>

                                    {/* 第4列：活跃天数和晋升信息 */}
                                    <Col span={8}>
                                        <Text>达成规定活跃值的天数：{item.active_days}</Text>
                                        {daysToNextLevel !== null && (
                                            <div>
                                                <Text type="secondary">
                                                    晋升下一级所需的天数：{daysToNextLevel}
                                                </Text>
                                            </div>
                                        )}
                                    </Col>
                                </Row>
                            </Card>
                        </List.Item>
                    );
                }}
            />
        </div>
    );
};

export default LevelManage;
