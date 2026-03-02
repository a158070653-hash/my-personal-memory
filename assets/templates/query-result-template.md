# 查询结果模板

此模板定义了查询结果的输出格式。

## 存在性查询结果

```markdown
{{#if exists}}
是的，{{time_expression}}去过 **{{location}}**。

相关记录：
{{#each records}}
- {{date}}: {{title}}
{{/each}}
{{else}}
没有找到{{time_expression}}去过 **{{location}}** 的记录。
{{/if}}
```

## 统计查询结果

```markdown
你{{time_expression}}{{action}}了 **{{total}}** 元{{category}}。

{{#each groups}}
- **{{location}}**: {{amount}} 元
{{/each}}
```

## 列表查询结果

```markdown
找到 **{{count}}** 条记录：

{{#each records}}
{{@index}}. **{{date}}** - {{title}}
   地点: {{locations}}
   详情: {{content}}
   
{{/each}}
```

## 分组查询结果

```markdown
按{{group_by}}统计：

| {{group_by}} | 数量 |
|-------------|------|
{{#each groups}}
| {{key}} | {{value}} |
{{/each}}

**总计**: {{total}}
```