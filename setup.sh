#!/bin/bash

echo "🚀 Hacker News Scraper 安装脚本"
echo "================================"

# 检查 Node.js 是否安装
if ! command -v node &> /dev/null; then
    echo "❌ Node.js 未安装，请先安装 Node.js"
    echo "下载地址: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js 已安装: $(node --version)"

# 检查 npm 是否安装
if ! command -v npm &> /dev/null; then
    echo "❌ npm 未安装"
    exit 1
fi

echo "✅ npm 已安装: $(npm --version)"

# 清理可能存在的旧依赖
echo "🧹 清理旧的依赖..."
rm -rf node_modules package-lock.json

# 安装依赖
echo "📦 正在安装依赖..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ 依赖安装失败，请检查网络连接"
    exit 1
fi

# 检查 .env 文件
if [ ! -f .env ]; then
    echo "📝 创建 .env 文件模板..."
    echo "HYPERBROWSER_API_KEY=你的_api_key_here" > .env
    echo "✅ .env 文件已创建，请编辑并添加你的 API 密钥"
else
    echo "✅ .env 文件已存在"
fi

echo ""
echo "🎉 安装完成！"
echo ""
echo "下一步:"
echo "1. 编辑 .env 文件，添加你的 Hyperbrowser API 密钥"
echo "2. 运行: npm start"
echo "3. 查看生成的 hacker-news.md 文件"