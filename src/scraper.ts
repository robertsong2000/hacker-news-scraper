import { connect } from "puppeteer-core";
import { Hyperbrowser } from "@hyperbrowser/sdk";
import { config } from "dotenv";
import * as fs from "fs";
import * as path from "path";

// 加载环境变量
config({ path: path.join(__dirname, '..', '.env') });

const client = new Hyperbrowser({
  apiKey: process.env.HYPERBROWSER_API_KEY,
});

// 输出目录配置
const OUTPUT_DIR = path.join(__dirname, '..', 'output');
const LOGS_DIR = path.join(__dirname, '..', 'logs');

// 确保目录存在
[OUTPUT_DIR, LOGS_DIR].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

const main = async () => {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const session = await client.sessions.create({
    useStealth: true,
  });

  console.log(`🚀 开始抓取 Hacker News...`);
  console.log(`📁 输出目录: ${OUTPUT_DIR}`);
  console.log(`📊 会话ID: ${session.id}`);

  try {
    const browser = await connect({
      browserWSEndpoint: session.wsEndpoint,
      defaultViewport: null,
    });

    const [page] = await browser.pages();

    console.log("🌐 正在访问 Hacker News...");
    await page.goto("https://news.ycombinator.com/");
    
    // 等待页面加载完成
    await page.waitForSelector('.athing', { timeout: 10000 });
    
    console.log("📥 正在抓取内容...");
    
    // 抓取新闻内容
    const newsData = await page.evaluate(() => {
      const items = document.querySelectorAll('.athing');
      const results: Array<{
        rank: number;
        title: string;
        url: string;
        score: string;
        comments: string;
        author?: string;
        time?: string;
      }> = [];
      
      items.forEach((item, index) => {
        const titleElement = item.querySelector('.titleline > a') as HTMLAnchorElement | null;
        const subtext = item.nextElementSibling;
        const scoreElement = subtext?.querySelector('.score');
        const commentsElement = subtext?.querySelector('a[href*="item?id"]');
        const authorElement = subtext?.querySelector('.hnuser');
        const timeElement = subtext?.querySelector('.age');
        
        if (titleElement) {
          results.push({
            rank: index + 1,
            title: titleElement.textContent?.trim() || '',
            url: titleElement.href,
            score: scoreElement?.textContent?.trim() || '0 points',
            comments: commentsElement?.textContent?.trim() || '0 comments',
            author: authorElement?.textContent?.trim(),
            time: timeElement?.getAttribute('title') || timeElement?.textContent?.trim()
          });
        }
      });
      
      return results;
    });

    const pageTitle = await page.title();
    const currentTime = new Date().toLocaleString('zh-CN');
    
    // 生成markdown格式
    const markdownContent = `# Hacker News 热门文章

*更新时间: ${currentTime}*
*数据来源: [Hacker News](https://news.ycombinator.com/)*

## 📊 今日热门 (${newsData.length}篇文章)

${newsData.map(item => `
### ${item.rank}. ${item.title}
- **链接**: [${item.title}](${item.url})
- **评分**: ${item.score}
- **评论**: ${item.comments}
${item.author ? `- **作者**: ${item.author}` : ''}
${item.time ? `- **时间**: ${item.time}` : ''}
`).join('\n')}

---
*共抓取 ${newsData.length} 篇文章*
*会话ID: ${session.id}*
`;

    // 文件名使用时间戳
    const baseFilename = `hacker-news-${timestamp}`;
    
    // 保存各种格式
    const jsonPath = path.join(OUTPUT_DIR, `${baseFilename}.json`);
    const mdPath = path.join(OUTPUT_DIR, `${baseFilename}.md`);
    const txtPath = path.join(OUTPUT_DIR, `${baseFilename}.txt`);
    
    const result = {
      url: "https://news.ycombinator.com/",
      title: pageTitle,
      timestamp: new Date().toISOString(),
      sessionId: session.id,
      newsCount: newsData.length,
      news: newsData
    };
    
    // 保存JSON格式
    fs.writeFileSync(jsonPath, JSON.stringify(result, null, 2));
    
    // 保存Markdown格式
    fs.writeFileSync(mdPath, markdownContent);
    
    // 保存文本摘要
    fs.writeFileSync(txtPath, 
      `Hacker News 热门文章\n` +
      `==================\n\n` +
      `时间: ${currentTime}\n` +
      `文章数: ${newsData.length}\n` +
      `会话ID: ${session.id}\n\n` +
      `主要文件:\n` +
      `- ${path.basename(jsonPath)} (完整数据)\n` +
      `- ${path.basename(mdPath)} (markdown格式)\n` +
      `- ${path.basename(txtPath)} (文本摘要)\n`
    );
    
    // 创建最新链接
    const latestJsonPath = path.join(OUTPUT_DIR, 'latest.json');
    const latestMdPath = path.join(OUTPUT_DIR, 'latest.md');
    
    fs.writeFileSync(latestJsonPath, JSON.stringify(result, null, 2));
    fs.writeFileSync(latestMdPath, markdownContent);
    
    console.log(`✅ 成功抓取 ${newsData.length} 篇新闻`);
    console.log(`📁 文件已保存到:`);
    console.log(`   - ${path.basename(jsonPath)}`);
    console.log(`   - ${path.basename(mdPath)}`);
    console.log(`   - ${path.basename(txtPath)}`);
    console.log(`   - latest.json (最新数据)`);
    console.log(`   - latest.md (最新markdown)`);
    
  } catch (err) {
    console.error(`❌ 抓取失败: ${err}`);
    
    // 记录错误日志
    const errorLog = path.join(LOGS_DIR, `error-${timestamp}.log`);
    fs.writeFileSync(errorLog, 
      `错误时间: ${new Date().toLocaleString('zh-CN')}\n` +
      `错误信息: ${err}\n` +
      `堆栈: ${(err as Error).stack || '无堆栈信息'}\n`
    );
    console.log(`📋 错误日志已保存: ${path.basename(errorLog)}`);
    
  } finally {
    await client.sessions.stop(session.id);
    console.log("🔒 会话已关闭");
  }
};

// 如果直接运行此文件
if (require.main === module) {
  main().catch(console.error);
}

export default main;