// สร้าง Index และเปรียบเทียบความเร็วก่อน-หลัง รัน: npm run index:mongo
const { getDb, client } = require('../src/config/mongo');
(async () => {
const col = (await getDb()).collection('repair_events');
const query = { roomId: 'LAB3', status: 'ซ่อมเสร็จ' };
await col.dropIndexes().catch(() => {});
const before = await col.find(query).explain('executionStats');
console.log('ก่อนสร้าง Index: ตรวจเอกสาร', before.executionStats.totalDocsExamined,
'รายการ');
await col.createIndex({ roomId: 1, status: 1 }); // ใช้กับการค้นตามห้องและสถานะ
await col.createIndex({ createdAt: -1 }); // ใช้กับการเรียงตามวันที่
const after = await col.find(query).explain('executionStats');
console.log('หลังสร้าง Index: ตรวจเอกสาร', after.executionStats.totalDocsExamined,
'รายการ');
console.log('Index ทั้งหมด:', (await col.indexes()).map(i => i.name).join(', '));
await client.close();
})().catch((err) => { console.error('เกิดข้อผิดพลาด:', err.message); process.exit(1); });