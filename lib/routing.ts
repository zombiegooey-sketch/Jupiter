import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['vi', 'en'], // Các ngôn ngữ hỗ trợ
  defaultLocale: 'vi',   // Ngôn ngữ mặc định
  localePrefix: 'as-needed' // Chỉ hiện /en khi cần, trang tiếng Việt sẽ là /dashboard cho đẹp
});

// Xuất bản các bản wrapper của Link và usePathname để tự động bắt locale
export const {Link, redirect, usePathname, useRouter} = createNavigation(routing);