// Ordered column list written to the Google Sheet. Kept separate from
// formSchema so the sheet layout can be adjusted without touching the form.
// Signature images are NOT stored in the sheet (they'd bloat every cell) —
// only whether each party signed. The PDF generated right after submit is
// the record that carries the actual signature images.

export const sheetColumns = [
  { key: "reportId", header: "Report ID" },
  { key: "submittedAt", header: "Submitted At" },
  { key: "reportDate", header: "วันที่ให้บริการ" },
  { key: "clientName", header: "ชื่อลูกค้า" },
  { key: "clientAddress", header: "ที่อยู่" },
  { key: "contactPerson", header: "ผู้ติดต่อ" },
  { key: "contactTel", header: "เบอร์โทร" },
  { key: "serviceContract", header: "เลขที่สัญญาบริการ" },
  { key: "serviceType", header: "ประเภทงาน" },
  { key: "pmPeriod", header: "รอบ PM" },
  { key: "cmPeriod", header: "รอบ CM" },
  { key: "fixDate", header: "วันที่ Fix" },
  { key: "wibuNo", header: "WIBU No." },
  { key: "sentinelNo", header: "Sentinel No." },
  { key: "licenseExpired", header: "วันหมดอายุ License" },
  { key: "serverBrand", header: "ยี่ห้อเครื่อง" },
  { key: "serverSerial", header: "Serial" },
  { key: "cpuType", header: "CPU" },
  { key: "cpuDetail", header: "CPU Detail" },
  { key: "ramGb", header: "RAM (GB)" },
  { key: "osDiskType", header: "OS Disk Type" },
  { key: "osDiskGb", header: "OS Disk (GB)" },
  { key: "osDiskRaid", header: "OS Disk RAID" },
  { key: "videoDiskType", header: "Video Disk Type" },
  { key: "videoDiskGb", header: "Video Disk (GB)" },
  { key: "videoDiskRaid", header: "Video Disk RAID" },
  { key: "networkAdapter", header: "Network Adapter" },
  { key: "networkOther", header: "Network Other" },
  { key: "hasDvd", header: "DVD" },
  { key: "vgaModel", header: "VGA Model" },
  { key: "onboardVga", header: "Onboard VGA" },
  { key: "chassisSize", header: "Chassis" },
  { key: "redundantPower", header: "Redundant Power" },
  { key: "powerStatus", header: "สถานะเครื่อง" },
  { key: "chassisFan", header: "Chassis & FAN" },
  { key: "chassisFanComment", header: "Chassis & FAN Comment" },
  { key: "powerSupplyType", header: "Power Supply" },
  { key: "power1Ok", header: "Power1 OK" },
  { key: "power2Ok", header: "Power2 OK" },
  { key: "bootupMin", header: "Bootup Min" },
  { key: "bootupSec", header: "Bootup Sec" },
  { key: "osBootupMin", header: "OS Bootup Min" },
  { key: "osBootupSec", header: "OS Bootup Sec" },
  { key: "osType", header: "OS Type" },
  { key: "osDiskHealthOk", header: "HDD/OS OK" },
  { key: "osDiskSpeed", header: "HDD/OS Speed" },
  { key: "osDiskUsedSpace", header: "HDD/OS Used" },
  { key: "osDiskFreeSpace", header: "HDD/OS Free" },
  { key: "videoDiskHealthOk", header: "HDD/Video OK" },
  { key: "videoDiskSpeed", header: "HDD/Video Speed" },
  { key: "videoDiskUsedSpace", header: "HDD/Video Used" },
  { key: "videoDiskFreeSpace", header: "HDD/Video Free" },
  { key: "port1", header: "PORT1" },
  { key: "port2", header: "PORT2" },
  { key: "port3", header: "PORT3" },
  { key: "port4", header: "PORT4" },
  { key: "ioCardBrand", header: "I/O Card" },
  { key: "ioCardModel", header: "I/O Card Model" },
  { key: "ioCardVer", header: "I/O Card VER" },
  { key: "neoModules", header: "PlayBox Neo Module" },
  { key: "neoVersion", header: "NEO Version" },
  { key: "engineerComment", header: "Comment from Engineer" },
  { key: "engineerName", header: "Field Engineer" },
  { key: "clientSignerName", header: "ผู้รับบริการ (ผู้เซ็น)" },
  { key: "engineerSignature", header: "Field Engineer เซ็นแล้ว" },
  { key: "clientSignature", header: "ผู้รับบริการ เซ็นแล้ว" },
];

export function formDataToRow(reportId, submittedAt, data) {
  return sheetColumns.map(({ key }) => {
    if (key === "reportId") return reportId;
    if (key === "submittedAt") return submittedAt;
    if (key === "engineerSignature" || key === "clientSignature") {
      return data[key] ? "มี" : "ไม่มี";
    }
    const value = data[key];
    if (Array.isArray(value)) return value.join(", ");
    return value ?? "";
  });
}
