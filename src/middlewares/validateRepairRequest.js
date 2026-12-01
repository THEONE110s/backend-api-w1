const { STATUSES } = require('../models/repairRequest.model');
// ใช้ตอนสร้ํางใหม่ (POST): ต้องมีครบทุกช่อง
const validateCreate = (req, res, next) => {
const { computerId, roomId, reporterId, symptom } = req.body || {};
const errors = [];
if (!computerId) errors.push('กรุณําระบุ computerId');
if (!roomId) errors.push('กรุณําระบุ roomId');
if (!reporterId) errors.push('กรุณําระบุ reporterId');
if (!symptom || String(symptom).trim().length < 5) errors.push('symptom ต้องยาวอย่างน้อย 5 ตัวอักษร');
if (errors.length) return res.status(400).json({ success: false, errors });
next();
};
// ใช้ตอนแก้ไข (PUT): ส่งเฉพําะช่องที่ต้องกํารแก้ แต่ต้องมีอย่ํางน้อย 1 ช่อง
const validateUpdate = (req, res, next) => {
const body = req.body || {};
if (Object.keys(body).length === 0) {
return res.status(400).json({ success: false, errors: ['ไม่มีข้อมูลที่ต้องกํารแก้ไข'] });
}
if (body.status !== undefined && !STATUSES.includes(body.status)) {
return res.status(400).json({ success: false, errors: ['status ต้องเป็น: ' +
STATUSES.join(', ')] });
}
next();
};
module.exports = { validateCreate, validateUpdate };