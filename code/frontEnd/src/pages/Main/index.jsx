import {useState} from 'react';
import * as Icons from '@ant-design/icons';
import { Layout, Menu } from 'antd';
import { Outlet, useNavigate } from "react-router-dom";
import navBarConfig from "../../config/navbar.js";
import HeaderComponent from "../../components/Header";
import {RouterAuth} from "../../router/routerAuth.jsx";

const items = navBarConfig.map((itemConfig) => {
    const IconComponent = Icons[itemConfig.icon];
    const children = itemConfig.children
        ? itemConfig.children.map((child) => ({
            key: child.id, // 子菜单的 key 使用 path 确保唯一性
            label: child.label,
            path: child.path,
        }))
        : null;

    return {
        key: itemConfig.id,
        icon: IconComponent ? <IconComponent /> : null,
        label: itemConfig.label,
        path: itemConfig.path,
        children,
    };
});

const { Sider, Content } = Layout;

const Main = () => {
    const [collapsed, setCollapsed] = useState(false);
    const navigate = useNavigate();

    const handleMenuClick = (e) => {
        // 递归查找目标项
        const findItemByKey = (items, key) => {
            for (const item of items) {
                if (item.key === parseInt(e.key, 10)) {
                    return item;
                }
                if (item.children) {
                    console.log(item.children);
                    const childItem = findItemByKey(item.children, key);
                    if (childItem) {
                        return childItem;
                    }
                }
            }
            return null;
        };

        const selectedItem = findItemByKey(items, e.key);

        if (selectedItem && selectedItem.path) {
            navigate(selectedItem.path, { replace: true }); // 跳转到对应路径
        }
    };



    return (
        <RouterAuth>
            <Layout className={"main-container"}>
                <Sider trigger={null} collapsible collapsed={collapsed}>
                    <Menu
                        theme="dark"
                        mode="inline"
                        defaultSelectedKeys={['1']}
                        items={items}
                        onClick={handleMenuClick}
                    />
                </Sider>
                <Layout>
                    <HeaderComponent collapsed={collapsed} setCollapsed={setCollapsed} />
                    <Content
                        style={{
                            margin: '24px 16px',
                            padding: 24,
                            minHeight: 280,
                        }}
                    >
                        <Outlet/>
                    </Content>
                </Layout>
            </Layout>
        </RouterAuth>
    );
};

export default Main;
