import React from 'react';
import {Button, Input, Form, Typography, message} from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import config from '../../config/serverConfig.js';
import loginStyle from './Login.module.css';
import axios from 'axios';
import CryptoJS from 'crypto-js';// 摘要库，对密码提高安全性

const { Title } = Typography;

/**
 * 登录组件
 * 提供用户登录界面，处理登录逻辑并跳转到主页
 */
const Login = () => {
    const navigate = useNavigate();

    /**
     * 处理登录请求
     * @param {Object} values - 表单提交的数据对象
     * @param {string} values.id - 用户输入的账号
     * @param {string} values.password - 用户输入的密码
     * 
     * 功能描述：
     * 1. 向后端发送登录请求
     * 2. 成功时将token存储至localStorage，并跳转到/home页面
     * 3. 失败时根据错误类型显示相应的提示信息
     */
    const handleLogin = (values) => {
        const { id, password } = values;
        console.log("按钮点击");

         // 对密码进行SHA256摘要处理
        const hashedPassword = CryptoJS.SHA256(password).toString();
        
        // 发送POST请求进行登录验证；基于config中的server根URL拼接
        axios.post(`${config.serverURL}/login`, { id, hashedPassword}, {
            headers: {
                'Content-Type': 'application/json',
            }
        })
            // then 就是成功响应的执行体
            .then(response => {
                // 登录成功：保存token并跳转到首页
                const { token } = response.data;
                localStorage.setItem('token', token); // 持久化存储token
                navigate('/home');

            })
            // catch 就是失败响应的执行体
            .catch(error => {
                // 根据响应状态码判断错误原因并给出相应提示
                if (error.response && error.response.status === 401) {
                    message.error('输入的账号或密码有误');
                } else {
                    message.error('服务器端发生错误');
                }
            });
    };

    return (
        <div className={loginStyle['login-container']}>
            <img src="../../assets/sys.png" alt="Logo" className={loginStyle.logo} />
            <Title level={2} className={loginStyle['login-title']}>稳定社群影响力动态评估系统</Title>
            <Form
                name="login"
                className={loginStyle['login-form']}

                // Form 组件的 onFinish 属性绑定了 handleLogin 函数;当表单通过验证并提交时，onFinish 会自动调用 handleLogin
                onFinish={handleLogin}
                
            >
                <Form.Item
                    name="id"
                    rules={[{ required: true, message: '请输入账号' }]}
                >
                    <Input placeholder="账号" />
                </Form.Item>
                <Form.Item
                    name="password"
                    rules={[{ required: true, message: '请输入密码' }]}
                >
                    <Input.Password placeholder="密码" />
                </Form.Item>
{/*                <Link to="/reset" className={loginStyle['reset-password-link']}>
                    重置密码
                </Link>*/}
                <Form.Item>
                    <Button type="primary" htmlType="submit" className={loginStyle['login-button']}>
                        登录
                    </Button>
                </Form.Item>
            </Form>
        </div>
    );
};

export default Login;