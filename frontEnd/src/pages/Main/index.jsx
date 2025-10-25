import {useState} from 'react';
import * as Icons from '@ant-design/icons';
import { Layout, Menu } from 'antd';
import { Outlet, useNavigate } from "react-router-dom";
import navBarConfig from "../../config/navbar.js";
import HeaderComponent from "../../components/Header";
import {RouterAuth} from "../../router/routerAuth.jsx";

// 这里是页面的基本逻辑，完成了左边导航栏，右边内容的 结构
// 且右边的内容会收到左边的点击而钩子更新

/**
 * 将导航配置映射为菜单项数组，每个菜单项包含图标、标签、路径等信息
 * @returns {Array} 菜单项数组，每个元素包含 key, icon, label, path 和 children 属性
 */
const items = navBarConfig.map((itemConfig) => {    
    //定义一个常量 items，通过遍历 navBarConfig 数组，将每个导航配置项转换成菜单项对象

    const IconComponent = Icons[itemConfig.icon]; // 使用图标名称获取图标组件（ant-design）
    const children = itemConfig.children
        ? itemConfig.children.map((child) => ({ //如果有子菜单，则遍历每个子项并创建新的对象结构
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

/**
 * 主布局组件，包含侧边栏菜单和内容区域
 * 提供页面整体结构，包括菜单点击跳转功能
 */
const Main = () => {
    const [collapsed, setCollapsed] = useState(false);
    const navigate = useNavigate();

    /**
     * 处理菜单点击事件，根据选中项的 key 查找对应路径并进行页面跳转
     * @param {Object} e - 菜单点击事件对象，包含 key 属性表示被点击项的标识
     */
    const handleMenuClick = (e) => {
        // 递归查找目标项
        const findItemByKey = (items, key) => {
            for (const item of items) {
                 // 遍历当前层级的所有菜单项

                if (item.key === parseInt(e.key, 10)) {
                    // parseInt 将字符串转换成数字，以10为基数
                    // 比较当前菜单项的key是否与目标key相等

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

        // 递归查找目标项，这个很有意思
        const selectedItem = findItemByKey(items, e.key);

        // 如果找到目标项且包含路径，则进行页面跳转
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