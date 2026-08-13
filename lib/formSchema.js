// Central definition of the Maintenance Service Report data shape.
// Used by the form wizard, the review screen, and the PDF export so all
// three always stay in sync with the same field list.

export const emptyFormData = {
  // --- ข้อมูลลูกค้า / สัญญาบริการ ---
  reportDate: "",
  clientName: "",
  clientAddress: "",
  contactPerson: "",
  contactTel: "",
  serviceContract: "",

  // --- ประเภทงานบริการ ---
  serviceType: "", // "pm" | "cm" | "fix"
  pmPeriod: "",
  cmPeriod: "",
  fixDate: "",
  wibuNo: "",
  sentinelNo: "",
  licenseExpired: "",

  // --- ข้อมูลเครื่อง Server / Hardware ---
  serverBrand: "",
  serverSerial: "",
  cpuType: "", // "single" | "dual"
  cpuDetail: "",
  ramGb: "",
  osDiskType: "", // "ssd" | "hdd"
  osDiskGb: "",
  osDiskRaid: "", // "raid" | "wo_raid"
  videoDiskType: "", // "ssd" | "hdd"
  videoDiskGb: "",
  videoDiskRaid: "", // "raid" | "wo_raid"
  networkAdapter: "", // "1g" | "dual1g" | "10g" | "dual10g"
  networkOther: "",
  hasDvd: "",
  vgaModel: "",
  onboardVga: "",
  chassisSize: "", // "3ru" | "2ru_dell" | "1ru_4ru"
  redundantPower: "",

  // --- ตรวจสุขภาพเครื่อง ---
  powerStatus: "", // "on" | "off"
  chassisFan: "", // "ok" | "failed"
  chassisFanComment: "",
  powerSupplyType: "", // "redundant" | "single"
  power1Ok: "",
  power2Ok: "",
  bootupMin: "",
  bootupSec: "",
  osBootupMin: "",
  osBootupSec: "",
  osType: "", // "windows" | "xp"
  osDiskHealthOk: "",
  osDiskSpeed: "",
  osDiskUsedSpace: "",
  osDiskFreeSpace: "",
  videoDiskHealthOk: "",
  videoDiskSpeed: "",
  videoDiskUsedSpace: "",
  videoDiskFreeSpace: "",
  port1: "",
  port2: "",
  port3: "",
  port4: "",

  // --- อุปกรณ์กระจายเสียง (Broadcast Equipment) ---
  ioCardBrand: "", // "bmd" | "aja"
  ioCardModel: "",
  ioCardVer: "",
  neoModules: [], // subset of "airbox" | "titlebox" | "capturebox" | "pab" | "chb"
  neoVersion: "", // "neo20" | "neo19" | "neo" | "non_neo"

  // --- ความคิดเห็นวิศวกร / ลายเซ็น ---
  engineerComment: "",
  engineerName: "",
  clientSignerName: "",
  engineerSignature: "", // data URL (PNG) from signature pad
  clientSignature: "", // data URL (PNG) from signature pad
};

export const serviceTypeOptions = [
  { value: "pm", label: "Preventive Maintenance (PM)" },
  { value: "cm", label: "Corrective Maintenance (CM)" },
  { value: "fix", label: "Fix One Time" },
];

export const neoModuleOptions = [
  { value: "airbox", label: "AIRBOX" },
  { value: "titlebox", label: "TITLEBOX" },
  { value: "capturebox", label: "CAPTUREBOX" },
  { value: "pab", label: "PAB" },
  { value: "chb", label: "CHB" },
];

export const neoVersionOptions = [
  { value: "neo20", label: "NEO20" },
  { value: "neo19", label: "NEO19" },
  { value: "neo", label: "NEO" },
  { value: "non_neo", label: "NON-NEO" },
];

export const chassisSizeOptions = [
  { value: "3ru", label: "3RU" },
  { value: "2ru_dell", label: "2RU Dell" },
  { value: "1ru_4ru", label: "1RU / 4RU" },
];

export const networkAdapterOptions = [
  { value: "1g", label: "1G" },
  { value: "dual1g", label: "Dual 1G" },
  { value: "10g", label: "10G" },
  { value: "dual10g", label: "Dual 10G" },
];

export const DRAFT_STORAGE_KEY = "ma-service-draft-v1";

export function labelFor(options, value) {
  const found = options.find((o) => o.value === value);
  return found ? found.label : value || "-";
}
