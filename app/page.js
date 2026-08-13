"use client";

import { useEffect, useMemo, useState } from "react";
import Stepper from "@/components/Stepper";
import ReviewView from "@/components/ReviewView";
import PdfDownloadButton from "@/components/PdfDownloadButton";
import ClientInfoSection from "@/components/sections/ClientInfoSection";
import ServiceTypeSection from "@/components/sections/ServiceTypeSection";
import HardwareSection from "@/components/sections/HardwareSection";
import HealthCheckSection from "@/components/sections/HealthCheckSection";
import BroadcastSection from "@/components/sections/BroadcastSection";
import CommentSignatureSection from "@/components/sections/CommentSignatureSection";
import { emptyFormData, DRAFT_STORAGE_KEY } from "@/lib/formSchema";

const steps = [
  { title: "ข้อมูลลูกค้า", short: "ลูกค้า", Component: ClientInfoSection },
  { title: "ประเภทงานบริการ", short: "ประเภทงาน", Component: ServiceTypeSection },
  { title: "ข้อมูลเครื่อง Server", short: "ฮาร์ดแวร์", Component: HardwareSection },
  { title: "ตรวจสุขภาพเครื่อง", short: "ตรวจสุขภาพ", Component: HealthCheckSection },
  { title: "อุปกรณ์กระจายเสียง", short: "อุปกรณ์", Component: BroadcastSection },
  { title: "ความเห็น & ลายเซ็น", short: "ลายเซ็น", Component: CommentSignatureSection },
];

function validateStep(index, data) {
  if (index === 0) {
    if (!data.clientName.trim()) return "กรุณากรอกชื่อลูกค้า";
    if (!data.reportDate) return "กรุณาเลือกวันที่ให้บริการ";
  }
  if (index === 1 && !data.serviceType) return "กรุณาเลือกประเภทงานบริการ";
  return null;
}

export default function Home() {
  const [phase, setPhase] = useState("form"); // "form" | "review" | "success"
  const [stepIndex, setStepIndex] = useState(0);
  const [data, setData] = useState(emptyFormData);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);
  const [draftLoaded, setDraftLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
      if (raw) setData({ ...emptyFormData, ...JSON.parse(raw) });
    } catch {
      // ignore corrupt draft
    }
    setDraftLoaded(true);
  }, []);

  useEffect(() => {
    if (!draftLoaded || (phase !== "form" && phase !== "review")) return;
    window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(data));
  }, [data, draftLoaded, phase]);

  const set = (key, value) => {
    setError("");
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const StepComponent = steps[stepIndex]?.Component;
  const fileName = useMemo(() => {
    const namePart = (data.clientName || "report").trim().replace(/[^\p{L}\p{N}]+/gu, "-");
    const datePart = data.reportDate || new Date().toISOString().slice(0, 10);
    return `MA-Report-${namePart}-${datePart}.pdf`;
  }, [data.clientName, data.reportDate]);

  const goNext = () => {
    const err = validateStep(stepIndex, data);
    if (err) {
      setError(err);
      return;
    }
    setError("");
    if (stepIndex < steps.length - 1) {
      setStepIndex((i) => i + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setPhase("review");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goBack = () => {
    setError("");
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleEditGroup = (groupIndex) => {
    setStepIndex(groupIndex);
    setPhase("form");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async () => {
    for (let i = 0; i < steps.length; i += 1) {
      const err = validateStep(i, data);
      if (err) {
        setError(err);
        setStepIndex(i);
        setPhase("form");
        return;
      }
    }
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "ส่งข้อมูลไม่สำเร็จ");
      }
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      setSubmitResult(json);
      setPhase("success");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      setError(e.message || "ส่งข้อมูลไม่สำเร็จ กรุณาลองใหม่อีกครั้ง");
    } finally {
      setSubmitting(false);
    }
  };

  const startNewReport = () => {
    setData(emptyFormData);
    setSubmitResult(null);
    setStepIndex(0);
    setPhase("form");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen pb-28">
      <header className="sticky top-0 z-10 bg-brand-700 px-4 pb-3 pt-4 text-white shadow-md sm:px-6">
        <div className="mx-auto max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-wide text-brand-100">PlayBox Neo (Thailand)</p>
          <h1 className="text-lg font-bold">MA Service Report</h1>
          {phase === "form" && (
            <div className="mt-3">
              <Stepper steps={steps.map((s) => s.short)} current={stepIndex} />
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-5 sm:px-6">
        {phase === "form" && StepComponent && (
          <div className="space-y-4">
            <StepComponent data={data} set={set} />
          </div>
        )}

        {phase === "review" && (
          <div className="space-y-4">
            <div className="card bg-brand-50">
              <p className="text-sm font-medium text-brand-800">ตรวจสอบข้อมูลก่อนส่ง — กด "แก้ไข" ในแต่ละหัวข้อเพื่อกลับไปแก้ได้ทันที</p>
            </div>
            <ReviewView data={data} onEditGroup={handleEditGroup} />
          </div>
        )}

        {phase === "success" && (
          <div className="space-y-4">
            <div className="card items-center text-center">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-2xl text-brand-700">
                ✓
              </div>
              <h2 className="text-lg font-bold text-brand-900">บันทึกข้อมูลสำเร็จ</h2>
              <p className="mt-1 text-sm text-slate-500">
                ข้อมูลถูกบันทึกลง Google Sheet เรียบร้อยแล้ว
                {submitResult?.reportId ? ` (Report ID: ${submitResult.reportId.slice(0, 8)})` : ""}
              </p>
              <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
                <PdfDownloadButton data={data} fileName={fileName} />
                <button type="button" onClick={startNewReport} className="btn-secondary">
                  กรอกรายงานใหม่
                </button>
              </div>
            </div>
            <ReviewView data={data} />
          </div>
        )}

        {error && phase !== "success" && (
          <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>
        )}
      </main>

      {phase !== "success" && (
        <div className="fixed inset-x-0 bottom-0 z-10 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:px-6">
          <div className="mx-auto flex max-w-2xl items-center justify-between gap-3">
            {phase === "form" ? (
              <>
                <button type="button" onClick={goBack} disabled={stepIndex === 0} className="btn-secondary flex-1">
                  ย้อนกลับ
                </button>
                <button type="button" onClick={goNext} className="btn-primary flex-1">
                  {stepIndex === steps.length - 1 ? "ตรวจสอบข้อมูล" : "ถัดไป"}
                </button>
              </>
            ) : (
              <>
                <button type="button" onClick={() => setPhase("form")} className="btn-secondary flex-1">
                  แก้ไขข้อมูล
                </button>
                <button type="button" onClick={handleSubmit} disabled={submitting} className="btn-primary flex-1">
                  {submitting ? "กำลังส่งข้อมูล..." : "ยืนยันและส่งข้อมูล"}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
