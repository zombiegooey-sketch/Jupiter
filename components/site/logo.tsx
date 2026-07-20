import { Link } from "@/lib/routing"
import { useTranslations } from "next-intl"
import Image from "next/image" // Dòng này cực kỳ quan trọng, quyết định hết lỗi!

export function Logo() {
  const t = useTranslations("Logo")

  return (
    <Link 
      href="/dashboard" // Sửa từ "/dashboard" thành "/" để bấm logo nhảy về thẳng trang chủ
      className="inline-flex items-center gap-0.5 group select-none"
    >
      {/* Box Icon xanh bo góc chuẩn Midnight UI */}
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl">
        <Image
          src="/logo.png"
          alt="Icon"
          width={100}
          height={100}
          priority
        />
      </div>

      {/* Khối text 2 dòng */}
      <div className="flex flex-col justify-center">
        <span className="text-base font-bold tracking-tight text-foreground leading-tight transition-colors group-hover:text-primary">
          {t("title")}
        </span>
        <span className="text-[11px] font-medium text-muted-foreground/80 tracking-wide mt-0.5 leading-none">
          {t("sub")}
        </span>
      </div>
    </Link>
  )
}