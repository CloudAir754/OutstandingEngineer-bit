import {createBrowserRouter, Navigate} from "react-router-dom";
import Home from "../pages/Home/index.jsx";
import LevelManage from "../pages/Level/level.jsx";
import Login from "../pages/Login/index.jsx";
import ResetPassword from "../pages/ResetPassword/index.jsx";
import Main from "../pages/Main/index.jsx";
import AchievementsPage from "../pages/Achievement/index.jsx";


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