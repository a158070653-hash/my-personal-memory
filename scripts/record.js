#!/usr/bin/env node

/**
 * scripts/record.js - 记录新条目
 * 
 * 接收命令行参数作为记录内容，保存到存储
 * 用法: node scripts/record.js "我今天去了雅安"
 */

const fs = require('fs').promises;
const path = require('path');
const os = require('os');
const crypto = require('crypto');

// 获取存储根目录
function getStorageRoot() {
  return path.join(os.homedir(), '.my-personal-memory');
}

// 获取记录目录
function getRecordsDir() {
  return path.join(getStorageRoot(), 'records');
}

// 获取索引文件路径
function getIndexPath() {
  return path.join(getStorageRoot(), 'index.json');
}

// 获取当前时间戳
function getCurrentTimestamp() {
  return new Date().toISOString();
}

// 生成 UUID v4
function generateUUID() {
  return crypto.randomUUID();
}

// 获取记录文件路径
function getRecordPath(id) {
  return path.join(getRecordsDir(), `${id}.json`);
}

/**
 * 保存记录
 * @param {Object} record - 记录对象
 * @returns {Object} 保存后的记录
 */
async function saveRecord(record) {
  const now = getCurrentTimestamp();
  const id = record.id || generateUUID();
  
  const fullRecord = {
    id,
    raw: record.raw || '',
    created_at: record.created_at || now,
    updated_at: now
  };
  
  const recordPath = getRecordPath(id);
  await fs.writeFile(recordPath, JSON.stringify(fullRecord, null, 2), 'utf-8');
  
  return fullRecord;
}

/**
 * 读取索引文件
 * @returns {Object} 索引对象
 */
async function readIndex() {
  const indexPath = getIndexPath();
  
  try {
    const data = await fs.readFile(indexPath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return {
        version: 1,
        records: [],
        last_updated: getCurrentTimestamp()
      };
    }
    throw error;
  }
}

/**
 * 写入索引文件
 * @param {Object} index - 索引对象
 */
async function writeIndex(index) {
  const indexPath = getIndexPath();
  index.last_updated = getCurrentTimestamp();
  await fs.writeFile(indexPath, JSON.stringify(index, null, 2), 'utf-8');
}

/**
 * 更新索引
 * @param {Object} record - 完整记录
 */
async function updateIndexForRecord(record) {
  const index = await readIndex();
  
  if (!index.records || !Array.isArray(index.records)) {
    index.records = [];
  }
  
  const existingIndex = index.records.findIndex(r => r.id === record.id);
  
  const entry = {
    id: record.id,
    file: `${record.id}.json`,
    created_at: record.created_at
  };
  
  if (existingIndex >= 0) {
    index.records[existingIndex] = entry;
  } else {
    index.records.push(entry);
  }
  
  await writeIndex(index);
}

/**
 * 主函数
 */
async function main() {
  const raw = process.argv.slice(2).join(' ');
  
  if (!raw) {
    console.error('用法: node scripts/record.js "记录内容"');
    process.exit(1);
  }
  
  try {
    // 初始化存储（如果不存在）
    const recordsDir = getRecordsDir();
    const indexPath = getIndexPath();
    
    await fs.mkdir(recordsDir, { recursive: true });
    
    try {
      await fs.access(indexPath);
    } catch {
      const initialIndex = {
        version: 1,
        records: [],
        last_updated: getCurrentTimestamp()
      };
      await fs.writeFile(indexPath, JSON.stringify(initialIndex, null, 2), 'utf-8');
    }
    
    // 保存记录
    const record = await saveRecord({ raw });
    
    // 更新索引
    await updateIndexForRecord(record);
    
    console.log(`记录已保存: ${record.id}`);
  } catch (error) {
    console.error(`保存失败: ${error.message}`);
    process.exit(1);
  }
}

main();
