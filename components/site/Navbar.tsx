"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  { label: "Trang chủ", href: "/dashboard" }, 
  { label: "Sản phẩm", href: "/products" },
  { label: "Dịch vụ", href: "/services" },
  { label: "Về chúng tôi", href: "/about" },
  { label: "Liên hệ", href: "/contact" },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <div className="flex flex-col gap-2">
      {/* KHU VỰC DEBUG: Hiện thẳng URL Next.js đang đọc lên màn hình để kiểm tra */}
      <div className="text-center text-xs text-yellow-500 bg-yellow-500/10 p-1.5 rounded border border-yellow-500/20">
        URL thực tế Next.js đang nhận: <span className="font-mono font-bold underline text-white">{pathname}</span>
      </div>

      <nav className="flex items-center gap-1.5 bg-background p-1.5 rounded-lg border border-border/40">
        {navItems.map((item) => {
          const isActive = item.href === "/dashboard" 
            ? pathname === "/dashboard" 
            : pathname.startsWith(item.href)

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-all duration-150 ${
                isActive
                    ? "bg-accent/20 text-foreground font-semibold" 
                    : "text-muted-foreground/60 hover:bg-muted/30 hover:text-foreground"
                }`}
            >
              {item.label} {isActive && " (Active)"}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}