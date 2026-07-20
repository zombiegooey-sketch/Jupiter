"use client"

import { useTranslations } from "next-intl"
import {
  ArrowRight,
  Boxes,
  Database,
  Bot,
  Palette,
  Search,
  PencilRuler,
  Rocket,
  GraduationCap,
  HeartHandshake,
} from "lucide-react"

// Giản lược mảng dữ liệu tĩnh, chỉ lưu các thành phần cố định
const capabilities = [
  { no: "01", icon: Boxes },
  { no: "02", icon: Database },
  { no: "03", icon: Bot },
  { no: "04", icon: Palette },
]

const techStack = [
  { items: ["TypeScript", "Python", "Go", "Java / Kotlin", "Rust", "SQL"] },
  { items: ["React", "Next.js", "Vue", "React Native", "Flutter", "Tailwind"] },
  { items: ["Node.js", "FastAPI", "Spring Boot", "gRPC", "GraphQL", "Kafka"] },
  { items: ["PostgreSQL", "ClickHouse", "Snowflake", "dbt", "LangChain", "PyTorch"] },
  { items: ["AWS", "GCP", "Azure", "Kubernetes", "Terraform", "ArgoCD"] },
  { items: ["Juniper", "VMware", "Splunk", "ForeScout", "BeyondTrust", "Vault"] },
]

const certifications = [
  { tag: "AWS" },
  { tag: "Azure" },
  { tag: "GCP" },
  { tag: "Juniper" },
  { tag: "VMware" },
  { tag: "Splunk" },
  { tag: "CISSP" },
  { tag: "ISO 27001" },
  { tag: "SOC 2" },
  { tag: "PCI DSS" },
]

const teamStats = [
  { value: "32%" },
  { value: "18%" },
  { value: "15%" },
  { value: "12%" },
  { value: "13%" },
  { value: "10%" },
]

const processSteps = [
  { no: "01", icon: Search },
  { no: "02", icon: PencilRuler },
  { no: "03", icon: Rocket },
  { no: "04", icon: GraduationCap },
  { no: "05", icon: HeartHandshake },
]

const clients = ["New Life Beats", "BeSmart", "SVTIN", "NexGen VN", "DIGI DATA"]

export default function AboutPage() {
  const t = useTranslations("About")

  return (
    <div className="flex w-full flex-col bg-background text-foreground">
      
      {/* ========================================================================= */}
      {/* 1. KHỐI HERO (GIỚI THIỆU) */}
      {/* ========================================================================= */}
      <section id="ve-chung-toi" className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="flex flex-col gap-4">
            <div>
              <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground ring-1 ring-primary/20">
                {t("Header.badge")}
              </span>
              <h1 className="mt-4 max-w-xl text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl leading-tight">
                {t("Header.title")}
              </h1>
            </div>
            <p className="max-w-2xl text-base text-muted-foreground leading-relaxed">
              {t("Header.desc")}
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. KHỐI CAPABILITIES */}
      {/* ========================================================================= */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {capabilities.map((c, idx) => {
              const IconComponent = c.icon
              return (
                <div key={c.no} className="rounded-xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-input">
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-2xl font-bold tracking-tight text-muted-foreground/30">{c.no}</span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-md bg-muted border border-border text-foreground">
                      <IconComponent className="h-5 w-5" />
                    </div>
                  </div>
                  {/* 💡 Đọc thông tin Năng lực cốt lõi */}
                  <h2 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                    {t(`capabilities.${idx}.title`)}
                  </h2>
                  <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {t(`capabilities.${idx}.desc`)}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. KHỐI TECH STACK MA TRẬN */}
      {/* ========================================================================= */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col gap-4 border-b border-border pb-8 mb-8">
            <span className="text-sm font-semibold text-primary">{t("techStack.title")}</span>
            <h2 className="max-w-xl text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {t("techStack.heading")}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {t("techStack.desc")}
            </p>
          </div>

          <div className="divide-y divide-border rounded-xl border border-border bg-background shadow-sm">
            {techStack.map((row, idx) => (
              <div key={idx} className="grid gap-3 px-5 py-5 sm:grid-cols-4 sm:items-center transition-colors hover:bg-muted/10">
                {/* 💡 Đọc phân nhóm công nghệ */}
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground/60">
                  // {t(`techStack.groups.${idx}`)}
                </p>
                <div className="flex flex-wrap gap-2 sm:col-span-3">
                  {row.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-border bg-muted/40 px-2.5 py-1 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. KHỐI CHỨNG CHỈ & TUÂN THỦ */}
      {/* ========================================================================= */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="mb-8">
            <span className="text-sm font-semibold text-primary">{t("certifications.title")}</span>
            <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {t("certifications.heading")}
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {certifications.map((c, idx) => (
              <div key={idx} className="rounded-lg border border-border bg-card p-5 shadow-sm transition-colors hover:border-input">
                <p className="text-xs font-bold uppercase tracking-wider text-primary">{c.tag}</p>
                {/* 💡 Tên chứng chỉ và số lượng động */}
                <h3 className="mt-2 text-sm font-semibold leading-snug text-foreground">
                  {t(`certifications.items.${idx}.title`)}
                </h3>
                <p className="mt-3 text-xs font-medium text-muted-foreground">
                  {t(`certifications.items.${idx}.meta`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. KHỐI CẤU TRÚC ĐỘI NGŨ LƯỚI */}
      {/* ========================================================================= */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col gap-4 border-b border-border pb-8 mb-8">
            <span className="text-sm font-semibold text-primary">{t("teamStats.title")}</span>
            <h2 className="max-w-xl text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {t("teamStats.heading")}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {t("teamStats.desc")}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {teamStats.map((s, idx) => (
              <div key={idx} className="rounded-xl border border-border bg-background p-6 shadow-sm transition-colors hover:border-input">
                <p className="text-3xl font-bold tracking-tight text-primary">{s.value}</p>
                {/* 💡 Thông tin phân bổ nhân sự phòng ban động */}
                <h3 className="mt-3 text-base font-semibold text-foreground">
                  {t(`teamStats.items.${idx}.title`)}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {t(`teamStats.items.${idx}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. KHỐI QUY TRÌNH NĂM BƯỚC */}
      {/* ========================================================================= */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="mb-8">
            <span className="text-sm font-semibold text-primary">{t("processSteps.title")}</span>
            <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {t("processSteps.heading")}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {t("processSteps.desc")}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((p, idx) => {
              const IconComponent = p.icon
              return (
                <div key={p.no} className="rounded-xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-input">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-muted border border-border text-foreground">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-xs font-bold text-muted-foreground/40">{p.no}</p>
                  {/* 💡 Từng bước quy trình vận hành động */}
                  <h3 className="mt-1 text-base font-semibold leading-snug text-foreground">
                    {t(`processSteps.items.${idx}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {t(`processSteps.items.${idx}.desc`)}
                  </p>
                </div>
              )
            })}
          </div>

          <div className="mt-16 border-t border-border pt-12">
            <p className="text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground/60">
              {t("processSteps.clientsTitle")}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {clients.map((c) => (
                <span key={c} className="text-lg font-semibold text-muted-foreground/70">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. KHỐI CONTACT CTA */}
      {/* ========================================================================= */}
      <section id="lien-he" className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm sm:p-12">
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