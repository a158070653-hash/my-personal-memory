#!/usr/bin/env node

/**
 * scripts/init.js - 初始化存储
 * 
 * 创建存储目录和索引文件
 * 用法: node scripts/init.js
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

// 获取当前时间戳
function getCurrentTimestamp() {
  return new Date().toISOString();
}

/**
 * 初始化存储
 */
async function initStorage() {
  const root = getStorageRoot();
  const recordsDir = getRecordsDir();
  const indexPath = getIndexPath();
  
  try {
    // 创建根目录
    await fs.mkdir(root, { recursive: true });
    console.log(`创建存储根目录: ${root}`);
    
    // 创建记录目录
    await fs.mkdir(recordsDir, { recursive: true });
    console.log(`创建记录目录: ${recordsDir}`);
    
    // 初始化索引文件（如果不存在）
    try {
      await fs.access(indexPath);
      console.log(`索引文件已存在: ${indexPath}`);
    } catch {
      const initialIndex = {
        version: 1,
        records: [],
        last_updated: getCurrentTimestamp()
      };
      await fs.writeFile(indexPath, JSON.stringify(initialIndex, null, 2), 'utf-8');
      console.log(`创建索引文件: ${indexPath}`);
    }
    
    console.log(`\n初始化完成! 存储位置: ${root}`);
  } catch (error) {
    console.error(`初始化失败: ${error.message}`);
    process.exit(1);
  }
}

// 执行初始化
initStorage();
