"use client";

import { SectionCard, TextArea, TextField } from "@/components/ui";
import SignaturePad from "@/components/SignaturePad";

export default function CommentSignatureSection({ data, set }) {
  return (
    <SectionCard title="ความคิดเห็นวิศวกร และลายเซ็น">
      <TextArea
        label="Comment from Engineer"
        value={data.engineerComment}
        onChange={(e) => set("engineerComment", e.target.value)}
        placeholder="สรุปผลการเข้าบริการ ปัญหาที่พบ และคำแนะนำ"
      />

      <div className="border-t border-slate-100 pt-4 space-y-3">
        <TextField label="ชื่อ Field Engineer" value={data.engineerName} onChange={(e) => set("engineerName", e.target.value)} />
        <SignaturePad label="ลายเซ็น Field Engineer" value={data.engineerSignature} onChange={(v) => set("engineerSignature", v)} />
      </div>

      <div className="border-t border-slate-100 pt-4 space-y-3">
        <TextField label="ชื่อผู้รับบริการ (Client)" value={data.clientSignerName} onChange={(e) => set("clientSignerName", e.target.value)} />
        <SignaturePad label="ลายเซ็นผู้รับบริการ" value={data.clientSignature} onChange={(v) => set("clientSignature", v)} />
      </div>
    </SectionCard>
  );
}
