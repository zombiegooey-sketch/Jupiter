"use client"

import { useTranslations } from "next-intl"
import { Network, Server, Shield, ArrowUpRight, CheckCircle2 } from "lucide-react"

// Mảng cấu trúc lưu trữ thông tin kỹ thuật cố định (Không đổi theo ngôn ngữ)
const coreSolutions = [
  {
    code: "NET",
    vendor: "JUNIPER NETWORKS",
    icon: Network,
    groups: [
      {
        items: [{ model: "SRX 5800" }, { model: "SRX 4600" }, { model: "SRX Series" }]
      },
      {
        items: [{ model: "EX Series" }, { model: "QFX Series" }, { model: "MX Routers" }]
      }
    ]
  },
  {
    code: "SYS",
    vendor: "HPE • VMWARE",
    icon: Server,
    groups: [
      {
        items: [{ model: "HPE 3PAR StoreServ" }, { model: "HPE Nimble Storage" }, { model: "HPE ProLiant" }]
      },
      {
        items: [{ model: "VMware vSAN" }, { model: "VMware vSphere" }, { model: "Hybrid Cloud Integration" }]
      }
    ]
  },
  {
    code: "SEC",
    vendor: "FORESCOUT • BEYONDTRUST • SPLUNK",
    icon: Shield,
    groups: [
      {
        items: [
          { model: "Forescout CounterACT" },
          { model: "Forescout eyeInspect" },
          { model: "BeyondTrust Password Safe" },
          { model: "Privileged Remote Access" }
        ]
      },
      {
        items: [{ model: "Splunk Enterprise" }, { model: "Splunk SOAR" }, { model: "Splunk ITSI" }]
      }
    ]
  }
]

const operationalMetrics = [
  { metric: "320+" },
  { metric: "99.98%" },
  { metric: "< 4h" },
  { metric: "45+" }
]

export default function ProductsPage() {
  const t = useTranslations("Products")

  return (
    <div className="flex w-full flex-col bg-background text-foreground">

      {/* 1. MA TRẬN CHI TIẾT SẢN PHẨM */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          
            <div className="mb-12 flex flex-col gap-4 border-b border-border pb-8">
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

          <div className="grid gap-6 lg:grid-cols-3">
            {coreSolutions.map((solution, sIdx) => {
              const IconComponent = solution.icon
              return (
                <div 
                  key={solution.code} 
                  className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-input"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-muted border border-border text-foreground">
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <div>
                        {/* 💡 Tiêu đề giải pháp động */}
                        <h2 className="text-lg font-bold text-foreground leading-tight">
                          {t(`coreSolutions.${sIdx}.title`)}
                        </h2>
                        <span className="text-xs font-bold tracking-wider text-muted-foreground/60 uppercase">
                          {solution.vendor}
                        </span>
                      </div>
                    </div>
                    <span className="rounded bg-accent px-2.5 py-0.5 text-xs font-bold tracking-wide text-accent-foreground ring-1 ring-primary/20">
                      {solution.code}
                    </span>
                  </div>

                  {/* 💡 Đoạn mô tả tổng quan động */}
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground border-b border-border pb-4">
                    {t(`coreSolutions.${sIdx}.summary`)}
                  </p>

                  <div className="mt-6 flex-1 space-y-6">
                    {solution.groups.map((group, gIdx) => (
                      <div key={gIdx} className="space-y-3">
                        {/* 💡 Tiêu đề phân nhóm thiết bị động */}
                        <h3 className="text-xs font-bold tracking-wider text-muted-foreground/50 uppercase">
                          // {t(`coreSolutions.${sIdx}.groups.${gIdx}.section`)}
                        </h3>
                        <ul className="space-y-2">
                          {group.items.map((item, iIdx) => (
                            <li 
                              key={iIdx} 
                              className="group flex flex-col rounded-lg border border-border bg-muted/50 p-3 transition-colors hover:bg-muted"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                                  {item.model}
                                </span>
                                <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all" />
                              </div>
                              {/* 💡 Nội dung mô tả tính năng thiết bị động */}
                              <span className="mt-1 text-xs text-muted-foreground leading-normal">
                                {t(`coreSolutions.${sIdx}.groups.${gIdx}.items.${iIdx}`)}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
          
        </div>
      </section>

      {/* 2. KHỐI CHỈ SỐ KỸ THUẬT VẬN HÀNH */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="grid grid-cols-2 divide-y divide-border rounded-xl border border-border bg-card sm:grid-cols-4 sm:divide-x sm:divide-y-0 shadow-sm">
            {operationalMetrics.map((item, index) => (
              <div key={index} className="p-6 text-center sm:text-left sm:pl-8">
                <span className="block text-4xl font-bold tracking-tight text-foreground">{item.metric}</span>
                {/* 💡 Chỉ số kỹ thuật động */}
                <span className="mt-2 block text-sm font-medium text-muted-foreground">
                  {t(`metrics.${index}`)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TIÊU CHUẨN ĐÀO TẠO & KỸ THUẬT CHUYÊN SÂU */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="max-w-3xl mb-12">
            <span className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">
              {t("credentials.badge")}
            </span>
            <h2 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
              {t("credentials.heading")}
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3].map((idx) => (
              <div key={idx} className="rounded-xl border border-border bg-muted/40 p-6 transition-colors hover:border-input">
                <div className="flex items-center gap-2 text-foreground">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-muted-foreground/80" />
                  {/* 💡 Tiêu đề năng lực động */}
                  <h3 className="text-sm font-bold text-foreground">
                    {t(`credentials.items.${idx}.title`)}
                  </h3>
                </div>
                {/* 💡 Nội dung năng lực động */}
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  {t(`credentials.items.${idx}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}