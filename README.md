# وب‌سایت عکاسی ابتهاج قنادزاده

پورتفولیوی عکاسی صحنه‌آرایی‌شدهٔ ابتهاج قنادزاده در [ebtehajphotography.com](https://ebtehajphotography.com/) منتشر می‌شود. صفحات با HTML، CSS و JavaScript پیاده‌سازی شده‌اند و فرم سفارش چاپ روی هاست پارس‌پک از PHP استفاده می‌کند.

## صفحات سایت

| صفحه | مسیر عمومی | رفتار فعلی |
| --- | --- | --- |
| Home | `/` | انتخاب تصادفی از ۵۸ تصویر در شش مجموعه، زوم آرام شش‌ثانیه‌ای و محوشدن مستقیم عکس بعدی روی عکس فعلی |
| Biography | `/biography` | متن زندگی‌نامه با عنوان `Artist / Staged photographer / Art director` |
| Exhibitions | `/exhibitions` | گاه‌شمار نمایشگاه‌ها از ۲۰۰۹ تا ۲۰۲۵ |
| Collections | `/collections` | شش مجموعه با ناوبری فلش، کیبورد و سوایپ و نمایش مشخصات چاپ |
| Print Order | `/print-order` | ارسال نام عکس، مجموعه و شمارهٔ تماس به `info@ebtehajphotography.com` |
| Contact | `/contact` | ارسال پیام و ایمیل فرستنده به صندوق info@ |

هدر و منو در همهٔ صفحات مشترک‌اند و به Instagram و Threads لینک دارند. داده‌ها و ترتیب تصاویر در [`main.js`](main.js) و فایل‌های عکس در [`Albums/`](Albums/) قرار دارند.

## انتشار

- هاست پارس‌پک هر پنج دقیقه شاخهٔ `main` مخزن GitHub را از طریق Cron بررسی می‌کند. کد، منابع سایت و اسکریپت PHP به پوشهٔ انتشار دامنه منتقل می‌شوند.
- [`.htaccess`](.htaccess) مسیرهای عمومی بدون پسوند را به فایل‌های HTML نگاشت می‌کند و لینک‌های قدیمی، از جمله `/index.html`، به مسیر جدید هدایت می‌شوند. اسکریپت انتشار قواعد سایت را در یک بلوک به تنظیمات موجود cPanel اضافه می‌کند.
- [`vercel.json`](vercel.json) مسیرهای بدون پسوند را در پیش‌نمایش Vercel فعال می‌کند. ارسال سفارش به اجرای [`submit-print-order.php`](submit-print-order.php) روی هاست پارس‌پک وابسته است.
- فرم سفارش وقتی پیام موفقیت نشان می‌دهد که سرور ایمیل را برای ارسال پذیرفته باشد. فوروارد به iCloud هنوز تنظیم نشده است. فرم Contact هم به همان صندوق ایمیل می‌فرستد.

## مستندات پروژه

- [معماری و مسیر صفحات](docs/03-site-architecture/site-structure-and-wireframes.md)
- [متن و برچسب‌های صفحات](docs/03-site-architecture/content-and-copy.md)
- [سیستم طراحی](docs/03-site-architecture/design-system-and-tokens.md)
- [پژوهش دربارهٔ هنرمند و نمایشگاه‌ها](docs/01-research/)
- [بنچمارک گالری‌ها](docs/02-benchmarks/)
- [راهنماهای پیاده‌سازی صفحات](docs/04-skills/)
