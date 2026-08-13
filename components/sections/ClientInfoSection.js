"use client";

import { SectionCard, TextField, FieldRow } from "@/components/ui";

export default function ClientInfoSection({ data, set }) {
  return (
    <SectionCard title="ข้อมูลลูกค้าและสัญญาบริการ" description="ข้อมูลผู้รับบริการสำหรับหัวรายงาน">
      <TextField
        label="วันที่ให้บริการ"
        type="date"
        value={data.reportDate}
        onChange={(e) => set("reportDate", e.target.value)}
      />
      <TextField
        label="ชื่อลูกค้า"
        placeholder="ชื่อบริษัท / หน่วยงาน"
        value={data.clientName}
        onChange={(e) => set("clientName", e.target.value)}
      />
      <TextField
        label="ที่อยู่"
        placeholder="ที่อยู่สำหรับออกรายงาน"
        value={data.clientAddress}
        onChange={(e) => set("clientAddress", e.target.value)}
      />
      <FieldRow>
        <TextField
          label="ผู้ติดต่อ"
          value={data.contactPerson}
          onChange={(e) => set("contactPerson", e.target.value)}
        />
        <TextField
          label="เบอร์โทร"
          type="tel"
          value={data.contactTel}
          onChange={(e) => set("contactTel", e.target.value)}
        />
      </FieldRow>
      <TextField
        label="เลขที่สัญญาบริการ (Service Contract)"
        value={data.serviceContract}
        onChange={(e) => set("serviceContract", e.target.value)}
      />
    </SectionCard>
  );
}
