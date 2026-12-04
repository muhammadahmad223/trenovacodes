/* ==========================================================================
   TRENOVA CODES - English / Urdu switch
   - Remembers the choice (localStorage "tc-lang")
   - Switches page direction (RTL) and loads Bootstrap's RTL stylesheet
   - Translates visible text, placeholders, labels, page title
   - Also translates text added later by JavaScript (blog, services, POS demo)
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var LTR_CSS = 'bootstrap.min.css';
  var RTL_CSS = 'bootstrap.rtl.min.css';
  var lang = 'en';
  try { lang = localStorage.getItem('tc-lang') || 'en'; } catch (e) { /* ignore */ }

  /* ---------- Urdu dictionary (English text -> Urdu text) ---------- */
  var UR = {
    /* navigation + common */
    'Home': 'ہوم', 'About': 'ہمارے بارے میں', 'Services': 'خدمات', 'Blog': 'بلاگ', 'Contact Us': 'رابطہ کریں',
    'Get Started': 'شروع کریں', '☾ Dark': '☾ ڈارک', '☀ Light': '☀ لائٹ',
    'Main navigation': 'مرکزی مینو', 'Toggle navigation': 'مینو کھولیں',
    'Switch between light and dark mode': 'لائٹ اور ڈارک موڈ تبدیل کریں',
    'Trenova Codes logo': 'ٹرینووا کوڈز کا لوگو', 'breadcrumb': 'راستہ',
    'Quick Links': 'اہم لنکس', 'Contact': 'رابطہ',
    'Restaurant ERP / POS': 'ریسٹورنٹ ERP / POS', 'Shop / Retail POS': 'دکان / ریٹیل POS',
    'Custom Business Software': 'کاروبار کے مطابق سافٹ ویئر', 'Mobile App Development': 'موبائل ایپ ڈویلپمنٹ',
    'TRENOvaCodes builds ERP, POS and custom software that helps businesses simplify operations and grow.': 'ٹرینووا کوڈز ERP، POS اور حسبِ ضرورت سافٹ ویئر بناتا ہے جو کاروبار کو آسان بناتا اور ترقی دیتا ہے۔',
    '28X Model Town, Bahawalnagar, Punjab, Pakistan': '28X ماڈل ٹاؤن، بہاولنگر، پنجاب، پاکستان',
    '© 2026 TRENOvaCodes. All rights reserved.': '© 2026 ٹرینووا کوڈز۔ جملہ حقوق محفوظ ہیں۔',
    'Back to top': 'اوپر جائیں', 'Have a Project in Mind?': 'کیا آپ کے ذہن میں کوئی پروجیکٹ ہے؟',
    'Tell us about your business and we will suggest the right solution.': 'ہمیں اپنے کاروبار کے بارے میں بتائیں، ہم آپ کو درست حل تجویز کریں گے۔',
    'Chat on WhatsApp': 'واٹس ایپ پر بات کریں', 'WhatsApp': 'واٹس ایپ',

    /* page titles + meta */
    'TRENOvaCodes | Smart Software Solutions for Modern Businesses': 'ٹرینووا کوڈز | جدید کاروبار کے لیے اسمارٹ سافٹ ویئر حل',
    'TRENOvaCodes builds ERP, POS and custom software for restaurants, shops and schools in Bahawalnagar. Explore our services.': 'ٹرینووا کوڈز بہاولنگر میں ریسٹورنٹس، دکانوں اور اسکولوں کے لیے ERP، POS اور حسبِ ضرورت سافٹ ویئر بناتا ہے۔',
    'About Us | TRENOvaCodes Software House': 'ہمارے بارے میں | ٹرینووا کوڈز سافٹ ویئر ہاؤس',
    'Services | TRENOvaCodes ERP, POS and Custom Software': 'خدمات | ٹرینووا کوڈز ERP، POS اور حسبِ ضرورت سافٹ ویئر',
    'Blog | TRENOvaCodes Software Insights': 'بلاگ | ٹرینووا کوڈز سافٹ ویئر معلومات',
    'Contact Us | TRENOvaCodes': 'رابطہ کریں | ٹرینووا کوڈز',
    'Service Details | TRENOvaCodes': 'خدمت کی تفصیل | ٹرینووا کوڈز',
    'Blog Article | TRENOvaCodes': 'بلاگ مضمون | ٹرینووا کوڈز',

    /* home hero */
    'Software House · Bahawalnagar': 'سافٹ ویئر ہاؤس · بہاولنگر',
    'Smart Software': 'اسمارٹ سافٹ ویئر', 'Solutions for': 'حل برائے', 'Modern Businesses': 'جدید کاروبار',
    'We build': 'ہم بناتے ہیں',
    'TRENOvaCodes creates ERP, POS and custom software that simplifies operations for restaurants, shops, schools and growing businesses.': 'ٹرینووا کوڈز ERP، POS اور حسبِ ضرورت سافٹ ویئر بناتا ہے جو ریسٹورنٹس، دکانوں، اسکولوں اور بڑھتے ہوئے کاروبار کا کام آسان کرتا ہے۔',
    'Explore Services': 'خدمات دیکھیں',
    'POS · Live Sale': 'POS · لائیو سیل', 'LIVE': 'لائیو', 'Item A × 2': 'آئٹم A × 2', 'Item B × 1': 'آئٹم B × 1', 'Item C × 3': 'آئٹم C × 3',
    'Total': 'کل رقم', 'ERP · Sales Overview': 'ERP · سیلز کا جائزہ', 'RECEIPT': 'رسید', 'Subtotal': 'ذیلی رقم', 'Paid': 'ادا شدہ',
    'Restaurant POS': 'ریسٹورنٹ POS', 'Retail POS': 'ریٹیل POS', 'School ERP': 'اسکول ERP', 'Mobile Apps': 'موبائل ایپس', 'Custom Software': 'حسبِ ضرورت سافٹ ویئر',
    'Projects Delivered': 'مکمل پروجیکٹس', 'Happy Clients': 'خوش کلائنٹس', 'Years of Experience': 'سالہ تجربہ', 'Support': 'سپورٹ',
    'About Us': 'ہمارے بارے میں', 'We Turn Daily Business Work Into Smart Software': 'ہم روزمرہ کاروباری کام کو اسمارٹ سافٹ ویئر میں بدلتے ہیں',
    'TRENOvaCodes is a software house in Bahawalnagar that builds ERP, POS and custom business software. We replace registers, spreadsheets and repeated manual work with reliable digital systems, so owners spend less time on paperwork and more time growing.': 'ٹرینووا کوڈز بہاولنگر کا سافٹ ویئر ہاؤس ہے جو ERP، POS اور حسبِ ضرورت کاروباری سافٹ ویئر بناتا ہے۔ ہم رجسٹروں، اسپریڈ شیٹس اور بار بار ہاتھ سے ہونے والے کام کی جگہ قابلِ بھروسا ڈیجیٹل نظام دیتے ہیں، تاکہ مالکان کاغذی کارروائی میں کم اور کاروبار بڑھانے میں زیادہ وقت لگائیں۔',
    'Systems designed around your workflow': 'آپ کے کام کے طریقے کے مطابق بنے ہوئے نظام',
    'Clean screens your staff can learn quickly': 'صاف سکرینیں جو آپ کا عملہ جلد سیکھ لے',
    'Support and updates after delivery': 'ڈیلیوری کے بعد سپورٹ اور اپڈیٹس',
    'Learn More About Us': 'ہمارے بارے میں مزید جانیں',
    'Our Services': 'ہماری خدمات', 'Software Built Around Your Business': 'آپ کے کاروبار کے مطابق بنایا گیا سافٹ ویئر',
    'POS · ERP': 'POS · ERP', 'View Service': 'خدمت دیکھیں', 'Learn More': 'مزید جانیں',
    'Business ERP dashboard built by TRENOvaCodes': 'ٹرینووا کوڈز کا بنایا ہوا بزنس ERP ڈیش بورڈ',
    'Restaurant POS screen with menu categories, cart summary and checkout': 'ریسٹورنٹ POS سکرین: مینو کی اقسام، کارٹ اور چیک آؤٹ',
    'Retail POS dashboard with sales versus purchases chart and navigation menu': 'ریٹیل POS ڈیش بورڈ: سیلز بمقابلہ خریداری کا چارٹ',
    'Business ERP dashboard with sales, purchases and store overview': 'بزنس ERP ڈیش بورڈ: سیلز، خریداری اور اسٹور کا جائزہ',
    'POS and ERP dashboard with sales versus purchases report': 'POS اور ERP ڈیش بورڈ: سیلز بمقابلہ خریداری رپورٹ',
    'Sales, orders, tables, kitchen and inventory managed from one fast restaurant system.': 'سیلز، آرڈرز، ٹیبلز، کچن اور اسٹاک، سب ایک تیز ریسٹورنٹ سسٹم سے۔',
    'Products, stock, purchases, sales and invoices for shops, from billing to reports.': 'دکانوں کے لیے مصنوعات، اسٹاک، خریداری، سیلز اور انوائسز، بلنگ سے رپورٹس تک۔',
    'Students, teachers, attendance, fees, exams and results in one school management system.': 'طلبہ، اساتذہ، حاضری، فیس، امتحانات اور نتائج، سب ایک اسکول مینجمنٹ سسٹم میں۔',
    'ERP, CRM, inventory, accounting and automation built around your own process.': 'ERP، CRM، اسٹاک، اکاؤنٹنگ اور آٹومیشن، آپ کے اپنے طریقۂ کار کے مطابق۔',
    'Android and iOS apps for your business, customers and staff, connected through APIs.': 'آپ کے کاروبار، کسٹمرز اور عملے کے لیے اینڈرائیڈ اور iOS ایپس، API کے ذریعے جڑی ہوئی۔',
    '+ Admission': '+ داخلہ', 'Students': 'طلبہ', 'Attendance': 'حاضری', 'Fees Due': 'واجب الادا فیس', 'Class 10-A': 'جماعت 10-A', 'Class 9-B': 'جماعت 9-B', 'Class 8-C': 'جماعت 8-C', 'Class 7-A': 'جماعت 7-A',
    'Custom': 'حسبِ ضرورت', 'Orders': 'آرڈرز', 'Today': 'آج', 'Stock': 'اسٹاک', 'Low items': 'کم اسٹاک', 'Mobile': 'موبائل',

    /* live demo */
    'Live Demo': 'لائیو ڈیمو', 'Try Our POS Right Here': 'ہمارا POS یہیں آزما کر دیکھیں',
    'Tap items, change quantities, apply a discount and pay. This is the kind of fast, clean billing screen we build for restaurants and shops.': 'آئٹمز پر ٹیپ کریں، مقدار بدلیں، ڈسکاؤنٹ لگائیں اور ادائیگی کریں۔ ایسی ہی تیز اور صاف بلنگ سکرین ہم ریسٹورنٹس اور دکانوں کے لیے بناتے ہیں۔',
    'Search items': 'آئٹم تلاش کریں', 'Current Order': 'موجودہ آرڈر', 'Clear': 'صاف کریں', 'Order type': 'آرڈر کی قسم',
    'Dine-in': 'ہوٹل میں', 'Takeaway': 'ساتھ لے جانا', 'Delivery': 'ڈیلیوری', 'Discount': 'ڈسکاؤنٹ', 'None': 'کوئی نہیں',
    'Pay Now': 'ابھی ادا کریں', 'Orders today': 'آج کے آرڈرز', 'Sales today': 'آج کی سیلز', 'Best seller': 'سب سے زیادہ بکنے والا',
    'Order receipt': 'آرڈر کی رسید', 'Print': 'پرنٹ کریں', 'New Order': 'نیا آرڈر',
    'All': 'تمام', 'Fast Food': 'فاسٹ فوڈ', 'Drinks': 'مشروبات', 'Bakery': 'بیکری', 'Out of stock': 'اسٹاک ختم',
    'Chicken Burger': 'چکن برگر', 'Zinger Wrap': 'زنگر ریپ', 'Club Sandwich': 'کلب سینڈوچ', 'Pizza Slice': 'پیزا سلائس',
    'Crispy Fries': 'کرسپی فرائز', 'Cold Coffee': 'کولڈ کافی', 'Fresh Lemonade': 'تازہ لیموں پانی', 'Masala Chai': 'مسالہ چائے',
    'Chocolate Cake': 'چاکلیٹ کیک', 'Croissant': 'کروسانٹ', 'Donut': 'ڈونٹ', 'No items found.': 'کوئی آئٹم نہیں ملا۔',
    'Tap an item to start an order': 'آرڈر شروع کرنے کے لیے کسی آئٹم پر ٹیپ کریں', 'Thank you! Visit again.': 'شکریہ! دوبارہ تشریف لائیں۔',
    'TRENOvaCodes POS': 'ٹرینووا کوڈز POS',

    /* why us + process */
    'Why Choose Us': 'ہمیں کیوں چنیں', 'Reliable Software, Delivered Simply': 'قابلِ بھروسا سافٹ ویئر، آسانی کے ساتھ',
    'Custom Solutions': 'حسبِ ضرورت حل', 'Built around your workflow, not a one-size-fits-all package.': 'آپ کے کام کے مطابق، ایک ہی ناپ والے پیکیج کی طرح نہیں۔',
    'User Friendly': 'آسان استعمال', 'Clean screens your staff can learn quickly.': 'صاف سکرینیں جو آپ کا عملہ جلد سیکھ لے۔',
    'Responsive': 'ہر سکرین پر درست', 'Works smoothly on desktop, tablet and mobile.': 'ڈیسک ٹاپ، ٹیبلیٹ اور موبائل پر بخوبی چلتا ہے۔',
    'Scalable': 'ساتھ بڑھنے والا', 'Grows with your branches, users and data.': 'آپ کی برانچوں، صارفین اور ڈیٹا کے ساتھ بڑھتا ہے۔',
    'Reliable': 'قابلِ بھروسا', 'Tested, stable systems you can depend on every day.': 'آزمودہ اور مستحکم نظام جن پر آپ روز بھروسا کر سکیں۔',
    'Help and updates after your software goes live.': 'سافٹ ویئر چالو ہونے کے بعد مدد اور اپڈیٹس۔',
    'How We Work': 'ہم کیسے کام کرتے ہیں', 'From Requirement to Delivery': 'ضرورت سے ڈیلیوری تک', 'A clear four-step process keeps every project on track.': 'چار واضح مراحل ہر پروجیکٹ کو درست سمت میں رکھتے ہیں۔',
    '01 Requirement': '01 ضرورت', 'We listen and document exactly what your business needs.': 'ہم سنتے ہیں اور آپ کے کاروبار کی ضروریات تحریری شکل میں لکھتے ہیں۔',
    '02 Planning': '02 منصوبہ بندی', 'We design the workflow, screens and timeline.': 'ہم کام کا طریقہ، سکرینیں اور وقت کا نقشہ تیار کرتے ہیں۔',
    '03 Development': '03 تیاری', 'We build and test in clear milestones.': 'ہم واضح مراحل میں سافٹ ویئر بناتے اور جانچتے ہیں۔',
    '04 Delivery & Support': '04 ڈیلیوری اور سپورٹ', 'We launch, train your team and keep supporting you.': 'ہم سافٹ ویئر چالو کرتے ہیں، آپ کے عملے کو تربیت دیتے ہیں اور مسلسل سپورٹ کرتے ہیں۔',
    'Businesses That Trust Us': 'جو کاروبار ہم پر بھروسا کرتے ہیں', 'Restaurants, shops and schools running on TRENOvaCodes software.': 'ریسٹورنٹس، دکانیں اور اسکول جو ٹرینووا کوڈز کے سافٹ ویئر پر چل رہے ہیں۔', 'Our clients': 'ہمارے کلائنٹس',

    /* about */
    'About TRENOvaCodes': 'ٹرینووا کوڈز کے بارے میں', 'A software house that turns everyday business work into simple, reliable systems.': 'ایک سافٹ ویئر ہاؤس جو روزمرہ کاروباری کام کو آسان اور قابلِ بھروسا نظام میں بدلتا ہے۔',
    'Learn about TRENOvaCodes, our mission, vision and expertise in ERP, POS, web and mobile app development.': 'ٹرینووا کوڈز، ہمارا مشن، وژن اور ERP، POS، ویب اور موبائل ایپ ڈویلپمنٹ میں ہماری مہارت۔',
    'Who We Are': 'ہم کون ہیں', 'Software That Fits How You Work': 'ایسا سافٹ ویئر جو آپ کے کام کے مطابق ہو',
    'TRENOvaCodes is a software development company based in Bahawalnagar. We design and build ERP systems, POS software, websites and mobile apps for restaurants, shops, schools and growing businesses.': 'ٹرینووا کوڈز بہاولنگر میں قائم سافٹ ویئر ڈویلپمنٹ کمپنی ہے۔ ہم ریسٹورنٹس، دکانوں، اسکولوں اور بڑھتے ہوئے کاروبار کے لیے ERP سسٹم، POS سافٹ ویئر، ویب سائٹس اور موبائل ایپس ڈیزائن اور تیار کرتے ہیں۔',
    'Our approach is simple: understand the business first, then build software that removes manual work and gives owners clear control.': 'ہمارا طریقہ سادہ ہے: پہلے کاروبار کو سمجھنا، پھر ایسا سافٹ ویئر بنانا جو ہاتھ کا کام ختم کرے اور مالک کو مکمل کنٹرول دے۔',
    'Our Mission': 'ہمارا مشن', 'To help businesses simplify operations with reliable, affordable and easy-to-use software.': 'قابلِ بھروسا، مناسب قیمت اور آسان سافٹ ویئر کے ذریعے کاروبار کا کام آسان بنانا۔',
    'Our Vision': 'ہمارا وژن', 'To be the most trusted software partner for growing businesses in our region and beyond.': 'اپنے خطے اور اس سے باہر بڑھتے ہوئے کاروبار کے لیے سب سے قابلِ اعتماد سافٹ ویئر پارٹنر بننا۔',
    'Areas of Expertise': 'مہارت کے شعبے', 'What We Do Best': 'جس میں ہم سب سے بہتر ہیں',
    'ERP Development': 'ERP ڈویلپمنٹ', 'Connected systems for sales, purchases, stock and accounts.': 'سیلز، خریداری، اسٹاک اور اکاؤنٹس کے لیے آپس میں جڑے نظام۔',
    'POS Development': 'POS ڈویلپمنٹ', 'Fast billing software for restaurants and shops.': 'ریسٹورنٹس اور دکانوں کے لیے تیز بلنگ سافٹ ویئر۔',
    'Web Development': 'ویب ڈویلپمنٹ', 'Modern, responsive and SEO-friendly websites.': 'جدید، ہر سکرین پر درست اور SEO کے موافق ویب سائٹس۔',
    'Android and iOS apps connected through APIs.': 'API کے ذریعے جڑی ہوئی اینڈرائیڈ اور iOS ایپس۔',
    'Business Automation': 'کاروباری آٹومیشن', 'Automatic invoices, reminders and reports.': 'خودکار انوائسز، یاد دہانیاں اور رپورٹس۔',
    'Tailor-made systems for your own process.': 'آپ کے اپنے طریقۂ کار کے مطابق تیار کردہ نظام۔',
    'LEADERSHIP': 'قیادت', 'Chief Executive Officer': 'چیف ایگزیکٹو آفیسر', 'Aitzaz Watto': 'اعتزاز واٹو',
    'Leading TRENOvaCodes with one mission: transforming ideas into digital solutions that help businesses grow.': 'ٹرینووا کوڈز کی قیادت ایک مشن کے ساتھ: آئیڈیاز کو ایسے ڈیجیٹل حل میں بدلنا جو کاروبار کو ترقی دیں۔',
    'Human Resources': 'ہیومن ریسورسز', 'Junaid Sami': 'جنید سمیع', 'Building the team and the culture behind every project we deliver.': 'ہر پروجیکٹ کے پیچھے ٹیم اور کام کا ماحول بنانا۔',
    'Aitzaz Watto, CEO of TRENOvaCodes': 'اعتزاز واٹو، سی ای او ٹرینووا کوڈز', 'Junaid Sami, Human Resources at TRENOvaCodes': 'جنید سمیع، ہیومن ریسورسز ٹرینووا کوڈز',

    /* services page + details */
    'ERP, POS, custom software and mobile apps for every kind of business.': 'ہر قسم کے کاروبار کے لیے ERP، POS، حسبِ ضرورت سافٹ ویئر اور موبائل ایپس۔',
    'Restaurant POS, retail POS, School ERP, custom business software and mobile app development by TRENOvaCodes.': 'ٹرینووا کوڈز کی جانب سے ریسٹورنٹ POS، ریٹیل POS، اسکول ERP، حسبِ ضرورت کاروباری سافٹ ویئر اور موبائل ایپ ڈویلپمنٹ۔',
    'Explore the features and benefits of TRENOvaCodes ERP, POS and software services.': 'ٹرینووا کوڈز کی ERP، POS اور سافٹ ویئر خدمات کی خصوصیات اور فوائد دیکھیں۔',
    'Service Details': 'خدمت کی تفصیل', 'Key Features': 'اہم خصوصیات', 'Benefits': 'فوائد', 'Frequently Asked Questions': 'اکثر پوچھے جانے والے سوالات',
    'Can the software be customized for my business?': 'کیا سافٹ ویئر میرے کاروبار کے مطابق بنایا جا سکتا ہے؟',
    'Yes. Every solution is configured around your workflow, reports and branches.': 'جی ہاں۔ ہر حل آپ کے کام کے طریقے، رپورٹس اور برانچوں کے مطابق ترتیب دیا جاتا ہے۔',
    'Do you provide training and support?': 'کیا آپ تربیت اور سپورٹ فراہم کرتے ہیں؟',
    'Yes. We train your team at launch and stay available for help and updates.': 'جی ہاں۔ ہم آغاز پر آپ کے عملے کو تربیت دیتے ہیں اور مدد اور اپڈیٹس کے لیے ہمیشہ دستیاب رہتے ہیں۔',
    'Will it work on mobile and tablet?': 'کیا یہ موبائل اور ٹیبلیٹ پر چلے گا؟',
    'Yes. Our interfaces are responsive, and we can also build dedicated mobile apps.': 'جی ہاں۔ ہمارے انٹرفیس ہر سکرین پر درست چلتے ہیں، اور ہم الگ موبائل ایپس بھی بنا سکتے ہیں۔',
    'Other Services': 'دیگر خدمات', 'Need this service?': 'کیا آپ کو یہ خدمت چاہیے؟', 'Tell us about your business and get a tailored solution.': 'ہمیں اپنے کاروبار کے بارے میں بتائیں اور اپنے مطابق حل حاصل کریں۔',
    'A complete restaurant management system that connects the counter, tables and kitchen. Staff take orders faster, the kitchen stays in sync and owners see every sale, expense and stock movement.': 'مکمل ریسٹورنٹ مینجمنٹ سسٹم جو کاؤنٹر، ٹیبلز اور کچن کو آپس میں جوڑتا ہے۔ عملہ آرڈر تیزی سے لیتا ہے، کچن ساتھ ساتھ چلتا ہے اور مالک ہر سیل، خرچ اور اسٹاک کی حرکت دیکھ سکتا ہے۔',
    'A fast point of sale for shops and retail stores. Manage products, stock, suppliers and payments while printing clean invoices and tracking profit every day.': 'دکانوں اور ریٹیل اسٹورز کے لیے تیز پوائنٹ آف سیل۔ مصنوعات، اسٹاک، سپلائرز اور ادائیگیاں سنبھالیں، صاف انوائسز پرنٹ کریں اور روزانہ منافع دیکھیں۔',
    'A School ERP that brings admissions, attendance, fees, exams and parent communication into one secure system, so administrators spend less time on paperwork.': 'اسکول ERP جو داخلے، حاضری، فیس، امتحانات اور والدین سے رابطہ ایک محفوظ نظام میں لاتا ہے، تاکہ انتظامیہ کاغذی کارروائی پر کم وقت لگائے۔',
    'When ready-made software does not fit, we build it around your workflow. From ERP and CRM to accounting and automation, every module is designed for your business.': 'جب تیار شدہ سافٹ ویئر فٹ نہ بیٹھے تو ہم آپ کے کام کے طریقے کے مطابق بناتے ہیں۔ ERP اور CRM سے اکاؤنٹنگ اور آٹومیشن تک، ہر ماڈیول آپ کے کاروبار کے لیے بنتا ہے۔',
    'Business, customer and staff apps for Android and iOS that connect to your existing systems through secure APIs, keeping your team and customers one tap away.': 'اینڈرائیڈ اور iOS کے لیے کاروبار، کسٹمر اور عملے کی ایپس جو محفوظ API کے ذریعے آپ کے موجودہ نظام سے جڑتی ہیں، تاکہ آپ کی ٹیم اور کسٹمرز بس ایک ٹیپ کی دوری پر ہوں۔',
    'Sales & Billing': 'سیلز اور بلنگ', 'Order Management': 'آرڈر مینجمنٹ', 'Table Management': 'ٹیبل مینجمنٹ', 'Kitchen Display': 'کچن ڈسپلے', 'Inventory Control': 'اسٹاک کنٹرول',
    'Purchase Management': 'خریداری مینجمنٹ', 'Customer Management': 'کسٹمر مینجمنٹ', 'Expense Tracking': 'اخراجات کا حساب', 'Reports & Analytics': 'رپورٹس اور تجزیہ',
    'Product Management': 'پروڈکٹ مینجمنٹ', 'Stock Management': 'اسٹاک مینجمنٹ', 'Supplier Management': 'سپلائر مینجمنٹ', 'Payments': 'ادائیگیاں', 'Invoice Management': 'انوائس مینجمنٹ', 'Reports': 'رپورٹس',
    'Student Management': 'طلبہ مینجمنٹ', 'Teacher Management': 'اساتذہ مینجمنٹ', 'Classes & Subjects': 'جماعتیں اور مضامین', 'Fee Management': 'فیس مینجمنٹ', 'Exams': 'امتحانات', 'Results': 'نتائج', 'Parent Portal': 'والدین پورٹل',
    'ERP Systems': 'ERP سسٹمز', 'CRM': 'CRM', 'Inventory Systems': 'اسٹاک سسٹمز', 'Accounting': 'اکاؤنٹنگ', 'Management Systems': 'مینجمنٹ سسٹمز', 'Role-based Access': 'کردار کے مطابق رسائی', 'Dashboards': 'ڈیش بورڈز', 'Integrations': 'انٹیگریشنز',
    'Android Apps': 'اینڈرائیڈ ایپس', 'iOS Apps': 'iOS ایپس', 'Business Apps': 'کاروباری ایپس', 'Customer Apps': 'کسٹمر ایپس', 'Staff Apps': 'اسٹاف ایپس', 'API Integration': 'API انٹیگریشن', 'Push Notifications': 'پش نوٹیفکیشنز', 'Secure Login': 'محفوظ لاگ اِن', 'Offline Support': 'آف لائن سپورٹ',
    'Save Time': 'وقت کی بچت', 'Faster billing, entry and reporting.': 'تیز بلنگ، اندراج اور رپورٹنگ۔',
    'Reduce Manual Work': 'ہاتھ کا کام کم', 'Less paperwork and repeated data entry.': 'کم کاغذی کارروائی اور دوبارہ ڈیٹا انٹری۔',
    'Improve Accuracy': 'درستگی میں بہتری', 'Fewer mistakes in stock, sales and accounts.': 'اسٹاک، سیلز اور اکاؤنٹس میں کم غلطیاں۔',
    'Better Business Control': 'کاروبار پر بہتر کنٹرول', 'A clear view of every user and transaction.': 'ہر صارف اور ہر لین دین کا واضح منظر۔',
    'Easy Reporting': 'آسان رپورٹنگ', 'Instant reports instead of manual calculations.': 'ہاتھ سے حساب کے بجائے فوری رپورٹس۔',

    /* blog */
    'Our Blog': 'ہمارا بلاگ', 'Practical ideas on POS, ERP and business automation.': 'POS، ERP اور کاروباری آٹومیشن پر کارآمد مشورے۔',
    'Articles on restaurant POS, inventory management, School ERP, ERP vs traditional management and custom software automation.': 'ریسٹورنٹ POS، اسٹاک مینجمنٹ، اسکول ERP، ERP بمقابلہ روایتی مینجمنٹ اور حسبِ ضرورت سافٹ ویئر آٹومیشن پر مضامین۔',
    'Search articles...': 'مضامین تلاش کریں...', 'Search articles': 'مضامین تلاش کریں', 'Filter by category': 'قسم کے مطابق چھانٹیں',
    'Inventory': 'اسٹاک', 'ERP': 'ERP', 'Automation': 'آٹومیشن', 'Read More': 'مزید پڑھیں', 'Article': 'مضمون', 'Related Posts': 'متعلقہ مضامین',
    'No articles match your search.': 'آپ کی تلاش سے کوئی مضمون نہیں ملا۔', 'Blog pages': 'بلاگ کے صفحات', 'Previous': 'پچھلا', 'Next': 'اگلا',
    'By TRENOvaCodes Team': 'ٹرینووا کوڈز ٹیم کی جانب سے',
    'September 24, 2026': '24 ستمبر 2026', 'September 17, 2026': '17 ستمبر 2026', 'September 10, 2026': '10 ستمبر 2026', 'September 3, 2026': '3 ستمبر 2026', 'August 27, 2026': '27 اگست 2026',
    '5 Benefits of a Restaurant POS System': 'ریسٹورنٹ POS سسٹم کے 5 فوائد',
    'See how a restaurant POS speeds up billing, reduces errors and gives owners clear daily reports.': 'دیکھیں کہ ریسٹورنٹ POS کس طرح بلنگ تیز کرتا ہے، غلطیاں کم کرتا ہے اور مالک کو روزانہ کی واضح رپورٹس دیتا ہے۔',
    'Running a restaurant on paper slips and calculators slows service and hides losses. A modern POS connects orders, billing and stock in one place.': 'کاغذی پرچیوں اور کیلکولیٹر پر ریسٹورنٹ چلانے سے سروس سست ہوتی ہے اور نقصان چھپا رہتا ہے۔ جدید POS آرڈرز، بلنگ اور اسٹاک کو ایک جگہ جوڑ دیتا ہے۔',
    'Key benefits': 'اہم فوائد', 'Faster order taking and billing at counter and tables': 'کاؤنٹر اور ٹیبلز پر آرڈر لینا اور بلنگ تیز',
    'Orders reach the kitchen instantly with fewer mistakes': 'آرڈر کم غلطیوں کے ساتھ فوراً کچن تک پہنچتا ہے',
    'Live inventory so ingredients never run out unexpectedly': 'لائیو اسٹاک تاکہ اجزاء اچانک ختم نہ ہوں',
    'Daily sales, expense and profit reports in seconds': 'روزانہ کی سیلز، خرچ اور منافع کی رپورٹ لمحوں میں',
    'Customer records for repeat orders and offers': 'دوبارہ آرڈرز اور آفرز کے لیے کسٹمر ریکارڈ',
    'How to get started': 'آغاز کیسے کریں',
    'List your menu, tables and staff roles, then choose a system that can grow with your branches. A custom POS lets you add delivery or online orders later.': 'اپنا مینو، ٹیبلز اور عملے کے کردار لکھیں، پھر ایسا سسٹم چنیں جو آپ کی برانچوں کے ساتھ بڑھ سکے۔ حسبِ ضرورت POS میں بعد میں ڈیلیوری یا آن لائن آرڈرز بھی شامل ہو سکتے ہیں۔',
    'Inventory Management for Small Businesses': 'چھوٹے کاروبار کے لیے اسٹاک مینجمنٹ',
    'Simple stock-control habits and software features that keep small shops profitable.': 'اسٹاک کنٹرول کی آسان عادتیں اور سافٹ ویئر فیچرز جو چھوٹی دکانوں کو منافع بخش رکھتے ہیں۔',
    'Stock tied up in the wrong products costs small businesses money every month. Good inventory control fixes this without complicated processes.': 'غلط مصنوعات میں پھنسا ہوا اسٹاک چھوٹے کاروبار کو ہر مہینے نقصان دیتا ہے۔ اچھا اسٹاک کنٹرول بغیر پیچیدگی کے اسے ٹھیک کر دیتا ہے۔',
    'What good inventory control looks like': 'اچھا اسٹاک کنٹرول کیسا ہوتا ہے',
    'Every product has a code, price and minimum stock level': 'ہر پروڈکٹ کا کوڈ، قیمت اور کم از کم اسٹاک کی حد ہو',
    'Purchases and sales update stock automatically': 'خریداری اور فروخت سے اسٹاک خود بخود اپڈیٹ ہو',
    'Low-stock alerts appear before items run out': 'اسٹاک ختم ہونے سے پہلے الرٹ مل جائے',
    'Supplier history helps you negotiate better rates': 'سپلائر کی ہسٹری بہتر ریٹ طے کرنے میں مدد دیتی ہے',
    'Why software beats spreadsheets': 'سافٹ ویئر اسپریڈ شیٹ سے بہتر کیوں ہے',
    'Spreadsheets break when two people edit them and cannot raise alerts. Inventory software gives one reliable record and reports that show fast and slow moving items.': 'جب دو لوگ ایک اسپریڈ شیٹ میں تبدیلی کرتے ہیں تو وہ خراب ہو جاتی ہے اور الرٹ بھی نہیں دے سکتی۔ اسٹاک سافٹ ویئر ایک قابلِ بھروسا ریکارڈ دیتا ہے اور ایسی رپورٹس جو تیز اور سست بکنے والی اشیاء دکھاتی ہیں۔',
    'How School ERP Simplifies Daily Administration': 'اسکول ERP روزمرہ انتظام کو کیسے آسان بناتا ہے',
    'How a School ERP brings attendance, fees, exams and parent updates into one system.': 'اسکول ERP حاضری، فیس، امتحانات اور والدین کی اطلاعات ایک نظام میں کیسے لاتا ہے۔',
    'Schools handle admissions, attendance, fees and exams every day. A School ERP brings these tasks into one secure system.': 'اسکولوں میں روزانہ داخلے، حاضری، فیس اور امتحانات کا کام ہوتا ہے۔ اسکول ERP ان سب کو ایک محفوظ نظام میں لے آتا ہے۔',
    'What a School ERP covers': 'اسکول ERP میں کیا کچھ شامل ہے',
    'Student and teacher records with class and subject setup': 'طلبہ اور اساتذہ کا ریکارڈ، جماعتوں اور مضامین کی ترتیب کے ساتھ',
    'Daily attendance and instant absence reports': 'روزانہ حاضری اور غیر حاضری کی فوری رپورٹس',
    'Fee vouchers, payments and defaulter lists': 'فیس واؤچرز، ادائیگیاں اور نادہندگان کی فہرست',
    'Exam schedules, marks entry and printable results': 'امتحانی شیڈول، نمبروں کا اندراج اور پرنٹ ہونے والے نتائج',
    'Parent access to progress and fee status': 'والدین کے لیے کارکردگی اور فیس کی صورتحال تک رسائی',
    'The result': 'نتیجہ',
    'Administrators spend less time on paperwork, teachers focus on teaching and parents stay informed.': 'انتظامیہ کاغذی کارروائی پر کم وقت لگاتی ہے، اساتذہ پڑھانے پر توجہ دیتے ہیں اور والدین باخبر رہتے ہیں۔',
    'ERP vs Traditional Management: What Changes?': 'ERP بمقابلہ روایتی مینجمنٹ: کیا بدلتا ہے؟',
    'A clear comparison of register-based management and a connected ERP system.': 'رجسٹر پر مبنی مینجمنٹ اور جڑے ہوئے ERP سسٹم کا واضح موازنہ۔',
    'Many businesses still run on registers and separate spreadsheets. An ERP replaces them with one connected system.': 'کئی کاروبار آج بھی رجسٹروں اور الگ الگ اسپریڈ شیٹس پر چلتے ہیں۔ ERP ان کی جگہ ایک جڑا ہوا نظام دیتا ہے۔',
    'Traditional approach': 'روایتی طریقہ', 'Data stored in many files and notebooks': 'ڈیٹا کئی فائلوں اور کاپیوں میں بکھرا ہوا',
    'Reports prepared manually at month end': 'رپورٹس مہینے کے آخر میں ہاتھ سے تیار',
    'Errors found late and hard to trace': 'غلطیاں دیر سے پکڑی جاتی ہیں اور ان کا سراغ مشکل',
    'ERP approach': 'ERP کا طریقہ', 'One database shared by sales, purchase, stock and accounts': 'سیلز، خریداری، اسٹاک اور اکاؤنٹس کا ایک ہی مشترکہ ڈیٹا بیس',
    'Real-time dashboards and reports': 'ریئل ٹائم ڈیش بورڈز اور رپورٹس', 'User roles and an activity trail for control': 'کنٹرول کے لیے صارف کے کردار اور سرگرمی کا ریکارڈ',
    'The switch takes planning, but most businesses recover the effort through saved time and fewer mistakes.': 'تبدیلی میں منصوبہ بندی لگتی ہے، لیکن زیادہ تر کاروبار بچے ہوئے وقت اور کم غلطیوں سے یہ محنت پوری کر لیتے ہیں۔',
    'Custom Software Automation: Do More With Less': 'حسبِ ضرورت سافٹ ویئر آٹومیشن: کم میں زیادہ کام',
    'Which repetitive business tasks to automate and why custom software fits best.': 'کون سے بار بار ہونے والے کاروباری کام آٹومیٹ کریں اور حسبِ ضرورت سافٹ ویئر کیوں بہتر ہے۔',
    'Repetitive tasks such as invoicing, stock updates and report sending can run automatically with custom software.': 'انوائسنگ، اسٹاک اپڈیٹ اور رپورٹ بھیجنے جیسے بار بار ہونے والے کام حسبِ ضرورت سافٹ ویئر سے خود بخود ہو سکتے ہیں۔',
    'Tasks worth automating': 'جو کام آٹومیٹ کرنے کے قابل ہیں', 'Invoice and receipt generation': 'انوائس اور رسید کی تیاری',
    'Low-stock and payment reminders': 'کم اسٹاک اور ادائیگی کی یاد دہانیاں', 'Daily and monthly report delivery': 'روزانہ اور ماہانہ رپورٹس کی ترسیل',
    'Data sync between your POS, website and mobile app': 'آپ کے POS، ویب سائٹ اور موبائل ایپ کے درمیان ڈیٹا کی مطابقت', 'Why custom?': 'حسبِ ضرورت کیوں؟',
    'Ready-made tools force you to adapt your process. Custom software is built around the way your business already works, so adoption is smooth and results are quick.': 'تیار شدہ ٹولز آپ کو اپنا طریقہ بدلنے پر مجبور کرتے ہیں۔ حسبِ ضرورت سافٹ ویئر آپ کے موجودہ طریقۂ کار کے مطابق بنتا ہے، اس لیے اپنانا آسان اور نتائج جلد ملتے ہیں۔',
    'Photo for the article 5 Benefits of a Restaurant POS System': 'مضمون کی تصویر: ریسٹورنٹ POS سسٹم کے 5 فوائد',
    'Photo for the article Inventory Management for Small Businesses': 'مضمون کی تصویر: چھوٹے کاروبار کے لیے اسٹاک مینجمنٹ',
    'Photo for the article How School ERP Simplifies Daily Administration': 'مضمون کی تصویر: اسکول ERP روزمرہ انتظام کو کیسے آسان بناتا ہے',
    'Photo for the article ERP vs Traditional Management: What Changes?': 'مضمون کی تصویر: ERP بمقابلہ روایتی مینجمنٹ',
    'Photo for the article Custom Software Automation: Do More With Less': 'مضمون کی تصویر: حسبِ ضرورت سافٹ ویئر آٹومیشن',

    /* contact */
    'Tell us about your project and we will get back to you.': 'ہمیں اپنے پروجیکٹ کے بارے میں بتائیں، ہم آپ سے رابطہ کریں گے۔',
    'Contact TRENOvaCodes for ERP, POS, School ERP, custom software or mobile app development.': 'ERP، POS، اسکول ERP، حسبِ ضرورت سافٹ ویئر یا موبائل ایپ ڈویلپمنٹ کے لیے ٹرینووا کوڈز سے رابطہ کریں۔',
    'TRENOvaCodes location on Google Maps': 'گوگل میپس پر ٹرینووا کوڈز کا مقام', 'Visit Us': 'ہم سے ملیں', 'Email': 'ای میل', 'Phone': 'فون', 'Get Directions': 'راستہ معلوم کریں',
    'Name': 'نام', 'Your full name': 'آپ کا پورا نام', 'Please enter your name.': 'براہِ کرم اپنا نام درج کریں۔',
    'Please enter a valid email address.': 'براہِ کرم درست ای میل پتہ درج کریں۔', 'Please enter a valid phone number.': 'براہِ کرم درست فون نمبر درج کریں۔',
    'Company': 'کمپنی', 'Company name (optional)': 'کمپنی کا نام (اختیاری)', 'Service': 'خدمت', 'Select a service': 'خدمت منتخب کریں',
    'Please choose a service.': 'براہِ کرم کوئی خدمت منتخب کریں۔', 'Message': 'پیغام', 'Tell us about your project': 'ہمیں اپنے پروجیکٹ کے بارے میں بتائیں',
    'Please write a short message.': 'براہِ کرم مختصر پیغام لکھیں۔', 'Send Message': 'پیغام بھیجیں', 'Thank you! Your message has been submitted.': 'شکریہ! آپ کا پیغام موصول ہو گیا ہے۔',

    /* widgets */
    'Business overview': 'کاروبار کا جائزہ', 'Sales': 'سیلز', 'This week': 'اس ہفتے', 'Live': 'لائیو', 'Trending': 'مقبول', 'Popular topics': 'مقبول موضوعات', 'New every week': 'ہر ہفتے نیا',
    'Low stock': 'کم اسٹاک', 'Auto invoices': 'خودکار انوائسز', 'POS online': 'POS آن لائن', 'Tables in use': 'استعمال میں ٹیبلز', 'Retail stock': 'ریٹیل اسٹاک',
    'ERP · POS · Mobile': 'ERP · POS · موبائل',
    'Read the latest TRENOvaCodes article on ERP, POS and software for business.': 'کاروبار کے لیے ERP، POS اور سافٹ ویئر پر ٹرینووا کوڈز کا تازہ مضمون پڑھیں۔',
    'Restocked': 'اسٹاک پورا ہوا', 'Sold': 'فروخت', 'Retail': 'ریٹیل', 'Bakery POS': 'بیکری POS', 'Inventory ERP': 'اسٹاک ERP'
  };

  /* ---------- internals ---------- */
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1 };
  var ATTRS = ['placeholder', 'aria-label', 'alt', 'title'];
  var busy = false;

  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }

  function lookup(en) {
    if (UR[en]) return UR[en];
    var left = en.match(/^(\d+) left$/);
    if (left) return left[1] + ' باقی';
    /* composite strings such as "By TRENOvaCodes Team · date · category" */
    if (en.indexOf(' · ') > -1) {
      var parts = en.split(/\s*·\s*/), out = [], hit = false;
      for (var i = 0; i < parts.length; i++) {
        var t = UR[parts[i]];
        if (t) hit = true;
        out.push(t || parts[i]);
      }
      if (hit) return out.join(' · ');
    }
    return null;
  }

  function textNode(n) {
    if (n.__en === undefined) {
      var s = norm(n.nodeValue);
      if (!s) return;
      n.__en = n.nodeValue;
      n.__key = s;
    } else if (norm(n.nodeValue) !== (n.__lastSet !== undefined ? norm(n.__lastSet) : n.__key)) {
      /* text changed by the site script: treat as new English text */
      n.__en = n.nodeValue;
      n.__key = norm(n.nodeValue);
    }
    var target;
    if (lang === 'ur') {
      var u = lookup(n.__key);
      if (!u) return;
      var lead = n.__en.match(/^\s*/)[0], trail = n.__en.match(/\s*$/)[0];
      target = lead + u + trail;
    } else {
      target = n.__en;
    }
    if (n.nodeValue !== target) { n.__lastSet = target; n.nodeValue = target; }
  }

  function walk(node) {
    if (node.nodeType === 3) { textNode(node); return; }
    if (node.nodeType !== 1 || SKIP[node.tagName] || node.hasAttribute('data-no-i18n')) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (node.hasAttribute(a)) {
        var store = '__en_' + a;
        if (node[store] === undefined) node[store] = node.getAttribute(a);
        var en = norm(node[store]), val = lang === 'ur' ? lookup(en) : null;
        node.setAttribute(a, val || node[store]);
      }
    }
    for (var c = node.firstChild; c; c = c.nextSibling) walk(c);
  }

  function translateHead() {
    var t = document.querySelector('title');
    if (t) {
      if (t.__en === undefined) t.__en = t.textContent;
      var key = norm(t.__en);
      /* dynamic titles on detail pages: "<title> | TRENOvaCodes Blog" */
      var u = lang === 'ur' ? lookup(key) : null;
      if (!u && lang === 'ur') {
        var m = key.match(/^(.*) \| TRENOvaCodes (Blog|Services)$/);
        if (m && UR[m[1]]) u = UR[m[1]] + ' | ٹرینووا کوڈز';
      }
      t.textContent = u || t.__en;
    }
    var d = document.querySelector('meta[name=description]');
    if (d) {
      if (d.__en === undefined) d.__en = d.getAttribute('content');
      d.setAttribute('content', (lang === 'ur' && lookup(norm(d.__en))) || d.__en);
    }
  }

  function swapBootstrap() {
    var link = document.querySelector('link[href*="bootstrap"][rel=stylesheet]');
    if (!link) return;
    var want = lang === 'ur' ? RTL_CSS : LTR_CSS;
    var href = link.getAttribute('href');
    var next = href.replace(/bootstrap(\.rtl)?\.min\.css/, want);
    if (next !== href) { link.removeAttribute('integrity'); link.setAttribute('href', next); }
  }

  function setDir() {
    root.setAttribute('lang', lang === 'ur' ? 'ur' : 'en');
    root.setAttribute('dir', lang === 'ur' ? 'rtl' : 'ltr');
  }

  function run() {
    busy = true;
    walk(document.body);
    translateHead();
    busy = false;
  }

  /* early: direction + stylesheet before first paint */
  setDir();
  if (lang === 'ur') swapBootstrap();

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('langToggle');
    if (btn) {
      btn.addEventListener('click', function () {
        lang = lang === 'ur' ? 'en' : 'ur';
        try { localStorage.setItem('tc-lang', lang); } catch (e) { /* ignore */ }
        setDir(); swapBootstrap(); run();
        if (window.ScrollTrigger) setTimeout(function () { ScrollTrigger.refresh(); }, 300);
      });
    }
    run();
    window.addEventListener('load', run);

    /* text added later by site scripts (blog list, service pages, POS demo) */
    var timer;
    new MutationObserver(function () {
      if (busy) return;
      clearTimeout(timer);
      timer = setTimeout(run, 30);
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  });
})();
