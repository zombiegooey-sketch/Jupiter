import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async (params: any) => {
  // Lấy locale linh hoạt để tương thích hoàn toàn với cả bản next-intl cũ và mới
  const locale = params.locale || (await params.requestLocale) || routing.defaultLocale;

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default
  };
});