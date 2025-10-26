import { useEffect, useState } from 'react';
import {Card, Row, Col, Typography} from 'antd';
import { TrophyOutlined } from '@ant-design/icons';
import axios from 'axios';
import config from '../../config/serverConfig.js';

const { Text } = Typography;

const AchievementsPage = () => {
    const [achievements, setAchievements] = useState([]);

    // 获取成就数据
    useEffect(() => {
        const fetchAchievements = async () => {
            try {
                const response = await axios.get(`${config.serverURL}/achievements`);
                if (response.data.code === 200) {
                    setAchievements(response.data.data.achievements);
                }
            } catch (error) {
                console.error('获取成就数据失败:', error);
            }
        };
        fetchAchievements();
    }, []);

    return (
        <div style={{ padding: '20px', backgroundColor: '#f5f5f5' }}>
            <Row gutter={[16, 16]}>
                {achievements.map((achievement) => (
                    <Col span={24} key={achievement.achievement_id}>
                        <Card
                            style={{
                                borderWidth: '1px',
                                borderColor: '#d9d9d9',
                                borderRadius: '12px',
                                padding: '10px 15px',
                            }}
                        >
                            <Row align="middle">
                                {/* 左侧图标 */}
                                <Col span={3}>
                                    <TrophyOutlined style={{ fontSize: '60px', color: '#1890ff' }} />
                                </Col>
                                {/* 右侧名称和内容 */}
                                <Col span={5}>
                                    <h1 style={{ margin: 0, fontWeight: 'bold', color: 'red', fontSize: '20px' }}>
                                        {achievement.name}
                                    </h1>
                                </Col>
                                <Col span={10}>
                                    <p style={{ margin: '5px 0 0', fontSize: '16px', lineHeight: '1.5' }}>
                                        {achievement.criteria}
                                    </p>
                                </Col>
                                <Col span={4}>
                                    <Text type="secondary" level={3}>达成该成就的人数:{achievement.achieved_people}</Text>
                                </Col>
                            </Row>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default AchievementsPage;



// import React, { useEffect, useState } from 'react';
// import {Card, Row, Col, Modal, Input, Select, message, Button, Typography} from 'antd';
// import { TrophyOutlined } from '@ant-design/icons';
// import axios from 'axios';
// import config from '../../config/serverConfig.js';
// const { Text } = Typography;
//
// const { Option } = Select;
//
// const AchievementsPage = () => {
//     const [achievements, setAchievements] = useState([]);
//     const [isModalOpen, setIsModalOpen] = useState(false);
//     const [newAchievement, setNewAchievement] = useState({
//         name: '',
//         criteria: '',
//         index: '',
//     });
//
//     // 获取成就数据
//     useEffect(() => {
//         const fetchAchievements = async () => {
//             try {
//                 const response = await axios.get(`${config.serverURL}/achievements`);
//                 if (response.data.code === 200) {
//                     setAchievements(response.data.data.achievements);
//                 }
//             } catch (error) {
//                 console.error('获取成就数据失败:', error);
//             }
//         };
//         fetchAchievements();
//     }, []);
//
//     // 打开模态框
//     const handleOpenModal = () => setIsModalOpen(true);
//
//     // 关闭模态框
//     const handleCloseModal = () => setIsModalOpen(false);
//
//     // 表单数据变更
//     const handleChange = (field, value) => {
//         setNewAchievement({ ...newAchievement, [field]: value });
//     };
//
//     // 提交新成就
//     const handleSubmit = async () => {
//         try {
//             const response = await axios.post(`${config.serverURL}/achievements`, newAchievement);
//             if (response.data.code === 200) {
//                 message.success('成就添加成功');
//                 setAchievements([...achievements, response.data.data.achievement]);
//                 handleCloseModal();
//             } else {
//                 message.error('成就添加失败');
//             }
//         } catch (error) {
//             console.error('添加成就失败:', error);
//             message.error('添加成就失败');
//         }
//     };
//
//     return (
//         <div style={{ padding: '20px', backgroundColor: '#f5f5f5' }}>
//             {/* 成就管理按钮 */}
//             <Button
//                 type="primary"
//                 style={{ marginBottom: '20px' }}
//                 onClick={handleOpenModal}
//             >
//                 成就管理
//             </Button>
//
//             {/* 成就列表 */}
//             <Row gutter={[16, 16]}>
//                 {achievements.map((achievement) => (
//                     <Col span={24} key={achievement.achievement_id}>
//                         <Card
//                             style={{
//                                 borderWidth: '1px',
//                                 borderColor: '#d9d9d9',
//                                 borderRadius: '8px',
//                                 padding: '10px 15px',
//                             }}
//                         >
//                             <Row align="middle">
//                                 {/* 左侧图标 */}
//                                 <Col span={4}>
//                                     <TrophyOutlined style={{ fontSize: '40px', color: '#1890ff' }} />
//                                 </Col>
//                                 {/* 右侧名称和内容 */}
//                                 <Col span={20}>
//                                     <h3 style={{ margin: 0, fontWeight: 'bold', color: 'red', fontSize: '20px' }}>
//                                         {achievement.name}
//                                     </h3>
//                                     <p style={{ margin: '5px 0 0', fontSize: '16px', lineHeight: '1.5' }}>
//                                         {achievement.criteria}
//                                     </p>
//                                 </Col>
//                                 <Col span={8}>
//                                     <Text>达成规定活跃值的天数：{item.active_days}</Text>
//                                     {daysToNextLevel !== null && (
//                                         <div>
//                                             <Text type="secondary">
//                                                 晋升下一级所需的天数：{daysToNextLevel}
//                                             </Text>
//                                         </div>
//                                     )}
//                                 </Col>
//                             </Row>
//                         </Card>
//                     </Col>
//                 ))}
//             </Row>
//
//             {/* 成就添加模态框 */}
//             <Modal
//                 title="添加新成就"
//                 visible={isModalOpen}
//                 onCancel={handleCloseModal}
//                 onOk={handleSubmit}
//                 okText="提交"
//                 cancelText="取消"
//             >
//                 <div>
//                     <label>成就名称</label>
//                     <Input
//                         placeholder="请输入成就名称"
//                         value={newAchievement.name}
//                         onChange={(e) => handleChange('name', e.target.value)}
//                         style={{ marginBottom: '10px' }}
//                     />
//
//                     <label>成就指标</label>
//                     <Select
//                         placeholder="请选择成就指标"
//                         value={newAchievement.index}
//                         onChange={(value) => handleChange('index', value)}
//                         style={{ width: '100%', marginBottom: '10px' }}
//                     >
//                         <Option value="influence">影响力</Option>
//                         <Option value="comment">评论数</Option>
//                         <Option value="like">点赞数</Option>
//                         <Option value="read">阅读量</Option>
//                     </Select>
//
//                     <label>成就条件</label>
//                     <Input
//                         placeholder="请输入达成成就的最小数值"
//                         value={newAchievement.criteria}
//                         onChange={(e) => handleChange('criteria', e.target.value)}
//                     />
//                 </div>
//             </Modal>
//         </div>
//     );
// };
//
// export default AchievementsPage;
