"use client";

import { buildReviewGroups } from "@/lib/reviewData";

export default function ReviewView({ data, onEditGroup }) {
  const groups = buildReviewGroups(data);

  return (
    <div className="space-y-4">
      {groups.map((group, gi) => (
        <div key={group.title} className="card">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="section-title">{group.title}</h3>
            {onEditGroup && (
              <button type="button" onClick={() => onEditGroup(gi)} className="text-xs font-semibold text-brand-600">
                แก้ไข
              </button>
            )}
          </div>
          <dl className="divide-y divide-slate-100">
            {group.items.map((item) => (
              <div key={item.label} className="flex flex-col gap-0.5 py-2 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-sm text-slate-500">{item.label}</dt>
                <dd className="text-sm font-medium text-slate-800 sm:text-right">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}

      <div className="card">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="section-title">ลายเซ็น</h3>
          {onEditGroup && (
            <button type="button" onClick={() => onEditGroup(5)} className="text-xs font-semibold text-brand-600">
              แก้ไข
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <SignatureBlock label={`Field Engineer${data.engineerName ? ` — ${data.engineerName}` : ""}`} src={data.engineerSignature} />
          <SignatureBlock label={`ผู้รับบริการ${data.clientSignerName ? ` — ${data.clientSignerName}` : ""}`} src={data.clientSignature} />
        </div>
      </div>
    </div>
  );
}

function SignatureBlock({ label, src }) {
  return (
    <div>
      <div className="flex h-24 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={label} className="h-full w-full object-contain" />
        ) : (
          <span className="text-xs text-slate-400">ยังไม่ได้เซ็น</span>
        )}
      </div>
      <p className="mt-1.5 text-center text-xs text-slate-500">{label}</p>
    </div>
  );
}
