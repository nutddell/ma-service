"use client";

import { SectionCard, TextField, FieldRow, ChipSelect, ChipMultiSelect } from "@/components/ui";
import { neoModuleOptions, neoVersionOptions } from "@/lib/formSchema";

export default function BroadcastSection({ data, set }) {
  return (
    <SectionCard title="อุปกรณ์กระจายเสียง (Broadcast Equipment)">
      <ChipSelect
        label="I/O Card"
        value={data.ioCardBrand}
        onChange={(v) => set("ioCardBrand", v)}
        options={[
          { value: "bmd", label: "BMD" },
          { value: "aja", label: "AJA" },
        ]}
      />
      <FieldRow>
        <TextField label="Model" value={data.ioCardModel} onChange={(e) => set("ioCardModel", e.target.value)} />
        <TextField label="VER" value={data.ioCardVer} onChange={(e) => set("ioCardVer", e.target.value)} />
      </FieldRow>

      <div className="border-t border-slate-100 pt-4">
        <ChipMultiSelect
          label="PlayBox Neo Module"
          values={data.neoModules}
          onChange={(v) => set("neoModules", v)}
          options={neoModuleOptions}
          columns={2}
        />
      </div>

      <div className="border-t border-slate-100 pt-4">
        <ChipSelect label="NEO Version" value={data.neoVersion} onChange={(v) => set("neoVersion", v)} options={neoVersionOptions} columns={2} />
      </div>
    </SectionCard>
  );
}
