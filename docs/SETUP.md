# 万林 - Weekly Learning Plan 开发设置指南

## 项目概述

这是一个每周学习计划功能，用户可以和AI角色Maria一起制定个性化的中文学习计划。

## 技术栈

- **前端**: React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion
- **后端**: Python Flask + PostgreSQL + SQLAlchemy
- **状态管理**: Zustand
- **API**: RESTful

## 开发环境要求

- Node.js 18+
- Python 3.11+
- PostgreSQL 14+
- npm 或 yarn

## 安装步骤

### 1. 克隆项目

```bash
git clone <repository-url>
cd wanlin
```

### 2. 安装前端依赖

```bash
cd frontend
npm install
```

### 3. 配置前端环境变量

创建 `frontend/.env` 文件：

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

### 4. 安装后端依赖

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 5. 配置后端环境变量

复制并编辑 `.env.example` 为 `.env`：

```bash
cd backend
cp .env.example .env
```

编辑 `.env` 文件：

```env
FLASK_APP=app
FLASK_ENV=development
SECRET_KEY=your-secret-key-here

# 数据库配置
DATABASE_URL=postgresql://username:password@localhost:5432/wanlin

# CORS
ALLOWED_ORIGINS=http://localhost:3000

# 服务器
PORT=5000
```

### 6. 创建PostgreSQL数据库

```bash
# 登录PostgreSQL
psql -U postgres

# 创建数据库
CREATE DATABASE wanlin;

# 退出
\q
```

### 7. 初始化数据库

```bash
cd backend
source venv/bin/activate  # 如果还没激活
flask db init
flask db migrate -m "Initial migration"
flask db upgrade
```

## 运行项目

### 启动后端服务器

```bash
cd backend
source venv/bin/activate
python run.py
```

后端将运行在 `http://localhost:5000`

### 启动前端开发服务器

在新的终端窗口：

```bash
cd frontend
npm run dev
```

前端将运行在 `http://localhost:3000`

## 访问应用

打开浏览器访问: `http://localhost:3000`

## API测试

你可以使用以下工具测试API：

### 使用curl

```bash
# 健康检查
curl http://localhost:5000/api/health

# 开始创建计划
curl -X POST http://localhost:5000/api/v1/weekly-plan/start \
  -H "Content-Type: application/json" \
  -d '{"user_id": "test_user", "character": "maria"}'
```

### 使用Postman

导入以下API端点到Postman：

- POST `/api/v1/weekly-plan/start` - 开始创建计划
- GET `/api/v1/weekly-plan/topics/{category}` - 获取话题选项
- POST `/api/v1/weekly-plan/select-topic` - 选择话题
- POST `/api/v1/weekly-plan/set-intensity` - 设置强度
- POST `/api/v1/weekly-plan/finalize` - 完成计划创建
- GET `/api/v1/weekly-plan/{plan_id}` - 获取计划详情

## 开发工具

### 前端

```bash
# 类型检查
npm run type-check

# 代码检查
npm run lint

# 构建生产版本
npm run build
```

### 后端

```bash
# 运行测试
pytest

# 代码格式化
black app/

# 创建新的数据库迁移
flask db migrate -m "Description"

# 应用迁移
flask db upgrade
```

## 项目结构

```
wanlin/
├── frontend/                 # React前端
│   ├── src/
│   │   ├── features/         # 功能模块
│   │   │   └── weeklyPlan/   # 每周学习计划功能
│   │   │       ├── components/
│   │   │       │   ├── PlanCreation/    # 计划创建组件
│   │   │       │   ├── PlanView/        # 计划查看组件
│   │   │       │   ├── MariaInteraction/ # Maria交互组件
│   │   │       │   └── shared/          # 共享组件
│   │   │       ├── api/         # API客户端
│   │   │       └── hooks/       # 自定义hooks
│   │   ├── pages/              # 页面组件
│   │   └── types/              # TypeScript类型
│   └── package.json
│
├── backend/                  # Flask后端
│   ├── app/
│   │   ├── models/           # 数据库模型
│   │   ├── routes/           # API路由
│   │   ├── services/         # 业务逻辑
│   │   └── __init__.py       # App factory
│   ├── migrations/           # 数据库迁移
│   ├── config.py             # 配置
│   ├── run.py                # 启动脚本
│   └── requirements.txt
│
└── docs/                     # 文档
    └── SETUP.md
```

## 常见问题

### 1. 数据库连接失败

确保PostgreSQL服务正在运行：

```bash
# macOS
brew services start postgresql

# Linux
sudo systemctl start postgresql

# Windows
# 使用服务管理器启动PostgreSQL服务
```

### 2. 端口被占用

如果5000或3000端口被占用，可以修改：

- 前端：在 `vite.config.ts` 中修改 `server.port`
- 后端：在 `.env` 中修改 `PORT`

### 3. CORS错误

确保后端 `.env` 中的 `ALLOWED_ORIGINS` 包含前端URL。

### 4. 模块导入错误

确保已安装所有依赖：

```bash
# 前端
cd frontend && npm install

# 后端
cd backend && pip install -r requirements.txt
```

## 下一步

现在你可以：

1. 访问 `http://localhost:3000` 查看应用
2. 点击"开始规划这周的学习"创建你的第一个学习计划
3. 和Maria一起选择学习内容
4. 查看文档了解更多功能

## 需要帮助？

- 查看 [开发文档](../README.md)
- 提交 Issue
- 联系开发团队

## 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## License

MIT
