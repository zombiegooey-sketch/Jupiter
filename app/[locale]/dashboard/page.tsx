"use client"

import { useTranslations } from "next-intl"
import { Link } from "@/lib/routing" // Dùng cấu trúc định tuyến đa ngôn ngữ chuẩn SEO
import { ArrowRight } from "lucide-react"
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { capabilities, facts, clients, chartData, services } from "@/lib/site-data"

// Cấu trúc lại mảng sử dụng key định danh để tra cứu text từ JSON dịch thuật
const tiles = [
  { key: "requests", value: "1.42M", delta: "+12.4%" },
  { key: "uptime", value: "99.98%", delta: "+0.02%" },
  { key: "latency", value: "84 ms", delta: "-6 ms" },
]

const menuKeys = ["dashboard", "clients", "integrations", "aiAgents", "reports"]

export default function HomePage() {
  const t = useTranslations("Home")

  return (
    <div className="flex w-full flex-col">
      
      {/* ========================================================================= */}
      {/* 1. KHỐI HERO (GIỚI THIỆU) */}
      {/* ========================================================================= */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground ring-1 ring-primary/20">
            {t("Hero.badge")}
          </span>

          <h1 className="mt-6 max-w-3xl text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
            {t("Hero.title")}
          </h1>

          <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
            {t("Hero.desc")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/services"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {t("Hero.ctaExplore")}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center rounded-md border border-input bg-card px-5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              {t("Hero.ctaStart")}
            </Link>
          </div>

          <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <dt className="font-medium text-foreground">60+</dt>
              <dd>{t("Hero.statEngineers")}</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="font-medium text-foreground">{t("Hero.statHQValue")}</dt>
              <dd>{t("Hero.statHQ")}</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="font-medium text-foreground">4</dt>
              <dd>{t("Hero.statCountries")}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. KHỐI DASHBOARD PREVIEW (MÔ PHỎNG HỆ THỐNG) */}
      {/* ========================================================================= */}
      <section id="san-pham" className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-sm font-medium text-foreground">jupiter.cloud</span>
              </div>
              <span className="text-xs font-medium text-muted-foreground">{t("Dashboard.liveStatus")}</span>
            </div>

            <div className="grid md:grid-cols-[200px_1fr]">
              <nav className="hidden flex-col gap-1 border-r border-border p-3 md:flex">
                {menuKeys.map((key, i) => (
                  <span
                    key={key}
                    className={`rounded-md px-3 py-2 text-sm font-medium ${
                      i === 0 ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {t(`Dashboard.menu.${key}`)}
                  </span>
                ))}
              </nav>

              <div className="p-4 sm:p-6">
                <h3 className="text-base font-semibold text-foreground">{t("Dashboard.headline")}</h3>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {tiles.map((tile) => (
                    <div key={tile.key} className="rounded-lg border border-border bg-muted p-4">
                      <p className="text-xs font-medium text-muted-foreground">{t(`Dashboard.tiles.${tile.key}`)}</p>
                      <p className="mt-1 text-2xl font-semibold text-foreground">{tile.value}</p>
                      <p className="mt-1 text-xs font-medium text-emerald-400">{tile.delta}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-lg border border-border p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground">{t("Dashboard.trafficHeading")}</p>
                    <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-primary" />
                        API
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-muted-foreground" />
                        AI
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData} margin={{ top: 8, right: 4, bottom: 0, left: -20 }}>
                        <XAxis
                          dataKey="t"
                          tickLine={false}
                          axisLine={false}
                          tick={{ fill: "#64748b", fontSize: 12 }}
                        />
                        <YAxis tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                        <Area
                          type="monotone"
                          dataKey="ai"
                          stroke="#64748b"
                          strokeWidth={2}
                          strokeDasharray="4 4"
                          fill="transparent"
                        />
                        <Area
                          type="monotone"
                          dataKey="api"
                          stroke="#0ea5e9"
                          strokeWidth={2}
                          fill="#0ea5e9"
                          fillOpacity={0.12}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. KHỐI CLIENTS (KHÁCH HÀNG) */}
      {/* ========================================================================= */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <p className="text-center text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {t("Clients.title")}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {clients.map((name) => (
              <span key={name} className="text-lg font-semibold text-muted-foreground/70">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. KHỐI SERVICES (DANH SÁCH DỊCH VỤ) */}
      {/* ========================================================================= */}
      <section id="dich-vu" className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold text-primary">{t("Services.badge")}</span>
            <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {t("Services.title")}
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {services.map((s, i) => (
              <div
                key={s.no || i}
                className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-input"
              >
                <span className="text-2xl font-semibold text-muted-foreground/40">{s.no}</span>
                <h3 className="mt-3 text-lg font-semibold text-foreground">
                  {t(`Services.items.${i}.title`)}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {t(`Services.items.${i}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. KHỐI ABOUT (VỀ CHÚNG TÔI) */}
      {/* ========================================================================= */}
      <section id="ve-chung-toi" className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
            <div>
              <span className="text-sm font-semibold text-primary">{t("About.badge")}</span>
              <h2 className="mt-2 text-balance text-2xl font-semibold leading-snug tracking-tight text-foreground sm:text-3xl">
                {t("About.title")}
              </h2>
              <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground">
                {t("About.desc")}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-3 self-start">
              {facts.map((f, i) => (
                <div key={f.label || i} className="rounded-lg border border-border bg-muted p-4">
                  <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {t(`About.facts.${i}.label`)}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-foreground">
                    {t(`About.facts.${i}.value`)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((c, i) => (
              <div key={c.no || i} className="rounded-xl border border-border bg-card p-6">
                <span className="text-2xl font-semibold text-muted-foreground/40">{c.no}</span>
                <h3 className="mt-3 text-base font-semibold text-foreground">
                  {t(`About.capabilities.${i}.title`)}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {t(`About.capabilities.${i}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. KHỐI CONTACT CTA (KÊU GỌI HỢP TÁC) */}
      {/* ========================================================================= */}
      <section id="lien-he" className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="rounded-2xl border border-border bg-card p-8 text-center sm:p-12">
            <h2 className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {t("Contact.title")}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
              {t("Contact.desc")}
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {t("Contact.cta")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}