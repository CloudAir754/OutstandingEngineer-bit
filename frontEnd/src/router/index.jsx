import {createBrowserRouter, Navigate} from "react-router-dom";
import Home from "../pages/Home/index.jsx";
import LevelManage from "../pages/Level/level.jsx";
import Login from "../pages/Login/index.jsx";
import ResetPassword from "../pages/ResetPassword/index.jsx";
import Main from "../pages/Main/index.jsx";
import AchievementsPage from "../pages/Achievement/index.jsx";

/**
 * 创建应用的路由配置对象
 * 使用react-router-dom的createBrowserRouter方法配置应用的所有路由
 * 包含主页面路由和登录页面路由，主页面下包含多个子路由
 * @returns {Router} 返回配置好的路由器对象
 */
const router = createBrowserRouter([
    {
        path: "/",
        element: <Main/>,
        children: [
            {
                path:"/",
                element: <Navigate to={"/home"} replace/>
            },
            //各功能模块功能
            {
                path:"/home",
                element: <Home/>
            },
            {
                path:"/user",
                element: <ResetPassword/>
            },
            {
                path:"/level",
                element: <LevelManage/>
            },
            {
                path:"/achievements",
                element: <AchievementsPage/>
            }
        ]
    }, {
        path: "/login",
        element: <Login/>
    }
])

export default router;