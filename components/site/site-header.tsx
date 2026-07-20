"use client"

import { useState } from "react"
import { useLocale, useTranslations } from "next-intl" // Hook quản lý và dịch từ next-intl
import { Link, usePathname, useRouter } from "@/lib/routing" // Import từ file routing của dự án để đổi locale đồng bộ URL
import { Menu, X } from "lucide-react"
import { Logo } from "./logo"

// Khai báo key để map dữ liệu từ file JSON ngôn ngữ
const navItems = [
  { key: "home", href: "/dashboard" },
  { key: "products", href: "/products" },
  { key: "services", href: "/services" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const t = useTranslations("Navbar") // Chỉ định lấy nhóm "Navbar" trong file JSON dịch thuật
  const currentLocale = useLocale()   // Lấy locale hiện tại dưới client ('vi' hoặc 'en')
  const pathname = usePathname()
  const router = useRouter()

  // Hàm điều hướng đổi locale giữ nguyên path hiện tại
  const handleLocaleChange = (newLocale: "vi" | "en") => {
    router.replace(pathname, { locale: newLocale })
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />

        {/* Menu điều hướng trên Máy tính */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = item.href === "/dashboard" 
              ? pathname === "/dashboard" 
              : pathname.startsWith(item.href)

            return (
              <Link
                key={item.key}
                href={item.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? "bg-accent text-foreground shadow-sm" // Giữ nguyên màu sáng cũ khi active
                    : "text-muted-foreground hover:bg-muted hover:text-foreground" // Giữ nguyên màu hover cũ
                }`}
              >
                {t(item.key)}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          {/* Bộ chuyển đổi ngôn ngữ nút bấm */}
          <div className="hidden items-center rounded-md border border-border p-0.5 sm:flex">
            {(["vi", "en"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => handleLocaleChange(l)}
                className={`rounded-sm px-2 py-1 text-xs font-semibold uppercase transition-colors ${
                  currentLocale === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          {/* Nút Đặt lịch tư vấn (Đã được map key động) */}
          <Link
            href="/contact"
            className={`hidden h-10 items-center rounded-md px-4 text-sm font-semibold transition-colors sm:inline-flex ${
              pathname.startsWith("/contact")
                ? "bg-primary/80 text-primary-foreground ring-2 ring-primary/35"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            }`}
          >
            {t("cta")}
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground md:hidden"
            aria-label="Mở menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu điều hướng trên Điện thoại */}
      {open && (
        <div className="border-t border-border bg-card md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-2 sm:px-6">
            {navItems.map((item) => {
              const isActive = item.href === "/dashboard" 
                ? pathname === "/dashboard" 
                : pathname.startsWith(item.href)

              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive 
                      ? "bg-accent text-foreground font-semibold" // Giữ nguyên màu sáng cũ trên bản mobile
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  {t(item.key)}
                </Link>
              )
            })}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex h-11 items-center justify-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              {t("cta")}
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}