---
name: skill-page-5-contact
description: Maintain the live contact form, its email delivery, and feedback.
---

# Contact

صفحهٔ `/contact` از `contact.html` ارائه می‌شود. فرم، متن پیام و نشانی ایمیل فرستنده را به `submit-print-order.php?form=contact` می‌فرستد. سرور پس از اعتبارسنجی پیام را به `info@ebtehajphotography.com` می‌فرستد و نشانی فرستنده را در `Reply-To` قرار می‌دهد.

هر دو فرم از منطق مشترک در `main.js` استفاده می‌کنند. هنگام ارسال، دکمه غیرفعال است. پاسخ موفق فیلدها را پاک می‌کند و خطا پیام و نشانی واردشده را حفظ می‌کند. لینک مستقیم ایمیل هم در صفحه در دسترس است.
