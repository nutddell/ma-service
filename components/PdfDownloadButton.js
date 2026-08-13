"use client";

import dynamic from "next/dynamic";
import MaintenanceReportPdf from "@/components/MaintenanceReportPdf";

const PDFDownloadLink = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFDownloadLink),
  {
    ssr: false,
    loading: () => (
      <button type="button" className="btn-primary" disabled>
        กำลังเตรียม PDF...
      </button>
    ),
  }
);

export default function PdfDownloadButton({ data, fileName }) {
  return (
    <PDFDownloadLink document={<MaintenanceReportPdf data={data} />} fileName={fileName} className="btn-primary">
      {({ loading }) => (loading ? "กำลังสร้าง PDF..." : "ดาวน์โหลด PDF")}
    </PDFDownloadLink>
  );
}
