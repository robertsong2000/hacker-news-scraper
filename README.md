# Hacker News Scraper

一个功能强大的 Hacker News 内容抓取工具，能够自动获取热门文章并生成美观的 markdown 报告。

## ✨ 功能特性

- 🚀 **实时抓取** Hacker News 热门文章
- 📝 **多格式输出** JSON、Markdown、文本摘要
- 📁 **智能文件管理** 按时间戳组织输出文件
- 🎯 **最新数据链接** 自动生成 latest.json 和 latest.md
- 🐛 **错误处理** 完整的错误日志记录
- ⚡ **高性能** 使用 Hyperbrowser 云服务
- 🎨 **美观输出** 中文时间戳和格式化内容

## 🚀 快速开始

### 一键安装
```bash
./setup.sh
```

### 手动安装
```bash
# 安装依赖
npm install

# 运行抓取
npm start
```

### 环境配置
1. 复制 `.env.example` 到 `.env`
2. 在 `.env` 中添加您的 Hyperbrowser API 密钥：
   ```
   HYPERBROWSER_API_KEY=your_api_key_here
   ```

## 📁 项目结构

```
hacker-news-scraper/
├── src/
│   └── scraper.ts          # 主抓取脚本
├── output/                 # 输出文件目录
│   ├── latest.json       # 最新数据 (JSON)
│   ├── latest.md         # 最新报告 (Markdown)
│   └── hacker-news-*.json/md/txt  # 按时间戳保存的文件
├── logs/                   # 错误日志目录
│   └── error-*.log       # 错误日志文件
├── .env                    # 环境变量配置
├── package.json           # 项目配置
├── tsconfig.json        # TypeScript 配置
├── setup.sh             # 一键安装脚本
└── README.md            # 项目文档
```

## 📊 输出示例

### JSON 格式 (`latest.json`)
```json
{
  "url": "https://news.ycombinator.com/",
  "title": "Hacker News",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "sessionId": "session_12345",
  "newsCount": 30,
  "news": [
    {
      "rank": 1,
      "title": "文章标题",
      "url": "https://example.com/article",
      "score": "100 points",
      "comments": "50 comments",
      "author": "username",
      "time": "2024-01-15 10:00:00"
    }
  ]
}
```

### Markdown 格式 (`latest.md`)
```markdown
# Hacker News 热门文章

*更新时间: 2024年1月15日 10:30:00*
*数据来源: [Hacker News](https://news.ycombinator.com/)*

## 📊 今日热门 (30篇文章)

### 1. 文章标题
- **链接**: [文章标题](https://example.com/article)
- **评分**: 100 points
- **评论**: 50 comments
- **作者**: username
- **时间**: 2024-01-15 10:00:00
```

## ⚙️ 自定义配置

### 输出目录
默认输出目录：
- `output/` - 主要输出文件
- `logs/` - 错误日志

### 文件命名
输出文件使用 ISO 时间戳格式：
- `hacker-news-2024-01-15T10-30-00.json`
- `hacker-news-2024-01-15T10-30-00.md`
- `hacker-news-2024-01-15T10-30-00.txt`

## 🛠️ 技术栈

- **运行时**: TypeScript + Node.js
- **浏览器**: Puppeteer Core
- **云服务**: Hyperbrowser
- **依赖管理**: npm

## 📋 可用脚本

```bash
# 运行抓取
npm start

# 开发模式
npm run dev

# 构建项目
npm run build

# 清理输出和依赖
npm run clean
```

## 🔧 开发

### 环境要求
- Node.js 16+
- npm 7+
- Hyperbrowser API 密钥

### 安装开发依赖
```bash
npm install
```

## 🤝 贡献

欢迎提交 Issues 和 Pull Requests！

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 🔗 相关链接

- [Hacker News](https://news.ycombinator.com/)
- [Hyperbrowser 文档](https://docs.hyperbrowser.ai/)
- [Puppeteer 文档](https://pptr.dev/)