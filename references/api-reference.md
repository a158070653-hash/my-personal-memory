# API 参考

本文档描述 my-personal-memory 技能的脚本 API。

## 脚本列表

| 脚本 | 用途 |
|------|------|
| `scripts/init.js` | 初始化存储 |
| `scripts/record.js` | 记录记忆 |
| `scripts/query.js` | 查询记忆 |

---

## init.js

初始化存储目录和索引文件。

### 用法

```bash
node scripts/init.js
```

### 功能

1. 创建存储根目录 `~/.my-personal-memory/`
2. 创建记录目录 `~/.my-personal-memory/records/`
3. 创建索引文件 `~/.my-personal-memory/index.json`

### 输出示例

```
创建存储根目录: /home/user/.my-personal-memory
创建记录目录: /home/user/.my-personal-memory/records
创建索引文件: /home/user/.my-personal-memory/index.json

初始化完成! 存储位置: /home/user/.my-personal-memory
```

### 错误处理

- 如果目录已存在，会跳过创建
- 如果索引文件已存在，会保留原有数据

---

## record.js

记录新的记忆条目。

### 用法

```bash
node scripts/record.js "记忆内容"
```

### 参数

| 参数 | 类型 | 必需 | 说明 |
|------|------|------|------|
| 内容 | string | 是 | 要记录的文本内容 |

### 功能

1. 生成唯一 ID (UUID v4)
2. 记录创建时间和更新时间
3. 保存到 `~/.my-personal-memory/records/{id}.json`
4. 更新索引文件

### 输出示例

```
记录已保存: 13a9baee-9e40-462b-97e5-871eb40cd0db
```

### 数据格式

每条记录保存为独立的 JSON 文件：

```json
{
  "id": "13a9baee-9e40-462b-97e5-871eb40cd0db",
  "raw": "我今天去了雅安",
  "created_at": "2026-03-01T12:00:00.000Z",
  "updated_at": "2026-03-01T12:00:00.000Z"
}
```

### 错误处理

- 如果未提供内容，输出错误信息并退出
- 如果存储目录不存在，提示先运行 `init.js`

---

## query.js

搜索匹配的记忆记录。

### 用法

```bash
node scripts/query.js "搜索关键词"
```

### 参数

| 参数 | 类型 | 必需 | 说明 |
|------|------|------|------|
| 关键词 | string | 是 | 搜索关键词 |

### 功能

1. 读取索引文件
2. 在 `raw` 字段中搜索关键词
3. 返回匹配的记录列表

### 输出格式

JSON 数组，每个元素是一条记录：

```json
[
  {
    "id": "13a9baee-9e40-462b-97e5-871eb40cd0db",
    "raw": "我今天去了雅安",
    "created_at": "2026-03-01T12:00:00.000Z",
    "updated_at": "2026-03-01T12:00:00.000Z"
  }
]
```

### 搜索规则

- 不区分大小写
- 支持部分匹配
- 搜索 `raw` 字段内容

### 错误处理

- 如果索引文件不存在，输出空数组
- 如果没有匹配结果，输出空数组

---

## 高级选项

### 重建索引

```bash
node scripts/query.js --rebuild-index
```

重新扫描 `records/` 目录并重建 `index.json`。

### 查看统计

```bash
node scripts/query.js --stats
```

输出存储统计信息：

```json
{
  "total": 10,
  "oldest": "2025-01-23",
  "newest": "2026-03-01"
}
```

---

## 存储路径

| 路径 | 说明 |
|------|------|
| `~/.my-personal-memory/` | 存储根目录 |
| `~/.my-personal-memory/records/` | 记录文件目录 |
| `~/.my-personal-memory/index.json` | 索引文件 |

---

## 编程使用

你也可以在 Node.js 中直接导入脚本函数：

```javascript
// 导入记录函数
const { saveRecord } = require('./scripts/record.js');

// 保存记录
const id = saveRecord('我今天去了雅安');
console.log('记录 ID:', id);
```

```javascript
// 导入查询函数
const { searchRecords } = require('./scripts/query.js');

// 搜索记录
const results = searchRecords('雅安');
console.log('找到', results.length, '条记录');
```