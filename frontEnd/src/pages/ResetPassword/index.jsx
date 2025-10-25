import React from 'react';
import { Button, Input, Form, Typography, message } from 'antd';
import axios from 'axios';
import CryptoJS from 'crypto-js';
import config from '../../config/serverConfig.js';
import resetStyle from './ResetPassword.module.css';
import {useNavigate} from "react-router-dom";

const { Title } = Typography;

/**
 * 重置密码页面组件
 * 
 * 该组件提供用户重置密码的功能，包括表单验证、密码一致性检查以及与后端API的交互
 * 
 * @returns {JSX.Element} 返回重置密码表单的React组件
 */
const ResetPassword = () => {
    const navigate = useNavigate();

    /**
     * 对密码进行MD5摘要处理
     * 
     * @param {string} password - 原始密码
     * @returns {string} MD5摘要后的密码
     */
    const hashPassword = (password) => {
        return CryptoJS.MD5(password).toString();
    };

    /**
     * 处理密码重置逻辑
     * 
     * 验证两次输入的密码是否一致，如果一致则向服务器发送PUT请求更新密码
     * 根据响应结果显示相应的成功或错误消息
     * 
     * @param {Object} values - 表单提交的数据对象
     * @param {string} values.newPassword - 新密码
     * @param {string} values.confirmPassword - 确认新密码
     * @returns {Promise<void>} 无返回值的异步函数
     */
    const handleReset = async (values) => {
        const { newPassword, confirmPassword } = values;

        // 检查两次输入的密码是否一致
        if (newPassword !== confirmPassword) {
            message.error('两次密码输入不一致');
            return;
        }

        // 对密码进行摘要处理
        const hashedPassword = hashPassword(newPassword);
        const payload = JSON.stringify({ password: hashedPassword });



        try {
            // 向服务器发送重置密码请求
            const response = await axios.put(`${config.serverURL}/reset`, payload, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            // 密码重置成功处理
            if (response.status === 200) {
                message.success('修改密码成功');
                // 重置成功后跳转到登录页面
                setTimeout(() => {
                    navigate('/login');
                }, 1000);
            }
        } catch (error) {
            // 错误处理：根据不同的HTTP状态码显示不同的错误信息
            if (error.response && error.response.status === 401) {
                message.error('该账号id不存在');
            } else {
                message.error('服务器端发生错误');
            }
        }
    };

    return (
        <div className={resetStyle['reset-container']}>
            <Form
                name="resetPassword"
                className={resetStyle['reset-form']}
                onFinish={handleReset}
            >
                {/* 账号输入项被注释掉，当前版本不需要用户输入账号 */}

                {/* 新密码输入框 */}
                <Form.Item
                    name="newPassword"
                    rules={[
                        { required: true, message: '请输入新密码' },
                        { min: 6, message: '密码长度不能小于6位' },
                    ]}
                >
                    <Input.Password placeholder="新密码" />
                </Form.Item>
                
                {/* 确认新密码输入框 */}
                <Form.Item
                    name="confirmPassword"
                    rules={[
                        { required: true, message: '请输入新密码' },
                        { min: 6, message: '密码长度不能小于6位' },
                    ]}
                >
                    <Input.Password placeholder="确认新密码" />
                </Form.Item>
                
                {/* 提交按钮 */}
                <Form.Item>
                    <Button type="primary" htmlType="submit" className={resetStyle['reset-button']}>
                        重置
                    </Button>
                </Form.Item>
            </Form>
        </div>
    );
};

export default ResetPassword;