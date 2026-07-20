import { useTranslations } from "next-intl"
import { Logo } from "./logo"

export function SiteFooter() {
  const t = useTranslations("Footer")

  const columns = [
    {
      title: t("columns.contact"),
      items: ["info@jupiter-ai.pro", "(+84) 326.813.947"],
    },
    {
      title: t("columns.office"),
      items: [t("columns.floor"), t("columns.address")],
    },
    {
      title: t("columns.follow"),
      items: ["LinkedIn", "GitHub", "Behance"],
    },
  ]

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <Logo />
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {col.title}
              </p>
              <ul className="mt-3 space-y-2">
                {col.items.map((item) => (
                  <li key={item}>
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{t("copyright")}</p>
          <p>{t("slogan")}</p>
        </div>
      </div>
    </footer>
  )
}