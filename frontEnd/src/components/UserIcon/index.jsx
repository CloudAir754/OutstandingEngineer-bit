import React from 'react';
import { DownOutlined, UserOutlined } from '@ant-design/icons';
import { Avatar, Space, Dropdown } from 'antd';
import { useNavigate } from 'react-router-dom';

const UserIcon = () => {
    const navigate = useNavigate();

    const items = [
        // {
        //     key: '1',
        //     label: '用户中心',
        // },
        {
            key: '2',
            danger: true,
            label: '退出登录',
            onClick: () => {
                localStorage.removeItem("token");
                navigate('/login'); // 导航到 /login 页面
            }
        },
    ];

    return (
        <div>
            <Avatar icon={<UserOutlined />} />
            <Dropdown menu={{ items }}>
                <Space>
                    <DownOutlined />
                </Space>
            </Dropdown>
        </div>
    );
};

export default UserIcon;
