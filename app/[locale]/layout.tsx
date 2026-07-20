import type { Metadata } from "next"
import { NextIntlClientProvider } from "next-intl" // Thêm import Provider
import { getMessages } from "next-intl/server"    // Thêm import hàm lấy tin nhắn từ server
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import "./globals.css"

export const metadata: Metadata = {
  title: "Sao Mộc — Jupiter Solutions",
  description: "Giải pháp công nghệ, Chuyển đổi số và Dịch vụ AI chuyên sâu cho doanh nghiệp.",
}

// 1. Chuyển hàm thành async và bổ sung nhận diện cặp tham số `params` từ URL
export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  // 2. Chờ lấy locale thực tế từ URL (ví dụ: 'vi' hoặc 'en')
  const { locale } = await params
  
  // 3. Tải bộ từ điển JSON tương ứng từ thư mục messages lên Server
  const messages = await getMessages()

  return (
    // Đổi lang="vi" cố định thành biến {locale} linh hoạt theo URL, giữ nguyên class dark
    <html lang={locale} className="dark">
      <body className="flex min-h-screen flex-col bg-background text-foreground antialiased">
        
        {/* 4. Bọc NextIntlClientProvider để phân phối gói ngôn ngữ xuống SiteHeader và các page con */}
        <NextIntlClientProvider messages={messages}>
          
          {/* Thanh đầu trang */}
          <SiteHeader />
          
          {/* Nội dung các trang */}
          <main className="flex-1">
            {children}
          </main>
          
          {/* Chân trang */}
          <SiteFooter />
          
        </NextIntlClientProvider>
        
      </body>
    </html>
  )
}