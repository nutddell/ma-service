"use client";

import { Document, Page, Text, View, Image, Font, StyleSheet } from "@react-pdf/renderer";
import { buildReviewGroups } from "@/lib/reviewData";

Font.register({
  family: "NotoSansThai",
  fonts: [
    { src: "/fonts/NotoSansThai-Regular.ttf", fontWeight: "normal" },
    { src: "/fonts/NotoSansThai-Bold.ttf", fontWeight: "bold" },
  ],
});

const BLUE = "#1c46d6";
const BLUE_DARK = "#0f1f5c";
const BLUE_PALE = "#eef4ff";
const BORDER = "#c7d3ee";

const styles = StyleSheet.create({
  page: {
    fontFamily: "NotoSansThai",
    fontSize: 9,
    color: "#0f172a",
    padding: 28,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  companyName: { fontSize: 12, fontWeight: "bold", color: BLUE_DARK },
  companyLine: { fontSize: 8, color: "#475569", marginTop: 1 },
  reportMeta: { fontSize: 9, color: "#334155", textAlign: "right" },
  titleBar: {
    backgroundColor: BLUE,
    color: "#ffffff",
    textAlign: "center",
    paddingVertical: 6,
    borderRadius: 4,
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 10,
  },
  section: { marginBottom: 9 },
  sectionTitle: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#ffffff",
    backgroundColor: BLUE_DARK,
    paddingVertical: 3,
    paddingHorizontal: 6,
    borderRadius: 3,
    marginBottom: 4,
  },
  table: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 3,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },
  rowLast: { borderBottomWidth: 0 },
  cellLabel: {
    width: "34%",
    backgroundColor: BLUE_PALE,
    paddingVertical: 4,
    paddingHorizontal: 6,
    fontSize: 8.5,
    color: "#334155",
    borderRightWidth: 1,
    borderRightColor: BORDER,
  },
  cellValue: {
    width: "66%",
    paddingVertical: 4,
    paddingHorizontal: 6,
    fontSize: 8.5,
    color: "#0f172a",
  },
  commentBox: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 3,
    minHeight: 60,
    padding: 8,
    fontSize: 8.5,
  },
  sigRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 14, gap: 16 },
  sigBox: { width: "48%" },
  sigImageWrap: {
    height: 70,
    borderBottomWidth: 1,
    borderBottomColor: "#94a3b8",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  sigImage: { maxHeight: 65, maxWidth: "100%", objectFit: "contain" },
  sigName: { textAlign: "center", fontSize: 8.5, marginTop: 4, color: "#334155" },
  footer: {
    position: "absolute",
    bottom: 14,
    left: 28,
    right: 28,
    fontSize: 7,
    color: "#94a3b8",
    textAlign: "center",
  },
});

function InfoTable({ items }) {
  return (
    <View style={styles.table}>
      {items.map((item, i) => (
        <View style={[styles.row, i === items.length - 1 ? styles.rowLast : null]} key={item.label} wrap={false}>
          <Text style={styles.cellLabel}>{item.label}</Text>
          <Text style={styles.cellValue}>{item.value}</Text>
        </View>
      ))}
    </View>
  );
}

export default function MaintenanceReportPdf({ data }) {
  const groups = buildReviewGroups(data);

  return (
    <Document title={`MA Service Report - ${data.clientName || ""}`}>
      <Page size="A4" style={styles.page}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.companyName}>PLAYBOX NEO (THAILAND) CO.,LTD,</Text>
            <Text style={styles.companyLine}>4/707 SOI.NAWAMIN68YEAK2 NAWAMIN ROAD, KLONGKHUM, BUNGKHUM, BANGKOK 10230 THAILAND</Text>
            <Text style={styles.companyLine}>TEL. (+66)-2028-8088</Text>
          </View>
          <Text style={styles.reportMeta}>Date {data.reportDate || "____/____/____"}</Text>
        </View>

        <Text style={styles.titleBar}>Maintenance Service Report</Text>

        {groups.map((group) => (
          <View style={styles.section} key={group.title} wrap={false}>
            <Text style={styles.sectionTitle}>{group.title}</Text>
            <InfoTable items={group.items} />
          </View>
        ))}

        <View style={styles.section} wrap={false}>
          <Text style={styles.sectionTitle}>ลายเซ็น</Text>
          <View style={styles.sigRow}>
            <View style={styles.sigBox}>
              <View style={styles.sigImageWrap}>
                {data.engineerSignature ? <Image src={data.engineerSignature} style={styles.sigImage} /> : null}
              </View>
              <Text style={styles.sigName}>Field Engineer{data.engineerName ? ` — ${data.engineerName}` : ""}</Text>
            </View>
            <View style={styles.sigBox}>
              <View style={styles.sigImageWrap}>
                {data.clientSignature ? <Image src={data.clientSignature} style={styles.sigImage} /> : null}
              </View>
              <Text style={styles.sigName}>ผู้รับบริการ{data.clientSignerName ? ` — ${data.clientSignerName}` : ""}</Text>
            </View>
          </View>
        </View>

        <Text
          style={styles.footer}
          render={({ pageNumber, totalPages }) => `PlayBox Neo (Thailand) — Maintenance Service Report — หน้า ${pageNumber}/${totalPages}`}
          fixed
        />
      </Page>
    </Document>
  );
}
