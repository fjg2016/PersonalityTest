# MBTI 人格测试

一个简洁美观的 MBTI 16型人格测试网页应用。

## 功能特点

- 12道选择题，覆盖MBTI四个维度
- 16种人格类型结果展示
- 响应式设计，支持手机和电脑
- 纯前端实现，无需服务器

## 技术栈

- HTML5
- CSS3 (Flexbox + CSS Variables)
- JavaScript (ES6+)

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
├── css/
│   └── style.css       # 样式文件
├── js/
│   ├── questions.js    # 测试题目
│   ├── results.js      # 人格类型数据
│   └── app.js          # 核心逻辑
└── README.md
```

## 免责声明

本测试仅供娱乐参考，不构成专业心理学建议。
