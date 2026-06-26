# 陈炫泰 - 个人作品集网站

一个基于 GitHub Pages 部署的静态个人作品集网站。

## 网站结构

```
portfolio/
├── index.html              # 首页 - 个人介绍 + 项目导航
├── project-tarot.html      # 简单项目 - 塔罗牌学习工具
├── project-delivery.html   # 大项目 - 黑极外卖系统展示
├── assets/
│   ├── css/
│   │   └── style.css       # 全局样式（现代科技感主题）
│   ├── js/
│   │   └── script.js       # 交互脚本
│   └── images/             # 项目截图资源
└── README.md               # 项目说明
```

## 项目内容

### 1. 首页 (`index.html`)
- 个人介绍（姓名、职位、简介）
- 技术栈展示
- 两个项目卡片链接

### 2. 塔罗牌学习工具 (`project-tarot.html`)
- 3天学习路径（记大牌 → 看图说话 → 实战解牌）
- 随机抽牌交互功能
- 卡牌展示和解读

### 3. 黑极外卖系统 (`project-delivery.html`)
- 项目概述和核心功能
- 功能架构图和技术架构
- 数据库设计
- API文档
- 管理后台和小程序截图
- 难点解决方案

## 技术栈

- **HTML5** - 页面结构
- **CSS3** - 样式设计（现代科技感主题）
- **JavaScript** - 交互逻辑
- **Font Awesome** - 图标库

## 部署方式

### 使用 GitHub Pages 部署

1. **创建 GitHub 仓库**
   - 在 GitHub 创建一个新仓库，命名为 `portfolio`

2. **推送代码到仓库**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your-username/portfolio.git
   git branch -M main
   git push -u origin main
   ```

3. **配置 GitHub Pages**
   - 进入仓库的 Settings 页面
   - 找到 Pages 选项
   - Source 选择 `main branch`
   - 保存后等待几分钟，网站将自动部署

4. **访问网站**
   - 访问 `https://your-username.github.io/portfolio/`

## 本地运行

### 方法一：使用 Python
```bash
cd portfolio
python -m http.server 8080
```

### 方法二：使用 Node.js
```bash
cd portfolio
npx serve
```

### 方法三：直接打开
直接用浏览器打开 `index.html` 文件

## 自定义配置

### 修改个人信息
编辑 `index.html` 文件，修改以下内容：
- 姓名（`.name`）
- 职位（`.title`）
- 简介（`.bio`）
- 技术栈标签（`.tech-tag`）

### 修改项目内容
- 编辑 `project-tarot.html` 修改塔罗牌工具页面
- 编辑 `project-delivery.html` 修改黑极外卖项目页面

### 修改样式
- 编辑 `assets/css/style.css` 修改全局样式
- 修改 `:root` 中的 CSS 变量调整主题颜色

## 许可证

MIT License