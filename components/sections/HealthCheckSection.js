"use client";

import { SectionCard, TextField, FieldRow, ChipSelect, ToggleField, TextArea } from "@/components/ui";

export default function HealthCheckSection({ data, set }) {
  return (
    <SectionCard title="ตรวจสุขภาพเครื่อง (Healthy Checking)">
      <ChipSelect
        label="สถานะเครื่อง"
        value={data.powerStatus}
        onChange={(v) => set("powerStatus", v)}
        options={[
          { value: "on", label: "Power on" },
          { value: "off", label: "Power off (non-use)" },
        ]}
      />

      <div className="border-t border-slate-100 pt-4 space-y-3">
        <ChipSelect
          label="Chassis & FAN"
          value={data.chassisFan}
          onChange={(v) => set("chassisFan", v)}
          options={[
            { value: "ok", label: "OK" },
            { value: "failed", label: "Failed" },
          ]}
        />
        {data.chassisFan === "failed" && (
          <TextField label="รายละเอียดปัญหา" value={data.chassisFanComment} onChange={(e) => set("chassisFanComment", e.target.value)} />
        )}
      </div>

      <div className="border-t border-slate-100 pt-4 space-y-3">
        <ChipSelect
          label="Power Supply"
          value={data.powerSupplyType}
          onChange={(v) => set("powerSupplyType", v)}
          options={[
            { value: "redundant", label: "Redundant" },
            { value: "single", label: "Single" },
          ]}
        />
        {data.powerSupplyType === "redundant" && (
          <FieldRow>
            <ToggleField label="Power 1 OK" checked={Boolean(data.power1Ok)} onChange={(v) => set("power1Ok", v)} />
            <ToggleField label="Power 2 OK" checked={Boolean(data.power2Ok)} onChange={(v) => set("power2Ok", v)} />
          </FieldRow>
        )}
      </div>

      <div className="border-t border-slate-100 pt-4 space-y-3">
        <p className="text-sm font-semibold text-slate-600">Bootup time (BIOS &amp; RAID checking)</p>
        <FieldRow>
          <TextField label="นาที" type="number" inputMode="numeric" value={data.bootupMin} onChange={(e) => set("bootupMin", e.target.value)} />
          <TextField label="วินาที" type="number" inputMode="numeric" value={data.bootupSec} onChange={(e) => set("bootupSec", e.target.value)} />
        </FieldRow>
      </div>

      <div className="border-t border-slate-100 pt-4 space-y-3">
        <p className="text-sm font-semibold text-slate-600">OS bootup</p>
        <FieldRow>
          <TextField label="นาที" type="number" inputMode="numeric" value={data.osBootupMin} onChange={(e) => set("osBootupMin", e.target.value)} />
          <TextField label="วินาที" type="number" inputMode="numeric" value={data.osBootupSec} onChange={(e) => set("osBootupSec", e.target.value)} />
        </FieldRow>
        <ChipSelect
          value={data.osType}
          onChange={(v) => set("osType", v)}
          options={[
            { value: "windows", label: "Windows" },
            { value: "xp", label: "XP" },
          ]}
        />
      </div>

      <div className="border-t border-slate-100 pt-4 space-y-3">
        <p className="text-sm font-semibold text-slate-600">HDD / OS</p>
        <ToggleField label="สถานะปกติ (OK)" checked={Boolean(data.osDiskHealthOk)} onChange={(v) => set("osDiskHealthOk", v)} />
        <TextField label="Speed" value={data.osDiskSpeed} onChange={(e) => set("osDiskSpeed", e.target.value)} />
        <FieldRow>
          <TextField label="Used space" value={data.osDiskUsedSpace} onChange={(e) => set("osDiskUsedSpace", e.target.value)} />
          <TextField label="Free space" value={data.osDiskFreeSpace} onChange={(e) => set("osDiskFreeSpace", e.target.value)} />
        </FieldRow>
      </div>

      <div className="border-t border-slate-100 pt-4 space-y-3">
        <p className="text-sm font-semibold text-slate-600">HDD / Video</p>
        <ToggleField label="สถานะปกติ (OK)" checked={Boolean(data.videoDiskHealthOk)} onChange={(v) => set("videoDiskHealthOk", v)} />
        <TextField label="Speed" value={data.videoDiskSpeed} onChange={(e) => set("videoDiskSpeed", e.target.value)} />
        <FieldRow>
          <TextField label="Used space" value={data.videoDiskUsedSpace} onChange={(e) => set("videoDiskUsedSpace", e.target.value)} />
          <TextField label="Free space" value={data.videoDiskFreeSpace} onChange={(e) => set("videoDiskFreeSpace", e.target.value)} />
        </FieldRow>
      </div>

      <div className="border-t border-slate-100 pt-4 space-y-3">
        <p className="text-sm font-semibold text-slate-600">Network Adapter — Port status</p>
        <FieldRow columns={2}>
          <ToggleField label="PORT1" checked={Boolean(data.port1)} onChange={(v) => set("port1", v)} />
          <ToggleField label="PORT2" checked={Boolean(data.port2)} onChange={(v) => set("port2", v)} />
          <ToggleField label="PORT3" checked={Boolean(data.port3)} onChange={(v) => set("port3", v)} />
          <ToggleField label="PORT4" checked={Boolean(data.port4)} onChange={(v) => set("port4", v)} />
        </FieldRow>
      </div>
    </SectionCard>
  );
}
