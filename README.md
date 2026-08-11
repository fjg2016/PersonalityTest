# MBTI 人格测试

一个简洁美观的 MBTI 16型人格测试网页应用。

## 功能特点

- 48道题库，每次随机抽取16道题（每维度4道）
- 每次测试题目不同，增加新鲜感
- 16种人格类型结果展示，包含emoji、口号、趣味小特点
- 粒子网络动态背景（桌面端鼠标互动效果）
- 响应式设计，支持手机和电脑
- 纯前端实现，无需服务器

## 技术栈

- HTML5
- CSS3 (Flexbox + CSS Variables)
- JavaScript (ES6+)
- Canvas API（粒子背景效果）

## 本地运行

直接在浏览器中打开 `index.html`，或启动本地服务器：

```bash
# Python
python -m http.server 8080

# Node.js
npx serve .
```

访问 http://localhost:8080

## 部署到 Cloudflare Pages

1. Fork 或克隆本仓库
2. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com)
3. 进入 **Workers & Pages** → **Create** → **Pages**
4. 连接 Git 仓库
5. 设置 Build command 留空，Build output directory 为 `/`
6. 点击 Save and Deploy

## 项目结构

```
├── index.html          # 主页面
├── favicon.svg         # 网站图标
├── css/
│   └── style.css       # 样式文件
├── js/
│   ├── questions.js    # 题库数据（48题）
│   ├── results.js      # 人格类型数据
│   └── app.js          # 核心逻辑
└── README.md
```

## MBTI 四个维度

| 维度 | 选项A | 选项B |
|------|-------|-------|
| 能量方向 | E (外向) | I (内向) |
| 信息获取 | S (感觉) | N (直觉) |
| 决策方式 | T (思考) | F (情感) |
| 生活方式 | J (判断) | P (知觉) |

## 免责声明

本测试仅供娱乐参考，不构成专业心理学建议。
