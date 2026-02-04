# 16+8 轻断食应用

一款跨平台（Android/iOS）的间歇性断食追踪应用，帮助用户记录和管理16+8轻断食计划。

## 功能特性

- 🕐 **智能计时器** - 追踪进食窗口和断食时间
- 📊 **数据统计** - 断食时长、完成率、连续打卡
- 🔔 **智能提醒** - 进食开始/结束提醒、每日打卡提醒
- 📱 **跨平台** - 支持 Android 和 iOS
- ☁️ **云同步** - 数据云端备份，多设备同步
- 🔒 **安全** - 数据加密存储，隐私保护

## 技术栈

- **框架**: Expo (React Native)
- **状态管理**: Zustand + TanStack Query
- **后端**: Supabase
- **存储**: MMKV (本地) + PostgreSQL (云端)
- **通知**: Expo Notifications

## 快速开始

### 前置要求

- Node.js 18+
- Expo CLI
- Supabase 账号

### 安装

```bash
# 克隆项目
git clone https://github.com/yourusername/16plus8.git
cd 16plus8

# 安装依赖
npm install

# 配置环境变量
cp .env.example .env
# 编辑 .env 文件，填入你的 Supabase 配置
```

### 配置 Supabase

1. 在 [Supabase](https://supabase.com) 创建新项目
2. 在 SQL 编辑器中执行 `supabase/migrations/001_initial_schema.sql`
3. 复制项目 URL 和 Anon Key 到 `.env` 文件

### 运行

```bash
# 启动开发服务器
npm start

# 运行 iOS 模拟器
npm run ios

# 运行 Android 模拟器
npm run android
```

## 项目结构

```
16plus8/
├── src/
│   ├── app/              # 页面路由
│   ├── components/       # 组件
│   ├── hooks/           # 自定义 Hooks
│   ├── modules/         # 功能模块
│   ├── services/        # 服务层
│   ├── stores/          # 状态管理
│   ├── types/           # 类型定义
│   ├── utils/           # 工具函数
│   └── theme/           # 主题配置
├── supabase/            # Supabase 配置
└── assets/              # 静态资源
```

## 断食计划

- **16:8 经典** - 16小时断食，8小时进食窗口
- **18:6 进阶** - 18小时断食，6小时进食窗口
- **20:4 勇士** - 20小时断食，4小时进食窗口
- **自定义** - 自定义断食时长

## License

MIT
