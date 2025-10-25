import React, { useState } from 'react';
import { Input, Button, List, Card, Row, Col, Typography } from 'antd';
import axios from 'axios';
import { levelConfig } from '../../config/levelConfig.js';
import { UserOutlined, SearchOutlined } from '@ant-design/icons';
import config from '../../config/serverConfig.js';
const { Title, Text } = Typography;

/**
 * 等级管理组件，用于根据社群名称和用户 ID 查询用户的等级信息。
 * 包含搜索功能与结果展示列表。
 */
const LevelManage = () => {
    // 状态定义：领域名称、用户ID、数据源、加载状态
    // React 组件的状态声明；状态值和状态更新函数绑定，初始化为空字符串；
    // 单向绑定：area用于读取当前状态值；setArea用于修改状态值，调用后会触发组件重新渲染
    const [area, setArea] = useState('');
    const [userId, setUserId] = useState('');
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);

    /**
     * 处理搜索请求的异步函数（async）。
     * 校验输入后发送 POST 请求获取用户等级数据，并更新到 state 中。
     * 若请求失败则弹出提示并打印错误日志。
     */
    const handleSearch = async () => {
        if (!area || !userId) {
            return alert('请输入社群名称和用户ID');
        }

        setLoading(true);
        try {
            // awati，用于等待 Promise 对象的解决结果；暂停函数执行直到 Promise 完成，然后继续执行并返回结果
            // await 等待 axios.post HTTP 请求完成后再继续执行
            // 获取用户等级数据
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

    /**
     * 获取指定等级对应的标题及距离下一等级所需天数。
     * @param {number} level 当前等级
     * @param {number} activeDays 已完成活跃天数
     * @returns {{title: string, daysToNextLevel: number|null}} 返回等级标题和剩余晋升天数（如无下一级别则为null）
     */
    const getLevelDetails = (level, activeDays) => {
        //在 levelConfig 数组中查找与传入 level 匹配的配置项；使用 find 方法返回第一个满足条件的元素
        // find(    item =>          item.level === level    )
        const currentLevel = levelConfig.find(item => item.level === level);
        const nextLevel = levelConfig.find(item => item.level === level + 1);

        return {
            // ?. 语法，用于处理对象属性的访问，如果对象不存在该属性则返回 null
            title: currentLevel?.title || '未知',
            daysToNextLevel: nextLevel ? nextLevel.daysRequired - activeDays : null,
        };
    };

    // jsx 对象
    return (
        <div style={{ padding: '20px', marginBottom: '40px' }}>
            {/* 搜索区域布局 */}
            <Row gutter={16} align="middle">
                {/* 社群名称输入框 */}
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

                {/* 用户ID输入框 */}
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

            {/* 展示用户等级信息的结果列表 */}
            <List
                grid={{ gutter: 16, column: 1 }}
                dataSource={data}
                renderItem={(item, index) => {
                    const { title, daysToNextLevel } = getLevelDetails(item.level, item.active_days);

                    return (
                        <List.Item>
                            <Card>
                                <Row align="middle" gutter={16}>
                                    {/* 排名显示 */}
                                    <Col span={2}>
                                        <Title level={4}>{index + 1}</Title>
                                    </Col>

                                    {/* 用户头像和ID */}
                                    <Col span={6}>
                                        <UserOutlined style={{ fontSize: '24px', color: '#1890ff', marginRight: '8px' }} />
                                        <Text strong>ID: {item.id}</Text>
                                    </Col>

                                    {/* 等级信息 */}
                                    <Col span={8}>
                                        <Text strong style={{ fontSize: '16px' }}>
                                            等级：{item.level} {title}
                                        </Text>
                                    </Col>

                                    {/* 活跃天数与晋升进度 */}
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