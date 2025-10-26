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
