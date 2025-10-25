export default [
    {
        id: 1,
        path: "/home",
        label: "影响力分析",
        icon: "LineChartOutlined",
    },
    {
        id: 2,
        path: "/level",
        label: "等级管理",
        icon: "CarryOutOutlined",
    },
    {
        id: 3,
        label: "成就管理",
        icon: "TrophyOutlined",
        children: [
            {
                id:5,
                path: "/achievements",
                label: "成就一览",
            },
        ],
    },
    {
        id: 4,
        label: "用户管理",
        icon: "UserOutlined",
        children: [
            {
                id:6,
                path: "/user",
                label: "重置密码",
            },
        ],
    },
];
// 默认导出，即使文件中没有显式的 navBarConfig 变量定义，也可以在导入时自定义名称
// 导入的 navBarConfig 是对 navbar.js 默认导出内容的引用别名