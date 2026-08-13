"use client";

import { SectionCard, TextField, ChipSelect, FieldRow } from "@/components/ui";
import { serviceTypeOptions } from "@/lib/formSchema";

export default function ServiceTypeSection({ data, set }) {
  return (
    <SectionCard title="ประเภทงานบริการ">
      <ChipSelect
        label="ประเภทงาน"
        value={data.serviceType}
        onChange={(v) => set("serviceType", v)}
        options={serviceTypeOptions}
        columns={1}
      />

      {data.serviceType === "pm" && (
        <TextField label="รอบ PM (Period)" value={data.pmPeriod} onChange={(e) => set("pmPeriod", e.target.value)} placeholder="เช่น ทุก 3 เดือน" />
      )}
      {data.serviceType === "cm" && (
        <TextField label="รอบ CM (Period)" value={data.cmPeriod} onChange={(e) => set("cmPeriod", e.target.value)} />
      )}
      {data.serviceType === "fix" && (
        <TextField label="วันที่ Fix" type="date" value={data.fixDate} onChange={(e) => set("fixDate", e.target.value)} />
      )}

      <FieldRow>
        <TextField label="WIBU No." value={data.wibuNo} onChange={(e) => set("wibuNo", e.target.value)} />
        <TextField label="Sentinel No." value={data.sentinelNo} onChange={(e) => set("sentinelNo", e.target.value)} />
      </FieldRow>
      <TextField
        label="วันหมดอายุ License (Expired)"
        type="date"
        value={data.licenseExpired}
        onChange={(e) => set("licenseExpired", e.target.value)}
      />
    </SectionCard>
  );
}
