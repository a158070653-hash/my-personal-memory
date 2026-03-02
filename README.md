# my-personal-memory

> LLM-Native 个人记忆助手 - 零配置，自适应学习

一个基于 Agent Skills 规范的个人记忆技能，让你的 LLM 成为你的私人记忆助手。

## ✨ 核心特性

- **零配置** - 使用宿主 LLM 的能力，无需额外设置
- **自适应学习** - LLM 自动从自然语言提取时间、地点、金额、人员等字段
- **多场景支持** - 旅行、消费、习惯、关系等任意记录场景
- **智能查询** - 自然语言提问，LLM 自动理解意图并聚合回答
- **隐私优先** - 所有数据存储在本地，不上传云端

## 📦 安装

### OpenClaw / OpenCode

```bash
# 从本地安装
cd ~/projects/my-personal-memory
openclaw skill install .

# 或复制到技能目录
cp -r . ~/.openclaw/skills/my-personal-memory/
```

### npm

```bash
npm install my-personal-memory
```

## 🚀 使用示例

### 记录场景

```
用户：我今天放了 200 块私房钱在书架里
LLM：已记录！帮你存好了：
- 时间：今天
- 金额：200 元
- 地点：书架
- 类别：私房钱

用户：2025-08-08 我藏了 450 私房钱在花盆里
LLM：已记录：
- 时间：2025-08-08
- 金额：450 元
- 地点：花盆
- 类别：私房钱
```

### 查询场景

```
用户：我去年藏了多少私房钱，在哪里？
LLM：你去年（2025年）存了 650 元私房钱～
- 书架：200 元
- 花盆：450 元
```

## 📁 项目结构

```
my-personal-memory/
├── SKILL.md              # 技能主文件（LLM 指导）
├── lib/
│   ├── utils.js          # 工具函数（UUID、时间解析）
│   ├── storage.js        # 存储管理
│   └── index-manager.js  # 索引与查询
├── test/
│   └── run-tests.js      # 测试脚本
├── examples/
│   └── usage-examples.md # 使用示例
├── package.json
├── LICENSE
└── README.md
```

## 🔧 API

### 存储操作

```javascript
const storage = require('my-personal-memory/lib/storage');
const index = require('my-personal-memory/lib/index-manager');

// 初始化存储
await storage.initStorage();

// 保存记录
const record = await storage.saveRecord({
  raw: '我今天放了 200 块私房钱在书架里',
  extracted: {
    date: '2026-03-01',
    amount: 200,
    location: '书架',
    category: '私房钱'
  }
});

// 查询记录
const results = await index.queryRecords({
  dateRange: { start: '2025-01-01', end: '2025-12-31' },
  category: '私房钱'
});

// 聚合统计
const total = await index.aggregate('amount', 'sum', { category: '私房钱' });
const byLocation = await index.groupBy('location', 'amount', 'sum');
```

## 🧪 测试

```bash
cd my-personal-memory
npm test
```

## 📝 存储格式

数据存储在 `~/.my-personal-memory/` 目录：

```
~/.my-personal-memory/
├── index.json        # 索引文件
└── records/          # 记录目录
    ├── uuid1.json
    └── uuid2.json
```

## 🤝 贡献

欢迎提交 Issue 和 PR！

## 📄 License

MIT License - 详见 [LICENSE](LICENSE) 文件