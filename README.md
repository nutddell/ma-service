# MA Service Report — ma-service

เว็บแอปสำหรับเก็บข้อมูล **Maintenance Service Report** ของ PlayBox Neo (Thailand)
ออกแบบตามฟอร์ม Excel ต้นฉบับ (PBT_MA_report.xlsx) ใช้งานง่ายบนมือถือ กรอกเป็นขั้นตอน (wizard)
ตรวจสอบข้อมูล (review) ก่อนส่ง บันทึกข้อมูลลง Google Sheet และ export เป็น PDF ในรูปแบบรายงาน

## Stack

- **Next.js 16** (App Router) + React 18
- **Tailwind CSS** — โทนสีน้ำเงิน/ขาว (`brand-*` ใน `tailwind.config.js`)
- **@react-pdf/renderer** — สร้างไฟล์ PDF ฝั่ง client พร้อมฟอนต์ Noto Sans Thai (รองรับภาษาไทย)
- **googleapis** — เขียนข้อมูลลง Google Sheet ผ่าน Service Account (API route ฝั่ง server)
- ไม่มีฐานข้อมูลอื่น — ข้อมูลฉบับร่างระหว่างกรอกเก็บใน `localStorage` ของเบราว์เซอร์ (autosave กันข้อมูลหายเวลารีเฟรชหน้าบนมือถือ) ส่วนข้อมูลที่ "ส่ง" แล้วจะถูกบันทึกลง Google Sheet

## เริ่มต้นใช้งาน (Development)

```bash
npm install
cp .env.example .env.local   # แล้วกรอกค่าตามหัวข้อ "Google Sheets setup" ด้านล่าง
npm run dev
```

เปิด http://localhost:3000

## Build สำหรับ production

```bash
npm run build
npm run start
```

โปรเจกต์นี้มี API route (`/api/submit`) ที่รันบน Node.js runtime (เพื่อเรียก Google Sheets API)
ดังนั้นต้อง deploy แบบที่รองรับ Next.js server (เช่น Vercel, หรือ self-host ด้วย `next start`)
ไม่สามารถ export เป็น static site ล้วนๆ ได้

## Google Sheets setup

แอปนี้บันทึกข้อมูลทุกฟอร์มที่ส่งเป็น 1 แถวในชีตเดียวกัน โดยใช้ Google Service Account
(ไม่ต้องให้ผู้ใช้ล็อกอิน Google เอง):

1. ไปที่ [Google Cloud Console](https://console.cloud.google.com/) → สร้างโปรเจกต์ (หรือใช้โปรเจกต์เดิม)
2. เปิดใช้งาน **Google Sheets API** (APIs & Services → Enable APIs → ค้นหา "Google Sheets API")
3. สร้าง **Service Account** (APIs & Services → Credentials → Create Credentials → Service Account)
4. ที่ Service Account ที่สร้าง → แท็บ **Keys** → Add Key → Create new key → เลือก **JSON** → ดาวน์โหลดไฟล์
5. เปิดไฟล์ JSON ที่ได้ จะมี `client_email` และ `private_key`
6. สร้าง Google Sheet ใหม่ (หรือใช้ไฟล์เดิม) แล้ว **Share** ชีตนี้ให้กับอีเมลใน `client_email`
   สิทธิ์ระดับ **Editor**
7. คัดลอก Sheet ID จาก URL ของ Google Sheet:
   `https://docs.google.com/spreadsheets/d/<SHEET_ID>/edit`
8. ตั้งค่า environment variables (ดู `.env.example`):

   | ตัวแปร | คำอธิบาย |
   |---|---|
   | `GOOGLE_SERVICE_ACCOUNT_EMAIL` | ค่า `client_email` จากไฟล์ JSON |
   | `GOOGLE_PRIVATE_KEY` | ค่า `private_key` จากไฟล์ JSON (ให้ใส่ `\n` แทนการขึ้นบรรทัดใหม่ และครอบด้วย `"`) |
   | `GOOGLE_SHEET_ID` | Sheet ID จากขั้นตอนที่ 7 |
   | `GOOGLE_SHEET_NAME` | ชื่อแท็บ/ชีตที่จะเขียนข้อมูลลง (ไม่ต้องสร้าง header เอง แอปจะสร้างแถวหัวตารางให้อัตโนมัติในครั้งแรก ค่า default คือ `Reports`) |

เมื่อ deploy จริง (เช่นบน Vercel) ให้ตั้งค่า environment variables เหล่านี้ในหน้า Project Settings
ของบริการนั้นๆ ด้วยเช่นกัน — **ห้าม commit ไฟล์ `.env.local` หรือ private key ลง Git**

## โครงสร้างฟอร์ม

ฟอร์มแบ่งเป็น 6 ขั้นตอนตามหมวดของรายงานต้นฉบับ ก่อนเข้าสู่หน้าตรวจสอบ (review):

1. ข้อมูลลูกค้าและสัญญาบริการ
2. ประเภทงานบริการ (PM / CM / Fix One Time, WIBU/Sentinel/License)
3. ข้อมูลเครื่อง Server / Hardware
4. ตรวจสุขภาพเครื่อง (Healthy Checking)
5. อุปกรณ์กระจายเสียง (Broadcast Equipment / PlayBox Neo Module)
6. ความคิดเห็นวิศวกร + ลายเซ็น (วาดลายเซ็นบนหน้าจอ)

ฟิลด์ทั้งหมดกำหนดไว้ที่ `lib/formSchema.js`, ข้อความสรุปสำหรับหน้า review และ PDF
ใช้ตรรกะเดียวกันจาก `lib/reviewData.js` เพื่อให้สองส่วนนี้ตรงกันเสมอ
คอลัมน์ที่บันทึกลง Google Sheet กำหนดแยกไว้ที่ `lib/sheetColumns.js`

> หมายเหตุ: ลายเซ็น (รูปภาพ) จะไม่ถูกบันทึกลง Google Sheet โดยตรง (จะทำให้เซลล์มีข้อมูลขนาดใหญ่)
> Sheet จะเก็บแค่สถานะ "เซ็นแล้ว/ยังไม่เซ็น" ส่วนรูปลายเซ็นจริงจะอยู่ใน PDF ที่ผู้ใช้ดาวน์โหลด
> ทันทีหลังส่งฟอร์มสำเร็จ

## ฟอนต์

`public/fonts/NotoSansThai-{Regular,Bold}.ttf` เป็น static instance ที่ตัดจาก Noto Sans Thai
variable font (Google Fonts, [SIL Open Font License 1.1](https://openfontlicense.org/)) ใช้สำหรับ
เรนเดอร์ PDF ให้รองรับทั้งภาษาไทยและอังกฤษในไฟล์เดียว
