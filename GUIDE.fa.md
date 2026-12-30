# Mint Ledger

فایل demo.html را مستقیم در مرورگر باز کن.

فایل app/page.tsx را از تابع App شروع کن. state ورودی‌ها را پیدا کن، سپس رخداد کلیک و خروجی JSX را دنبال کن. قواعد چیدمان در app/styles.css است. برای اجرای سورس با Node نسخه ۲۲ یا جدیدتر دستورهای npm install و سپس npm run dev را داخل همین پوشه بزن. روی localhost:3000 تغییرت را ببین. دمو یک نسخه ثابت است و با ویرایش سورس تغییر نمی‌کند.

## تمرین جلسه مصاحبه

مبلغ ۰٫۱۰ و ۰٫۲۰ را ثبت کن. نشان بده چرا سنت صحیح خطای اعشاری را کم می‌کند. یک گروه هزینه اضافه کن و حذف تراکنش را تست کن.

## ارائه در ۹۰ ثانیه

ابتدا مسئله را با یک مثال بیان کن، مسیر بالا را نشان بده و به یک تصمیم فنی و محدودیتش اشاره کن. بعد کد همان قسمت را باز کن. تغییر شخصی خودت را جدا از کار تولیدشده با کمک هوش مصنوعی معرفی کن.

**سؤال پیشنهادی کارفرما** — Track spending against a monthly limit and inspect the category mix.

**نکته برای پاسخ انگلیسی** — Amounts are integer cents. Category totals and budget headroom are derived from the same filtered entries.

**معیار بازبینی** — Load examples, add a small expense and delete it. The total should return to its original value.

**نتیجه اجرای نمونه** — A production build completed with preinstalled packages. The browser scenario passed in Chrome with a desktop layout check at 1280px and a mobile width check at 390px. A clean registry install was not tested.
