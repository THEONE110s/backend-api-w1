// สร้างข้อมูลจ าลองเหตุการณ์แจ้งซ่อม 10,000 รายการ ลง MongoDB
// รัน: npm run seed:mongo
const { getDb, client } = require('../src/config/mongo');
const rooms = ['LAB1', 'LAB2', 'LAB3', 'LAB4', 'LAB5', 'LAB6', 'LAB7', 'LAB8'];
const symptoms = ['เปิดเครื่องไม่ติด', 'จอฟ้า', 'เมาส์เสีย', 'คีย์บอร์ดเสีย', 'เน็ตไม่ได้', 'เครื่องช้า'];
const statuses = ['รอด าเนินการ', 'ก าลังซ่อม', 'รออะไหล่', 'ซ่อมเสร็จ'];
const techs = ['tec01', 'tec02', 'tec03'];
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
(async () => {
const db = await getDb();
const col = db.collection('repair_events');
await col.deleteMany({});
const docs = [];
const start = new Date('2026-01-01').getTime();
for (let i = 1; i <= 10000; i++) {
const room = pick(rooms);
const status = pick(statuses);
const createdAt = new Date(start + Math.random() * 300 * 24 * 3600 * 1000);
const doc = {
requestNo: i,
roomId: room,
computerId: `${room}-PC${String(Math.ceil(Math.random() * 40)).padStart(2,
'0')}`,
symptom: pick(symptoms),
status,
technicianId: status === 'รอด าเนินการ' ? null : pick(techs),
createdAt
};
if (status === 'ซ่อมเสร็จ') {
doc.repairHours = Math.round((1 + Math.random() * 71) * 10) / 10; // 1-72ชั ่วโมง
doc.completedAt = new Date(createdAt.getTime() + doc.repairHours * 3600 *
1000);
}
docs.push(doc);
}
const result = await col.insertMany(docs);
console.log('เพิ่มข้อมูลแล้ว', result.insertedCount, 'รายการ');

await client.close();
})().catch((err) => { console.error('เกิดข้อผิดพลาด:', err.message); process.exit(1); });