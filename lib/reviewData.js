import {
  serviceTypeOptions,
  neoModuleOptions,
  neoVersionOptions,
  chassisSizeOptions,
  networkAdapterOptions,
  labelFor,
} from "./formSchema";

function fmt(value, suffix = "") {
  if (value === "" || value === undefined || value === null) return "-";
  return suffix ? `${value} ${suffix}` : String(value);
}

function yesNo(value) {
  return value ? "ใช่" : "-";
}

function okFailed(value, comment) {
  if (value === "ok") return "ปกติ (OK)";
  if (value === "failed") return `ผิดปกติ${comment ? ` — ${comment}` : ""}`;
  return "-";
}

const diskLabel = (type, gb) => {
  if (!type) return "-";
  const kind = type === "ssd" ? "SSD/M.2" : "HDD";
  return gb ? `${kind} ${gb} GB` : kind;
};

const raidLabel = (v) => {
  if (v === "raid") return "RAID";
  if (v === "wo_raid") return "W/O RAID";
  return "-";
};

// Builds the grouped, human-readable summary shown on the review screen
// and rendered into the exported PDF, so both stay identical.
export function buildReviewGroups(d) {
  return [
    {
      title: "ข้อมูลลูกค้าและสัญญาบริการ",
      items: [
        { label: "วันที่ให้บริการ", value: fmt(d.reportDate) },
        { label: "ชื่อลูกค้า", value: fmt(d.clientName) },
        { label: "ที่อยู่", value: fmt(d.clientAddress) },
        { label: "ผู้ติดต่อ", value: fmt(d.contactPerson) },
        { label: "เบอร์โทร", value: fmt(d.contactTel) },
        { label: "เลขที่สัญญาบริการ", value: fmt(d.serviceContract) },
      ],
    },
    {
      title: "ประเภทงานบริการ",
      items: [
        { label: "ประเภทงาน", value: labelFor(serviceTypeOptions, d.serviceType) },
        ...(d.serviceType === "pm" ? [{ label: "รอบ PM", value: fmt(d.pmPeriod) }] : []),
        ...(d.serviceType === "cm" ? [{ label: "รอบ CM", value: fmt(d.cmPeriod) }] : []),
        ...(d.serviceType === "fix" ? [{ label: "วันที่ Fix", value: fmt(d.fixDate) }] : []),
        { label: "WIBU No.", value: fmt(d.wibuNo) },
        { label: "Sentinel No.", value: fmt(d.sentinelNo) },
        { label: "วันหมดอายุ License", value: fmt(d.licenseExpired) },
      ],
    },
    {
      title: "ข้อมูลเครื่อง Server / Hardware",
      items: [
        { label: "ยี่ห้อเครื่อง", value: fmt(d.serverBrand) },
        { label: "Serial", value: fmt(d.serverSerial) },
        {
          label: "CPU",
          value: `${d.cpuType === "dual" ? "Dual CPU" : d.cpuType === "single" ? "Single CPU" : "-"}${
            d.cpuDetail ? ` (${d.cpuDetail})` : ""
          }`,
        },
        { label: "RAM", value: fmt(d.ramGb, "GB") },
        { label: "Disk (OS)", value: `${diskLabel(d.osDiskType, d.osDiskGb)} — ${raidLabel(d.osDiskRaid)}` },
        { label: "Disk (Video)", value: `${diskLabel(d.videoDiskType, d.videoDiskGb)} — ${raidLabel(d.videoDiskRaid)}` },
        {
          label: "Network Adapter",
          value: `${labelFor(networkAdapterOptions, d.networkAdapter)}${d.networkOther ? ` / อื่นๆ: ${d.networkOther}` : ""}`,
        },
        { label: "DVD", value: yesNo(d.hasDvd) },
        { label: "VGA", value: `${fmt(d.vgaModel)}${d.onboardVga ? " (Onboard)" : ""}` },
        { label: "Chassis", value: labelFor(chassisSizeOptions, d.chassisSize) },
        { label: "Redundant Power", value: yesNo(d.redundantPower) },
      ],
    },
    {
      title: "ผลตรวจสุขภาพเครื่อง (Healthy Checking)",
      items: [
        { label: "สถานะเครื่อง", value: d.powerStatus === "on" ? "Power on" : d.powerStatus === "off" ? "Power off (non-use)" : "-" },
        { label: "Chassis & FAN", value: okFailed(d.chassisFan, d.chassisFanComment) },
        {
          label: "Power Supply",
          value:
            d.powerSupplyType === "redundant"
              ? `Redundant (power1: ${d.power1Ok ? "OK" : "-"}, power2: ${d.power2Ok ? "OK" : "-"})`
              : d.powerSupplyType === "single"
              ? "Single"
              : "-",
        },
        { label: "Bootup time (BIOS & RAID)", value: d.bootupMin || d.bootupSec ? `${d.bootupMin || 0} นาที ${d.bootupSec || 0} วินาที` : "-" },
        {
          label: "OS bootup",
          value:
            d.osBootupMin || d.osBootupSec
              ? `${d.osBootupMin || 0} นาที ${d.osBootupSec || 0} วินาที (${d.osType === "xp" ? "XP" : "Windows"})`
              : "-",
        },
        { label: "HDD/OS", value: `${d.osDiskHealthOk ? "OK" : "-"} · Speed: ${fmt(d.osDiskSpeed)} / Used: ${fmt(d.osDiskUsedSpace)} / Free: ${fmt(d.osDiskFreeSpace)}` },
        { label: "HDD/Video", value: `${d.videoDiskHealthOk ? "OK" : "-"} · Speed: ${fmt(d.videoDiskSpeed)} / Used: ${fmt(d.videoDiskUsedSpace)} / Free: ${fmt(d.videoDiskFreeSpace)}` },
        {
          label: "Network Ports",
          value: ["port1", "port2", "port3", "port4"]
            .map((p, i) => `PORT${i + 1}: ${d[p] ? "OK" : "-"}`)
            .join(" / "),
        },
      ],
    },
    {
      title: "อุปกรณ์กระจายเสียง (Broadcast Equipment)",
      items: [
        { label: "I/O Card", value: `${d.ioCardBrand ? d.ioCardBrand.toUpperCase() : "-"} ${fmt(d.ioCardModel)} ${d.ioCardVer ? `VER ${d.ioCardVer}` : ""}`.trim() },
        {
          label: "PlayBox Neo Module",
          value: (d.neoModules || []).length
            ? d.neoModules.map((v) => labelFor(neoModuleOptions, v)).join(", ")
            : "-",
        },
        { label: "NEO Version", value: labelFor(neoVersionOptions, d.neoVersion) },
      ],
    },
    {
      title: "ความคิดเห็นวิศวกร",
      items: [{ label: "Comment", value: fmt(d.engineerComment) }],
    },
  ];
}
