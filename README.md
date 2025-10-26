# 社区影响力评估系统

这是一个综合性的社区影响力评估系统，包含三个子项目：前端展示系统、数据生成系统和后端影响力评估系统。该项目旨在分析和展示社区成员的影响力，帮助识别活跃用户和关键贡献者。
该项目用于BIT大四卓越工程师课程，有诸多不完善的地方， ==请勿直接用于实际生产环境==。

## 项目结构

```
.
├── frontEnd/                 # 前端展示系统
├── backend_DataGenerator/    # 数据生成系统
└── backend_InfluenceEvaluation/        # 后端影响力评估系统
```

## 子项目功能概述

### 1. 前端展示系统 (frontEnd)

这是一个基于 React 的前端应用，用于展示社区影响力数据和用户信息。主要功能包括：

- 用户登录和身份验证
- 社区数据展示（影响力排名、用户等级等）
- 图表可视化展示用户影响力趋势
- 成就系统展示
- 用户等级查询

技术栈：
- React
- Ant Design
- React Router
- Redux

### 2. 数据生成系统 (backend_DataGenerator)

这是一个 Node.js Express 服务，用于模拟生成社区用户数据。主要功能包括：
- 生成模拟的社区用户数据（发帖数、阅读数、点赞数等）
- 提供 API 接口供后端系统获取模拟数据
- 支持按社区区域生成不同规模的数据

技术栈：
- Node.js
- Express
- Faker.js

实质就是生成一份模拟数据，然后通过接口返回给前端展示。以json格式存数据
【已完成初步整理】

### 3. 后端影响力评估系统 (backend_InfluenceEvaluation)

这是核心的后端系统，负责计算和管理用户影响力。主要功能包括：

- 从数据生成系统获取用户数据
- 计算用户影响力分数
- 管理用户等级和晋升
- 跟踪用户成就
- 提供 RESTful API 接口
- 用户认证和权限管理

技术栈：
- Node.js
- Express
- MySQL
- JSON Web Token (JWT)

## 启动脚本

### 前端展示系统

```bash
cd frontEnd
npm install
npm run dev
```

默认运行在 `http://localhost:5173`

### 数据生成系统

```bash
cd backend_DataGenerator
npm install
npm start
```

默认运行在 `http://localhost:3001`

### 后端影响力评估系统

```bash
cd backend_InfluenceEvaluation
npm install
npm start
```

默认运行在 `http://localhost:3000`

## 数据库配置

后端系统需要 MySQL 数据库支持。请确保已安装并运行 MySQL，并根据 `backend_InfluenceEvaluation/config/db.js` 中的配置创建相应的数据库和表结构。

## 系统交互流程

1. 前端系统通过 API 与后端影响力评估系统通信
2. 后端影响力评估系统定期从数据生成系统获取模拟用户数据
3. 后端系统计算用户影响力并存储到数据库
4. 前端展示系统从后端获取数据并可视化展示

## 注意事项

1. 该版本正在开发中，功能 incomplete，请勿直接用于实际生产环境。
2. 移植于半成品内容，需要调整诸多接口

### 以下事项未整理
backend_influenceEvaluation 整个项目未整理
- routes【暂时不整理】
    - InfluenceRouter
    - userInfluenceRouter
frontEnd 以下模块未整理
- pages
    - Archievement【暂时不整理】


## 补充
### db_test

安装方法
```
npm install
```
运行方法
```
node xxx.js
Get-Content .\database_schema.sql -Encoding UTF8 | mysql -u root -p --default-character-set=utf8mb4
```