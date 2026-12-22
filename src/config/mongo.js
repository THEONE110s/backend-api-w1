// เชื่อมต่อ MongoDB (Document-oriented NoSQL) — ใช้ client ตัวเดียวทั้งโปรแกรม
require('dotenv').config({ quiet: true });
const { MongoClient } = require('mongodb');

const url = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url, { maxPoolSize: 10, serverSelectionTimeoutMS:
3000 });
let db = null;
async function getDb() {
if (!db) {
await client.connect();
db = client.db(process.env.MONGO_DB || 'repair_analytics');
}
return db;
}
module.exports = { getDb, client };