# 🚀 快速开始指南

## 📍 项目位置
你的项目现在在：**`/home/user/wanlin`**

## 🎯 三种方式查看项目

### 方式一：查看代码文件 📖

#### 1. 查看项目结构
```bash
cd /home/user/wanlin
ls -la
```

你会看到：
```
.
├── README.md           # 项目说明
├── FILE_MAP.md         # 完整文件地图（你现在在看的）
├── QUICK_START.md      # 快速开始指南
├── frontend/           # React前端项目
├── backend/            # Flask后端项目
└── docs/               # 文档目录
```

#### 2. 查看关键文件

**查看主README：**
```bash
cat README.md
```

**查看完整文件地图：**
```bash
cat FILE_MAP.md
```

**查看开发设置指南：**
```bash
cat docs/SETUP.md
```

**查看开发进度：**
```bash
cat docs/PROGRESS.md
```

**查看前端主应用：**
```bash
cat frontend/src/App.tsx
```

**查看Maria头像组件：**
```bash
cat frontend/src/features/weeklyPlan/components/MariaInteraction/MariaAvatar.tsx
```

**查看后端API：**
```bash
cat backend/app/routes/weekly_plan.py
```

---

### 方式二：运行项目看效果 🌐

#### 准备工作

1. **检查环境**
```bash
# 检查Node.js (需要18+)
node --version

# 检查Python (需要3.11+)
python3 --version

# 检查PostgreSQL
psql --version
```

#### 第一步：设置后端

```bash
# 1. 进入后端目录
cd /home/user/wanlin/backend

# 2. 创建虚拟环境
python3 -m venv venv

# 3. 激活虚拟环境
source venv/bin/activate   # Linux/Mac
# 或
venv\Scripts\activate      # Windows

# 4. 安装依赖
pip install -r requirements.txt

# 5. 复制环境变量配置
cp .env.example .env

# 6. 编辑.env文件（设置数据库连接）
nano .env  # 或用你喜欢的编辑器
```

**`.env` 配置示例：**
```env
FLASK_APP=app
FLASK_ENV=development
SECRET_KEY=your-secret-key-here
DATABASE_URL=postgresql://username:password@localhost:5432/wanlin
PORT=5000
```

```bash
# 7. 创建数据库
createdb wanlin

# 8. 初始化数据库
flask db init
flask db migrate -m "Initial migration"
flask db upgrade

# 9. 启动后端服务器
python run.py
```

后端将运行在: **http://localhost:5000**

#### 第二步：设置前端

**在新的终端窗口：**

```bash
# 1. 进入前端目录
cd /home/user/wanlin/frontend

# 2. 安装依赖
npm install

# 3. 创建环境变量文件
echo "VITE_API_BASE_URL=http://localhost:5000/api/v1" > .env

# 4. 启动开发服务器
npm run dev
```

前端将运行在: **http://localhost:3000**

#### 第三步：打开浏览器

访问: **http://localhost:3000**

你会看到：
1. 首页 with "开始规划这周的学习"按钮
2. 点击后进入Maria的欢迎界面
3. 跟随5步向导创建你的学习计划！

---

### 方式三：在代码编辑器中浏览 💻

#### VS Code
```bash
cd /home/user/wanlin
code .
```

#### Sublime Text
```bash
cd /home/user/wanlin
subl .
```

#### WebStorm/PyCharm
直接打开 `/home/user/wanlin` 目录

---

## 📂 重要目录导览

### 前端关键目录
```bash
# React组件
cd /home/user/wanlin/frontend/src/features/weeklyPlan/components

# Maria互动组件
ls MariaInteraction/
# 输出: MariaAvatar.tsx  MariaBubble.tsx  MariaCelebration.tsx

# 计划创建流程
ls PlanCreation/
# 输出: WelcomeScreen.tsx  IntensitySelector.tsx  TopicSelector.tsx  PlanSummary.tsx

# TypeScript类型定义
cat ../types/weeklyPlan.ts
```

### 后端关键目录
```bash
# API路由
cd /home/user/wanlin/backend/app/routes
ls
# 输出: weekly_plan.py  maria.py

# 数据模型
cd ../models
ls
# 输出: weekly_plan.py  plan_topic.py  daily_progress.py  maria_interaction.py  content_library.py
```

---

## 🧪 测试API端点

### 健康检查
```bash
curl http://localhost:5000/api/health
```

### 开始创建计划
```bash
curl -X POST http://localhost:5000/api/v1/weekly-plan/start \
  -H "Content-Type: application/json" \
  -d '{"user_id": "test_user", "character": "maria"}'
```

### 获取话题选项
```bash
curl "http://localhost:5000/api/v1/weekly-plan/topics/chinese_culture?user_id=test_user&session_id=YOUR_SESSION_ID"
```

---

## 📊 项目统计

- **总代码行数**: ~4000行
- **前端文件**: 25+ TypeScript/TSX文件
- **后端文件**: 10+ Python文件
- **组件数量**: 15+ React组件
- **API端点**: 9个
- **数据库表**: 5个

---

## 🎨 技术栈

### 前端
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion (动画)
- Axios (HTTP客户端)

### 后端
- Python 3.11+
- Flask
- PostgreSQL
- SQLAlchemy (ORM)
- Flask-CORS

---

## 🆘 常见问题

### 1. 找不到文件？
```bash
# 确认你在正确的目录
pwd
# 应该输出: /home/user/wanlin

# 列出所有文件
ls -la
```

### 2. 端口被占用？
```bash
# 查看端口占用
lsof -i :5000  # 后端端口
lsof -i :3000  # 前端端口

# 杀死进程
kill -9 <PID>
```

### 3. 数据库连接失败？
```bash
# 检查PostgreSQL是否运行
sudo systemctl status postgresql

# 启动PostgreSQL
sudo systemctl start postgresql
```

### 4. 依赖安装失败？
```bash
# 前端
cd /home/user/wanlin/frontend
rm -rf node_modules package-lock.json
npm install

# 后端
cd /home/user/wanlin/backend
rm -rf venv
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

---

## 🎯 下一步做什么？

### 学习项目
1. ✅ 阅读 `README.md` - 了解项目概述
2. ✅ 阅读 `docs/SETUP.md` - 详细设置指南
3. ✅ 阅读 `docs/PROGRESS.md` - 开发进度和技术细节
4. ✅ 浏览前端组件 - 了解React架构
5. ✅ 浏览后端API - 了解数据流

### 运行项目
1. ✅ 按照上述步骤设置环境
2. ✅ 启动后端服务器
3. ✅ 启动前端开发服务器
4. ✅ 在浏览器中访问和测试

### 开发新功能
1. ✅ 查看 `docs/PROGRESS.md` 中的"待实现功能"
2. ✅ 创建新分支
3. ✅ 开始编码！

---

## 📞 需要帮助？

如果你有任何问题：
1. 查看相关文档（`docs/`目录）
2. 检查代码注释
3. 测试API端点
4. 查看控制台日志

---

**项目位置**: `/home/user/wanlin`
**Git分支**: `claude/weekly-learning-plan-feature-011CV5rmVJDYL48zGU16gxo5`
**状态**: ✅ MVP完成，可运行

🎉 开始探索你的每周学习计划项目吧！
