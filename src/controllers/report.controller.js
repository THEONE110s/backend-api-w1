const { getDb } = require('../config/mongo');
const P = require('../services/report.pipelines');
const run = (pipelineFn) => async (req, res, next) => {
try {
const col = (await getDb()).collection('repair_events');
const data = await col.aggregate(pipelineFn(req.query.status)).toArray();
res.status(200).json({ success: true, data });
} catch (err) {
if (err.name === 'MongoServerSelectionError') {
return res.status(503).json({ success: false, message: 'เชื่อมต่อ MongoDB ไม่ได้ตรวจว่าเปิดบริการ MongoDB แล้ว' });}next(err);
}
};

exports.byRoom = run(P.countByRoom);
exports.byStatus = run(P.countByStatus);
exports.technicians = run(P.technicianPerformance);
exports.topSymptoms = run(P.topSymptoms);