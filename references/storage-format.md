# 存储格式

本文档描述 my-personal-memory 的数据存储格式。

## 目录结构

```
~/.my-personal-memory/
├── records/                    # 记录文件目录
│   ├── 13a9baee-xxxx.json     # 记录 1
│   ├── 24b0ccff-xxxx.json     # 记录 2
│   └── ...
└── index.json                  # 索引文件
```

---

## 记录格式

每条记录保存为独立的 JSON 文件，文件名为记录 ID。

### 文件路径

```
~/.my-personal-memory/records/{uuid}.json
```

### 字段说明

| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | string | 唯一标识符 (UUID v4) |
| `raw` | string | 原始输入文本 |
| `created_at` | string | 创建时间 (ISO 8601) |
| `updated_at` | string | 更新时间 (ISO 8601) |

### 示例

```json
{
  "id": "13a9baee-9e40-462b-97e5-871eb40cd0db",
  "raw": "我今天去了雅安，玩了碧峰峡和上里古镇",
  "created_at": "2026-03-01T12:00:00.000Z",
  "updated_at": "2026-03-01T12:00:00.000Z"
}
```

---

## 索引格式

索引文件用于快速搜索，避免扫描所有记录文件。

### 文件路径

```
~/.my-personal-memory/index.json
```

### 字段说明

| 字段 | 类型 | 说明 |
|------|------|------|
| `version` | number | 索引版本号 |
| `records` | array | 记录索引数组 |
| `last_updated` | string | 最后更新时间 |

### 示例

```json
{
  "version": 1,
  "records": [
    {
      "id": "13a9baee-9e40-462b-97e5-871eb40cd0db",
      "raw": "我今天去了雅安",
      "created_at": "2026-03-01T12:00:00.000Z"
    },
    {
      "id": "24b0ccff-0f51-473c-a8f6-982fc51de3ef",
      "raw": "今天放了200块私房钱在书架里",
      "created_at": "2026-03-01T13:00:00.000Z"
    }
  ],
  "last_updated": "2026-03-01T13:00:00.000Z"
}
```

---

## 扩展字段（未来）

以下字段目前由 LLM 在处理时动态提取，未来可能持久化到记录中：

### 提取字段

| 字段 | 类型 | 说明 |
|------|------|------|
| `date` | string | 事件日期 (YYYY-MM-DD) |
| `locations` | array | 地点列表 |
| `amount` | number | 金额 |
| `currency` | string | 货币类型 |
| `people` | array | 人员列表 |
| `tags` | array | 标签列表 |
| `category` | string | 分类 |
| `emotion` | string | 情感 |

### 示例（扩展后）

```json
{
  "id": "13a9baee-9e40-462b-97e5-871eb40cd0db",
  "raw": "我今天去了雅安，玩了碧峰峡和上里古镇",
  "created_at": "2026-03-01T12:00:00.000Z",
  "updated_at": "2026-03-01T12:00:00.000Z",
  "extracted": {
    "date": "2026-03-01",
    "locations": ["雅安", "碧峰峡", "上里古镇"],
    "tags": ["旅行"],
    "category": "旅行"
  }
}
```

---

## 数据迁移

### 从旧版本迁移

如果你之前使用过旧版本的 my-personal-memory：

1. 备份旧数据：
   ```bash
   cp -r ~/.my-personal-memory ~/.my-personal-memory.backup
   ```

2. 运行迁移脚本（如果有）

3. 验证数据完整性：
   ```bash
   node scripts/query.js --stats
   ```

### 导出数据

```bash
# 导出所有记录
cat ~/.my-personal-memory/index.json > export.json
```

### 导入数据

将记录文件复制到 `records/` 目录，然后重建索引：

```bash
node scripts/query.js --rebuild-index
```

---

## 存储限制

| 项目 | 限制 |
|------|------|
| 单条记录大小 | 无限制 |
| 记录总数 | 无限制 |
| 索引文件大小 | 取决于内存 |

---

## 备份建议

### 定期备份

```bash
# 每日备份
tar -czf memory-backup-$(date +%Y%m%d).tar.gz -C ~ .my-personal-memory
```

### 云同步

你可以将 `~/.my-personal-memory/` 目录同步到你喜欢的云存储服务。

**注意**：如果你担心隐私，请确保使用端到端加密的云存储服务。