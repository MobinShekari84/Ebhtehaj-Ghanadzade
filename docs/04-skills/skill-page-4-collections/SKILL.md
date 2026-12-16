---
name: skill-page-4-collections
description: Maintain the six photo collections, hash navigation, fixed-height carousel, and print metadata.
---

# Collections

`collections.html` از مسیر `/collections` باز می‌شود. زیرمنوی این صفحه شش مجموعه دارد و عکس‌ها و مشخصاتشان را از `collectionsDatabase` در `main.js` می‌خواند.

| مجموعه | بخش بعد از `#` در آدرس | تعداد تصاویر |
| --- | --- | --- |
| The Incident That Never Happened | `the-incident-that-never-happened` | ۱۲ |
| What If You Pause | `what-if-you-pause` | ۹ |
| Expectancy | `expectancy` | ۴ |
| Quarter Past Twelve | `quarter-past-twelve` | ۱۰ |
| We Won't Reach Tehran | `we-wont-reach-tehran` | ۱۸ |
| The Last Colonels Sonata | `the-last-colonels-sonata` | ۵ |

## نمایش و ناوبری

- اگر آدرس مجموعه‌ای را مشخص نکند، صفحه با What If You Pause باز می‌شود. لینک مستقیم مانند `/collections#expectancy` مجموعهٔ انتخاب‌شده را باز می‌کند.
- فلش‌های روی صفحه، کلیدهای چپ و راست و سوایپ افقی، تصاویر را جابه‌جا می‌کنند. حرکت از ابتدا و انتهای مجموعه به طرف مقابل می‌پیچد.
- ارتفاع کادر در هر اندازهٔ صفحه ثابت است و عکس با `object-fit: contain` نسبت خودش را حفظ می‌کند. شمارنده، عنوان مجموعه، کپشن، ابعاد چاپ، قیمت و اطلاعات نسخه زیر عکس قرار می‌گیرند.
- در Quarter Past Twelve، ابتدا نه بخش پانوراما و سپس پانورامای کامل نمایش داده می‌شود. در The Last Colonels Sonata، تصویر جامع قبل از چهار جزئیات قرار می‌گیرد.
