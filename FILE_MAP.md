# 📁 万林项目文件地图

## 📍 项目位置
```
/home/user/wanlin
```

## 🗂️ 完整文件结构

```
wanlin/
│
├── 📄 README.md                           # 项目说明文档
├── 📄 .gitignore                          # Git忽略配置
│
├── 📁 frontend/                            # 前端项目
│   ├── 📄 package.json                    # 前端依赖配置
│   ├── 📄 vite.config.ts                  # Vite构建配置
│   ├── 📄 tsconfig.json                   # TypeScript配置
│   ├── 📄 tailwind.config.js              # Tailwind CSS配置
│   ├── 📄 index.html                      # HTML入口
│   │
│   └── 📁 src/                            # 源代码
│       ├── 📄 main.tsx                    # 应用入口
│       ├── 📄 App.tsx                     # 根组件
│       ├── 📄 index.css                   # 全局样式
│       │
│       ├── 📁 pages/                      # 页面组件
│       │   ├── HomePage.tsx               # 首页
│       │   └── WeeklyPlanPage.tsx         # 学习计划页面
│       │
│       ├── 📁 types/                      # TypeScript类型定义
│       │   └── weeklyPlan.ts              # 学习计划相关类型
│       │
│       └── 📁 features/weeklyPlan/        # 学习计划功能模块
│           │
│           ├── 📁 api/                    # API客户端
│           │   └── planApi.ts             # 计划API调用
│           │
│           └── 📁 components/             # React组件
│               │
│               ├── 📁 MariaInteraction/   # Maria交互组件
│               │   ├── MariaAvatar.tsx    # Maria头像
│               │   ├── MariaBubble.tsx    # Maria消息气泡
│               │   ├── MariaCelebration.tsx # 庆祝动画
│               │   └── index.tsx
│               │
│               ├── 📁 PlanCreation/       # 计划创建流程
│               │   ├── WelcomeScreen.tsx  # 欢迎界面
│               │   ├── IntensitySelector.tsx # 强度选择器
│               │   ├── TopicSelector.tsx  # 话题选择器
│               │   ├── PlanSummary.tsx    # 计划总结
│               │   └── index.tsx          # 主向导组件
│               │
│               ├── 📁 PlanView/           # 计划查看
│               │   └── index.tsx          # 计划视图
│               │
│               └── 📁 shared/             # 共享组件
│                   ├── StepIndicator.tsx  # 步骤指示器
│                   ├── TopicCard.tsx      # 话题卡片
│                   └── index.tsx
│
├── 📁 backend/                             # 后端项目
│   ├── 📄 requirements.txt                # Python依赖
│   ├── 📄 config.py                       # 配置文件
│   ├── 📄 run.py                          # 启动脚本
│   ├── 📄 .env.example                    # 环境变量示例
│   │
│   └── 📁 app/                            # Flask应用
│       ├── 📄 __init__.py                 # App factory
│       │
│       ├── 📁 models/                     # 数据模型
│       │   ├── __init__.py
│       │   ├── weekly_plan.py             # 每周计划模型
│       │   ├── plan_topic.py              # 话题模型
│       │   ├── daily_progress.py          # 每日进度模型
│       │   ├── maria_interaction.py       # Maria互动模型
│       │   └── content_library.py         # 内容库模型
│       │
│       └── 📁 routes/                     # API路由
│           ├── __init__.py
│           ├── weekly_plan.py             # 计划相关API
│           └── maria.py                   # Maria相关API
│
└── 📁 docs/                                # 文档
    ├── SETUP.md                           # 开发设置指南
    └── PROGRESS.md                        # 开发进度报告
```

## 🎯 关键文件说明

### 前端核心文件
- **`frontend/src/main.tsx`** - React应用入口
- **`frontend/src/App.tsx`** - 路由配置
- **`frontend/src/types/weeklyPlan.ts`** - 完整的TypeScript类型定义（30+接口）
- **`frontend/src/features/weeklyPlan/components/PlanCreation/index.tsx`** - 主向导组件（整合5步流程）

### 后端核心文件
- **`backend/run.py`** - Flask应用启动入口
- **`backend/app/__init__.py`** - Flask应用工厂
- **`backend/app/routes/weekly_plan.py`** - 9个核心API端点
- **`backend/app/models/`** - 5个数据库模型

### 文档文件
- **`README.md`** - 项目概述
- **`docs/SETUP.md`** - 详细的开发环境设置指南
- **`docs/PROGRESS.md`** - 完整的开发进度报告

## 📊 文件统计

- **总文件数**: 45个文件
- **前端代码**: 25+ TypeScript/TSX文件
- **后端代码**: 10+ Python文件
- **文档**: 4个Markdown文件
- **配置文件**: 6个配置文件

## 🔗 快速访问

### 查看主要组件
```bash
# 查看欢迎界面组件
cat /home/user/wanlin/frontend/src/features/weeklyPlan/components/PlanCreation/WelcomeScreen.tsx

# 查看Maria头像组件
cat /home/user/wanlin/frontend/src/features/weeklyPlan/components/MariaInteraction/MariaAvatar.tsx

# 查看API路由
cat /home/user/wanlin/backend/app/routes/weekly_plan.py
```

### 查看文档
```bash
# 查看README
cat /home/user/wanlin/README.md

# 查看设置指南
cat /home/user/wanlin/docs/SETUP.md

# 查看开发进度
cat /home/user/wanlin/docs/PROGRESS.md
```

## 💡 如何在代码编辑器中打开

### VS Code
```bash
cd /home/user/wanlin
code .
```

### 或者直接在文件管理器中打开
```bash
# Linux
nautilus /home/user/wanlin

# macOS
open /home/user/wanlin

# Windows
explorer /home/user/wanlin
```

## 🌐 预览方式

### 方法1: 本地运行（推荐）

#### 启动后端
```bash
cd /home/user/wanlin/backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python run.py
```

#### 启动前端
```bash
cd /home/user/wanlin/frontend
npm install
npm run dev
```

然后访问: **http://localhost:3000**

### 方法2: 查看源代码

你可以直接在终端或编辑器中查看任何文件：
```bash
cd /home/user/wanlin
ls -la
```

### 方法3: GitHub/Git仓库

代码已经提交到Git仓库：
- 分支: `claude/weekly-learning-plan-feature-011CV5rmVJDYL48zGU16gxo5`
- 你可以在Git平台上浏览代码

## 📝 下一步

1. **查看文档**: 先阅读 `docs/SETUP.md` 了解如何设置环境
2. **查看代码**: 浏览 `frontend/src/` 和 `backend/app/` 目录
3. **运行项目**: 按照上述步骤启动前后端服务
4. **测试功能**: 访问 http://localhost:3000 体验完整流程

---

最后更新: 2025-11-13
