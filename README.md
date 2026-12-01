# backend-api-w1 : Repair API ระบบแจ้งซ่อมคอมพิวเตอร์
ผู้จัดท ํา: ชื่อ-สกุล รหัสนักศึกษํา ชั้น ปวส.1
## วิธีรันโปรเจกต์
1. npm install
2. npm run dev
3. เปิด http://localhost:3000/api/v1/repair-requests
## ตํารําง Endpoint

| Use Case | Method | Endpoint | Status Code |
|---|---|---|---|
| ดูรํายกํารงํานรอซ่อม | GET | /api/v1/repair-requests | 200 |
| ดูรํายละเอียดค ําขอ | GET | /api/v1/repair-requests/:id | 200, 404 |
| แจ้งซ่อม | POST | /api/v1/repair-requests | 201, 400 |
| รับงําน/อัปเดตสถํานะ | PUT | /api/v1/repair-requests/:id | 200, 400, 404 |
| ยกเลิกค ําขอ | DELETE | /api/v1/repair-requests/:id | 204, 404, 409 |
## ตัวอย่ําง Body ส ําหรับแจ้งซ่อม
{ "computerId": "LAB2-PC05", "roomId": "LAB2", "reporterId": "tch001", "symptom":
"จอฟ้ําแล้วรีสตําร์ทเอง" }
## กํารทดสอบ
น ําเข้ํา docs/postman/Repair-API.postman_collection.json ใน Postman แล้วกด Run collection
## แผนภําพ UML
- docs/uml/usecase.png
- docs/uml/class-diagram.png