"use client";

import { SectionCard, TextField, FieldRow, ChipSelect, ToggleField } from "@/components/ui";
import { chassisSizeOptions, networkAdapterOptions } from "@/lib/formSchema";

const diskTypeOptions = [
  { value: "ssd", label: "SSD / M.2" },
  { value: "hdd", label: "HDD" },
];
const raidOptions = [
  { value: "raid", label: "RAID" },
  { value: "wo_raid", label: "W/O RAID" },
];

export default function HardwareSection({ data, set }) {
  return (
    <SectionCard title="ข้อมูลเครื่อง Server / Hardware" description="OEM Server">
      <FieldRow>
        <TextField label="ยี่ห้อเครื่อง (เช่น Dell OEM)" value={data.serverBrand} onChange={(e) => set("serverBrand", e.target.value)} />
        <TextField label="Serial" value={data.serverSerial} onChange={(e) => set("serverSerial", e.target.value)} />
      </FieldRow>

      <ChipSelect
        label="CPU"
        value={data.cpuType}
        onChange={(v) => set("cpuType", v)}
        options={[
          { value: "single", label: "Single CPU" },
          { value: "dual", label: "Dual CPU" },
        ]}
      />
      <TextField label="รายละเอียด CPU" value={data.cpuDetail} onChange={(e) => set("cpuDetail", e.target.value)} />
      <TextField label="RAM (GB)" type="number" inputMode="numeric" value={data.ramGb} onChange={(e) => set("ramGb", e.target.value)} />

      <div className="border-t border-slate-100 pt-4">
        <p className="mb-3 text-sm font-semibold text-slate-600">Disk — OS</p>
        <div className="space-y-3">
          <ChipSelect value={data.osDiskType} onChange={(v) => set("osDiskType", v)} options={diskTypeOptions} />
          <FieldRow>
            <TextField label="ความจุ (GB)" type="number" inputMode="numeric" value={data.osDiskGb} onChange={(e) => set("osDiskGb", e.target.value)} />
            <ChipSelect value={data.osDiskRaid} onChange={(v) => set("osDiskRaid", v)} options={raidOptions} />
          </FieldRow>
        </div>
      </div>

      <div className="border-t border-slate-100 pt-4">
        <p className="mb-3 text-sm font-semibold text-slate-600">Disk — Video</p>
        <div className="space-y-3">
          <ChipSelect value={data.videoDiskType} onChange={(v) => set("videoDiskType", v)} options={diskTypeOptions} />
          <FieldRow>
            <TextField label="ความจุ (GB)" type="number" inputMode="numeric" value={data.videoDiskGb} onChange={(e) => set("videoDiskGb", e.target.value)} />
            <ChipSelect value={data.videoDiskRaid} onChange={(v) => set("videoDiskRaid", v)} options={raidOptions} />
          </FieldRow>
        </div>
      </div>

      <div className="border-t border-slate-100 pt-4 space-y-3">
        <ChipSelect label="Network Adapter" value={data.networkAdapter} onChange={(v) => set("networkAdapter", v)} options={networkAdapterOptions} />
        <TextField label="Network Adapter อื่นๆ" value={data.networkOther} onChange={(e) => set("networkOther", e.target.value)} />
      </div>

      <div className="border-t border-slate-100 pt-4 space-y-3">
        <ToggleField label="มี DVD" checked={Boolean(data.hasDvd)} onChange={(v) => set("hasDvd", v)} />
        <FieldRow>
          <TextField label="VGA Model" value={data.vgaModel} onChange={(e) => set("vgaModel", e.target.value)} />
          <div className="flex items-end">
            <ToggleField label="Onboard VGA" checked={Boolean(data.onboardVga)} onChange={(v) => set("onboardVga", v)} />
          </div>
        </FieldRow>
      </div>

      <div className="border-t border-slate-100 pt-4 space-y-3">
        <ChipSelect label="Chassis" value={data.chassisSize} onChange={(v) => set("chassisSize", v)} options={chassisSizeOptions} columns={3} />
        <ToggleField label="Redundant Power" checked={Boolean(data.redundantPower)} onChange={(v) => set("redundantPower", v)} />
      </div>
    </SectionCard>
  );
}
