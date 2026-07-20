"use client"

import { useState } from "react"
import { useTranslations } from "next-intl" // Import thư viện dịch thuật
import {
  ArrowRight,
  Plus,
  Minus,
  Boxes,
  Workflow,
  Bot,
  Cloud,
  Network,
  Database,
  ShieldCheck,
  Wrench,
} from "lucide-react"

// Giữ lại cấu trúc thông tin cố định như mã số, icon và từ khóa kỹ thuật chuẩn hóa
const serviceLines = [
  { no: "01", icon: Boxes, tags: ["Web Platform", "ERP / CRM", "Mobile", "API"] },
  { no: "02", icon: Workflow, tags: ["Strategy", "Data Unification", "Process Redesign", "KPI"] },
  { no: "03", icon: Bot, tags: ["LLM", "RAG", "Computer Vision", "Agents"] },
  { no: "04", icon: Cloud, tags: ["AWS / GCP / Azure", "DevOps", "Integration", "Security"] },
  { no: "05", icon: Network, tags: ["Juniper SRX", "Switches", "SD-WAN", "NGFW"] },
  { no: "06", icon: Database, tags: ["HPE Servers", "3PAR / Nimble", "VMware vSAN", "HCI"] },
  { no: "07", icon: ShieldCheck, tags: ["Splunk SIEM", "Forescout", "BeyondTrust", "Zero Trust"] },
  { no: "08", icon: Wrench, tags: ["Managed Services", "ATM Maintenance", "NOC 24/7", "SLA"] },
]

const engagements = [{ no: "01" }, { no: "02" }, { no: "03" }, { no: "04" }]

export default function ServicesPage() {
  // Giữ nguyên State quản lý FAQ cũ nếu bạn bổ sung render khối này về sau
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const t = useTranslations("Services")

  return (
    <div className="flex w-full flex-col bg-background text-foreground">
      
      {/* ========================================================================= */}
      {/* 1. KHỐI HERO (GIỚI THIỆU) */}
      {/* ========================================================================= */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground ring-1 ring-primary/20">
            {t("Header.badge")}
          </span>

          <h1 className="mt-6 max-w-3xl text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
            {t("Header.title")}
          </h1>

          <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
            {t("Header.desc")}
          </p>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. KHỐI SERVICE LINES (MA TRẬN LƯỚI ĐẬP ĐẬM ĐỘ CAO) */}
      {/* ========================================================================= */}
      <section id="dich-vu" className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid gap-4 lg:grid-cols-2">
            {serviceLines.map((s, idx) => {
              const IconComponent = s.icon
              return (
                <div 
                  key={s.no} 
                  className="rounded-xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-input"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-2xl font-bold tracking-tight text-muted-foreground/30">{s.no}</span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-md bg-muted border border-border text-foreground">
                      <IconComponent className="h-5 w-5" />
                    </div>
                  </div>

                  {/* 💡 Ánh xạ Tiêu đề và Mô tả dịch vụ động theo Index */}
                  <h2 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
                    {t(`serviceLines.${idx}.title`)}
                  </h2>
                  <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {t(`serviceLines.${idx}.desc`)}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border bg-muted/60 px-2.5 py-1 text-xs font-medium text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. KHỐI ENGAGEMENT MODELS (MÔ HÌNH HỢP TÁC) */}
      {/* ========================================================================= */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold text-primary">{t("engagements.badge")}</span>
            <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {t("engagements.title")}
            </h2>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
              {t("engagements.desc")}
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {engagements.map((e, idx) => (
              <div 
                key={e.no} 
                className="flex flex-col rounded-xl border border-border bg-background p-6 shadow-sm transition-colors hover:border-input"
              >
                <span className="text-sm font-semibold text-primary">{e.no}</span>
                {/* 💡 Ánh xạ thông tin mô hình hợp tác động */}
                <h3 className="mt-3 text-base font-semibold text-foreground">
                  {t(`engagements.items.${idx}.title`)}
                </h3>
                <p className="mt-1.5 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {t(`engagements.items.${idx}.desc`)}
                </p>
                <div className="mt-4 border-t border-border pt-3">
                  <span className="text-xs font-medium text-muted-foreground">
                    {t(`engagements.items.${idx}.meta`)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. KHỐI CONTACT CTA (ĐỒNG BỘ THEME TUYỆT ĐỐI) */}
      {/* ========================================================================= */}
      <section id="lien-he" className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="rounded-2xl border border-border bg-card p-8 text-center sm:p-12 shadow-sm">
            <h2 className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {t("Contact.title")}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
              {t("Contact.desc")}
            </p>
            <a
              href="/contact"
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {t("Contact.cta")}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

    </div>
  )
}