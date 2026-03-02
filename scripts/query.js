#!/usr/bin/env node

/**
 * scripts/query.js - 查询记录
 * 
 * 接收命令行参数作为查询条件，搜索匹配的记录
 * 用法: node scripts/query.js "雅安"
 */

const fs = require('fs').promises;
const path = require('path');
const os = require('os');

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
        last_updated: null
      };
    }
    throw error;
  }
}

/**
 * 读取记录文件
 * @param {string} id - 记录 ID
 * @returns {Object|null} 记录对象
 */
async function readRecord(id) {
  const recordPath = path.join(getRecordsDir(), `${id}.json`);
  
  try {
    const data = await fs.readFile(recordPath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return null;
    }
    throw error;
  }
}

/**
 * 搜索记录
 * @param {string} query - 查询字符串
 * @returns {Array} 匹配的记录数组
 */
async function searchRecords(query) {
  const index = await readIndex();
  const results = [];
  
  for (const entry of index.records) {
    const record = await readRecord(entry.id);
    if (record && record.raw && record.raw.includes(query)) {
      results.push(record);
    }
  }
  
  return results;
}

/**
 * 主函数
 */
async function main() {
  const query = process.argv.slice(2).join(' ');
  
  if (!query) {
    console.error('用法: node scripts/query.js "查询关键词"');
    process.exit(1);
  }
  
  try {
    // 检查存储是否存在
    const indexPath = getIndexPath();
    
    try {
      await fs.access(indexPath);
    } catch {
      console.log(JSON.stringify([], null, 2));
      return;
    }
    
    // 搜索记录
    const results = await searchRecords(query);
    
    // 输出结果
    console.log(JSON.stringify(results, null, 2));
  } catch (error) {
    console.error(`查询失败: ${error.message}`);
    process.exit(1);
  }
}

main();
