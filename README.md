# 万林 (Wanlin) - Weekly Learning Plan Feature

## 项目概述

**功能名称**: Weekly Learning Plan（每周学习计划）
**代号**: Maria's Weekly Challenge

用户和AI角色Maria一起制定个性化的每周学习计划，包含4类学习内容，通过对话式交互完成计划制定。

## 技术栈

### 前端
- React 18
- TypeScript
- Vite
- Zustand (状态管理)
- Tailwind CSS
- Framer Motion (动画)
- React Router

### 后端
- Python 3.11+
- Flask
- PostgreSQL
- SQLAlchemy

## 项目结构

```
wanlin/
├── frontend/              # React前端应用
│   ├── src/
│   │   ├── features/      # 功能模块
│   │   │   └── weeklyPlan/
│   │   ├── components/    # 共享组件
│   │   ├── hooks/         # 自定义hooks
│   │   ├── utils/         # 工具函数
│   │   └── types/         # TypeScript类型
│   └── package.json
├── backend/               # Flask后端应用
│   ├── app/
│   │   ├── models/        # 数据库模型
│   │   ├── routes/        # API路由
│   │   ├── services/      # 业务逻辑
│   │   └── utils/         # 工具函数
│   ├── migrations/        # 数据库迁移
│   └── requirements.txt
├── docs/                  # 项目文档
└── README.md
```

## 快速开始

### 前端开发

```bash
cd frontend
npm install
npm run dev
```

### 后端开发

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
flask run
```

### 数据库设置

```bash
cd backend
flask db upgrade
```

## 功能特性

### Phase 1 - MVP (2周)

- ✅ 5步向导式计划创建流程
- ✅ Maria对话式交互
- ✅ 4类学习话题选择
  - 🇨🇳 中国文化
  - 🎾 Maria的专业领域（网球）
  - 🏠 日常生活场景
  - 📚 语言知识点
- ✅ Timeline周视图
- ✅ 每日进度追踪
- ✅ Maria实时鼓励和庆祝

### Phase 2 - 增强功能 (1周)

- 📊 数据统计和图表
- 🎨 高级动画效果
- 🔄 计划调整功能
- 📤 分享功能

## 开发规范

- 遵循 ESLint 和 Prettier 配置
- 使用 TypeScript 严格模式
- 组件使用 functional components + hooks
- API 遵循 RESTful 设计
- 提交信息遵循 Conventional Commits

## License

MIT
