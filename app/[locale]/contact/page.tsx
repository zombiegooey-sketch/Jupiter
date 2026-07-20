"use client"

import type React from "react"
import { useState } from "react"
import { useTranslations } from "next-intl"
import { ArrowRight, Mail, Phone, MapPin, Check } from "lucide-react"

// Mảng cấu hình các kênh liên lạc tĩnh bảo toàn cấu trúc Icon định danh
const contactInfo = [
  { icon: Mail, key: "email", value: "info@jupiter-ai.pro", href: "mailto:info@jupiter-ai.pro" },
  { icon: Phone, key: "phone", value: "(+84) 326.813.947", href: "tel:+84326813947" },
  { icon: MapPin, key: "address", valueKey: "addressValue" },
]

const optionIndices = ["0", "1", "2", "3"]

const inputClass =
  "h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground/40 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/20"

function Label({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="mb-1.5 block text-sm font-semibold text-foreground">
      {children}
      {required ? <span className="ml-1 text-primary">*</span> : null}
    </label>
  )
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const t = useTranslations("Contact")

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // Logic xử lý truyền Form Data lên Server
    setSubmitted(true)
  }

  return (
    <div className="flex w-full flex-col bg-background text-foreground">
      
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            
            {/* Cột trái — Giới thiệu & Thông tin liên hệ kỹ thuật */}
            <div className="flex flex-col justify-between py-2">
              <div>
                <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground ring-1 ring-primary/20">
                  {t("Header.badge")}
                </span>

                <h1 className="mt-6 max-w-xl text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl leading-tight">
                  {t("Header.title")}
                </h1>

                <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                  {t("Header.desc")}
                </p>
              </div>

              <dl className="mt-12 flex flex-col gap-5 border-t border-border/60 pt-8">
                {contactInfo.map((item) => (
                  <div key={item.key} className="flex items-start gap-4 group">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-background border border-border text-foreground transition-colors group-hover:border-input">
                      <item.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-bold tracking-wider text-muted-foreground/50 uppercase">
                        // {t(`info.${item.key}`)}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-foreground">
                        {item.href ? (
                          <a href={item.href} className="transition-colors hover:text-primary">
                            {item.value}
                          </a>
                        ) : (
                          <span className="leading-relaxed block">{t(`info.${item.valueKey}`)}</span>
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>

            {/* Cột phải — Form đăng ký tư vấn chuyên sâu */}
            <div className="rounded-xl border border-border bg-background p-6 shadow-sm sm:p-8 transition-colors hover:border-input/50">
              {submitted ? (
                /* Trạng thái gửi thành công */
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent border border-border text-foreground mb-4">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-bold text-foreground">{t("success.title")}</h2>
                  <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted-foreground">
                    {t("success.desc")}
                  </p>
                </div>
              ) : (
                /* Biềm mẫu nhập liệu */
                <>
                  <div className="border-b border-border pb-4 mb-6">
                    <h2 className="text-xl font-bold text-foreground tracking-tight">{t("form.title")}</h2>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {t("form.subtitle")}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label required>{t("form.labelName")}</Label>
                        <input type="text" required placeholder={t("form.placeholderName")} className={inputClass} />
                      </div>
                      <div>
                        <Label required>{t("form.labelCompany")}</Label>
                        <input type="text" required placeholder={t("form.placeholderCompany")} className={inputClass} />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label required>{t("form.labelEmail")}</Label>
                        <input type="email" required placeholder="name@company.com" className={inputClass} />
                      </div>
                      <div>
                        <Label>{t("form.labelPhone")}</Label>
                        <input type="tel" placeholder="+84 ..." className={inputClass} />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label>{t("form.labelService")}</Label>
                        <select className={inputClass} defaultValue="0">
                          {optionIndices.map((idx) => (
                            <option key={idx} value={idx} className="bg-background text-foreground">
                              {t(`services.${idx}`)}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <Label>{t("form.labelBudget")}</Label>
                        <select className={inputClass} defaultValue="0">
                          {optionIndices.map((idx) => (
                            <option key={idx} value={idx} className="bg-background text-foreground">
                              {t(`budgets.${idx}`)}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <Label required>{t("form.labelNotes")}</Label>
                      <textarea
                        required
                        rows={4}
                        placeholder={t("form.placeholderNotes")}
                        className="w-full resize-none rounded-lg border border-border bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground/40 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/20"
                      />
                    </div>

                    <label className="flex items-start gap-3 text-xs leading-relaxed text-muted-foreground cursor-pointer select-none">
                      <input
                        type="checkbox"
                        required
                        className="mt-0.5 h-4 w-4 rounded border-border bg-background text-primary accent-primary focus:ring-1 focus:ring-primary/20"
                      />
                      <span>{t("form.consent")}</span>
                    </label>

                    <button
                      type="submit"
                      className="mt-2 inline-flex h-11 items-center justify-center gap-2 self-start rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      {t("form.submitBtn")}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </form>
                </>
              )}
            </div>

          </div>
        </div>
      </section>

    </div>
  )
}