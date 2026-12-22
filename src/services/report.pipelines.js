// ชุดค าสั ่ง Aggregation Pipeline ($match → $group → $sort)

// 1) จ านวนงานแยกตามห้อง (เฉพาะสถานะที่ส่งมา ถ้าไม่ส่งนับทุกสถานะ)
const countByRoom = (status) => [
...(status ? [{ $match: { status } }] : []),
{ $group: { _id: '$roomId', total: { $sum: 1 } } },
{ $sort: { total: -1 } },
{ $project: { _id: 0, roomId: '$_id', total: 1 } }
];
// 2) จ านวนงานแยกตามสถานะ
const countByStatus = () => [
{ $group: { _id: '$status', total: { $sum: 1 } } },
{ $sort: { total: -1 } },
{ $project: { _id: 0, status: '$_id', total: 1 } }
];
// 3) ผลงานช่าง: งานที่ซ่อมเสร็จ และเวลาซ่อมเฉลี่ย (ชั ่วโมง)
const technicianPerformance = () => [
{ $match: { status: 'ซ่อมเสร็จ' } },
{ $group: { _id: '$technicianId', jobs: { $sum: 1 }, avgHours: { $avg:
'$repairHours' } } },
{ $sort: { jobs: -1 } },
{ $project: { _id: 0, technicianId: '$_id', jobs: 1, avgHours: { $round:
['$avgHours', 1] } } }
];
// 4) อาการเสียที่พบบ่อย 3 อันดับแรก
const topSymptoms = () => [
{ $group: { _id: '$symptom', total: { $sum: 1 } } },
{ $sort: { total: -1 } },
{ $limit: 3 },
{ $project: { _id: 0, symptom: '$_id', total: 1 } }
];
module.exports = { countByRoom, countByStatus, technicianPerformance, topSymptoms
};