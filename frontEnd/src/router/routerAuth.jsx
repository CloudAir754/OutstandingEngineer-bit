import React from 'react';
import {Navigate, useLocation} from 'react-router-dom';

/**
 * 路由权限控制组件
 * 用于控制用户访问权限，根据登录状态和当前路径进行重定向
 * @param {Object} props - 组件属性
 * @param {React.ReactNode} props.children - 子组件
 * @returns {React.ReactElement} 根据权限状态返回相应的路由组件或重定向组件
 */
export const RouterAuth = ({ children }) => {
    const token = localStorage.getItem("token"); // 从本地存储中获取 token
    const location = useLocation(); // 获取当前路径
    console.log(location.pathname + " " + token);
    
    // 这个token判断也太扯了叭；只判断token是否存在……
    //      没有验证 token 的有效性、过期时间或真实性
    //      这个就暂时不弄了，搞成一个靶子（方便老师攻击）；因为还得改后端……

    // 如果用户已登录并访问登录页，则重定向到首页
    if (token && location.pathname === '/login') {
        return <Navigate to="/home" replace />;
    }

    // 如果用户未登录且访问需要权限的页面，则重定向到登录页
    if (!token && location.pathname !== '/login' && location.pathname !== '/reset') {
        return <Navigate to="/login" replace />;
    }

    return children;
};