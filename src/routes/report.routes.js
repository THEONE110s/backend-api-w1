const express = require('express');
const router = express.Router();
const c = require('../controllers/report.controller');
router.get('/by-room', c.byRoom); // ?status=ซ่อมเสร็จ
router.get('/by-status', c.byStatus);
router.get('/technicians', c.technicians);
router.get('/top-symptoms', c.topSymptoms);
module.exports = router;