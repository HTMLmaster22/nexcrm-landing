// Topic pages: one page per thing people search for, in Arabic (/slug) and English (/en/slug).
// build.mjs renders these. Every claim here matches what the product does today.
export const SITE = 'https://www.getnexcrm.com';
const WA = 'https://wa.me/966548334354';

export const PAGES = [
  {
    slug: 'whatsapp-crm', shot: 'leads',
    en: {
      nav: 'WhatsApp CRM',
      title: 'WhatsApp CRM for Saudi Businesses | NexCRM',
      desc: 'Keep every WhatsApp enquiry on one list with an owner and a reminder. Open the chat in one tap, let AI draft the reply in Arabic or English. 14-day free trial.',
      h1: 'A CRM built around WhatsApp, where your customers already are',
      lead: 'Most customers in Saudi Arabia ask for a price on WhatsApp before they ever call. NexCRM keeps every one of those enquiries on one list with an owner, so a busy day does not turn into lost sales.',
      alt: 'NexCRM leads list: each lead with a WhatsApp number, source, status, value and owner',
      sections: [
        ['Every enquiry lands in one list', 'Leads from your website form and from your Instagram, Snapchat and TikTok lead ads arrive on their own, through Zapier or Make. Each one shows where it came from, the phone number, and who on your team is responsible for it.'],
        ['Reply in one tap', 'Open the customer\'s WhatsApp chat straight from the lead. NexCRM can draft the reply for you in Arabic or English. You read it, change what you want, and send it from your own number.'],
        ['Nobody gets forgotten', 'The dashboard lists the leads that have waited more than 24 hours, by name. Each salesperson gets reminders for the follow-ups they set.'],
        ['A shared inbox when you are ready', 'Connect a WhatsApp Business number and incoming messages appear in one inbox the whole team can answer from. We connect it with you during setup.'],
      ],
      faq: [
        ['Do I need the WhatsApp Business API to start?', 'No. You can start with the WhatsApp you use today. NexCRM opens the chat on your phone or on WhatsApp Web. Only the shared inbox needs a WhatsApp Business number, and we help you connect it.'],
        ['Does it work in Arabic?', 'Yes. The whole product runs in Arabic, right to left, or in English, and each person can switch at any time.'],
        ['Can I send WhatsApp, SMS or email campaigns?', 'Yes, to customers who agreed to receive them. NexCRM asks you to confirm consent before a campaign goes out and skips anyone who opted out.'],
      ],
    },
    ar: {
      nav: 'CRM واتساب',
      title: 'برنامج CRM واتساب للشركات السعودية | NexCRM',
      desc: 'اجمع كل استفسارات واتساب في قائمة واحدة، لكل عميل مسؤول وتذكير. افتح المحادثة بضغطة، ودَع الذكاء الاصطناعي يكتب الرد بالعربية أو الإنجليزية. تجربة مجانية 14 يوماً.',
      h1: 'نظام CRM مبني حول واتساب، حيث يتواصل عملاؤك فعلاً',
      lead: 'أغلب العملاء في السعودية يسألون عن السعر على واتساب قبل أن يتصلوا. NexCRM يضع كل استفسار في قائمة واحدة وله مسؤول محدد، حتى لا يتحول يوم مزدحم إلى مبيعات ضائعة.',
      alt: 'قائمة العملاء في NexCRM: رقم واتساب، المصدر، الحالة، القيمة والمسؤول لكل عميل',
      sections: [
        ['كل استفسار يصل إلى قائمة واحدة', 'العملاء القادمون من نموذج موقعك ومن إعلانات إنستقرام وسناب شات وتيك توك يُضافون تلقائياً عبر Zapier أو Make. يظهر مع كل عميل مصدره ورقم جواله والموظف المسؤول عنه.'],
        ['رد بضغطة واحدة', 'افتح محادثة واتساب مع العميل مباشرة من بطاقته. يستطيع NexCRM كتابة مسودة الرد بالعربية أو الإنجليزية، فتراجعها وتعدّلها ثم ترسلها من رقمك.'],
        ['لا أحد يُنسى', 'لوحة التحكم تعرض بالاسم العملاء الذين انتظروا أكثر من 24 ساعة، ويصل كل موظف مبيعات تذكير بالمتابعات التي حددها.'],
        ['صندوق وارد مشترك عندما تكون جاهزاً', 'اربط رقم واتساب للأعمال فتظهر الرسائل الواردة في صندوق واحد يرد منه الفريق كله. نربطه معك أثناء الإعداد.'],
      ],
      faq: [
        ['هل أحتاج واتساب Business API لأبدأ؟', 'لا. تبدأ بواتساب الذي تستخدمه اليوم، ويفتح NexCRM المحادثة على جوالك أو على واتساب ويب. الصندوق المشترك فقط يحتاج رقم واتساب للأعمال، ونساعدك في ربطه.'],
        ['هل يعمل بالعربية؟', 'نعم. النظام كله بالعربية من اليمين إلى اليسار أو بالإنجليزية، ويستطيع كل مستخدم التبديل في أي وقت.'],
        ['هل أستطيع إرسال حملات واتساب أو رسائل نصية أو بريد؟', 'نعم، للعملاء الذين وافقوا على استقبالها. يطلب منك NexCRM تأكيد الموافقة قبل الإرسال ويتجاوز كل من ألغى اشتراكه.'],
      ],
    },
  },
  {
    slug: 'sales-pipeline', shot: 'pipeline',
    en: {
      nav: 'Sales pipeline',
      title: 'Sales Pipeline Software in Arabic and English | NexCRM',
      desc: 'A sales pipeline board with a column for each stage and the value sitting in it. Move deals in two clicks, see who owns what. Built for Saudi sales teams.',
      h1: 'See every deal and what it is worth, stage by stage',
      lead: 'When deals live in chats and spreadsheets, nobody can say how much is about to close. The NexCRM pipeline puts every lead in a column and adds up the value of each one.',
      alt: 'NexCRM pipeline board with columns New, In Progress, Qualified, Converted and Unqualified',
      sections: [
        ['Five clear stages', 'New, In Progress, Qualified, Converted and Unqualified. Each column shows how many leads are in it and their total value in riyals, so the next step for every customer is obvious.'],
        ['Move a deal in two clicks', 'Change the stage from the card or straight from the leads list. Each card shows the customer, the company, the salesperson and the value.'],
        ['Know where the money comes from', 'The dashboard compares leads and conversions month by month, shows which source brought the most leads, and ranks the team by pipeline value.'],
      ],
      faq: [
        ['Can I bring in my current customer list?', 'Yes. Import an Excel or CSV file and NexCRM creates the leads for you. You can export your leads again at any time.'],
        ['How is pipeline value calculated?', 'It is the sum of the value you enter on each lead, shown per stage and in total.'],
        ['Does it work on a phone?', 'Yes. NexCRM opens in the browser on any phone and can be installed like an app on iPhone and Android.'],
      ],
    },
    ar: {
      nav: 'خط المبيعات',
      title: 'برنامج إدارة المبيعات وخط المبيعات بالعربية | NexCRM',
      desc: 'لوحة خط مبيعات فيها عمود لكل مرحلة مع قيمة الصفقات فيها. انقل الصفقة بضغطتين واعرف مسؤول كل عميل. مصمم لفرق المبيعات السعودية.',
      h1: 'شاهد كل صفقة وقيمتها، مرحلة بمرحلة',
      lead: 'عندما تبقى الصفقات في المحادثات وجداول الإكسل، لا أحد يعرف كم سيُغلق هذا الشهر. خط المبيعات في NexCRM يضع كل عميل في عموده ويجمع قيمة كل مرحلة.',
      alt: 'لوحة خط المبيعات في NexCRM بأعمدة: جديد، قيد المتابعة، مؤهل، تم التحويل، غير مؤهل',
      sections: [
        ['خمس مراحل واضحة', 'جديد، قيد المتابعة، مؤهل، تم التحويل، وغير مؤهل. يعرض كل عمود عدد العملاء فيه وإجمالي قيمتهم بالريال، فتتضح الخطوة التالية مع كل عميل.'],
        ['انقل الصفقة بضغطتين', 'غيّر المرحلة من البطاقة أو من قائمة العملاء مباشرة. تعرض كل بطاقة اسم العميل وشركته وموظف المبيعات والقيمة.'],
        ['اعرف من أين يأتي المال', 'لوحة التحكم تقارن العملاء والتحويلات شهراً بشهر، وتوضح أي مصدر جلب أكثر العملاء، وترتب الفريق حسب قيمة صفقاته.'],
      ],
      faq: [
        ['هل أستطيع إدخال قائمة عملائي الحالية؟', 'نعم. استورد ملف إكسل أو CSV وينشئ NexCRM العملاء لك، وتستطيع تصدير عملائك في أي وقت.'],
        ['كيف تُحسب قيمة خط المبيعات؟', 'هي مجموع القيمة التي تدخلها لكل عميل، معروضة لكل مرحلة وبالإجمالي.'],
        ['هل يعمل على الجوال؟', 'نعم. يفتح NexCRM في متصفح أي جوال ويمكن تثبيته كتطبيق على آيفون وأندرويد.'],
      ],
    },
  },
  {
    slug: 'real-estate-crm', shot: 'dashboard',
    en: {
      nav: 'Real estate CRM',
      title: 'Real Estate CRM for Saudi Arabia | NexCRM',
      desc: 'A CRM for real estate offices and brokers in Saudi Arabia: capture enquiries from Snapchat, Instagram and TikTok ads, assign them to agents and follow each buyer to the deal.',
      h1: 'A CRM for real estate offices in Saudi Arabia',
      lead: 'A property ad can bring fifty messages in one evening. NexCRM makes sure each one goes to an agent, gets a reply, and is followed until the client signs or says no.',
      alt: 'NexCRM dashboard: total leads, pipeline value, leads by stage and lead sources',
      sections: [
        ['Enquiries from your ads, assigned straight away', 'Leads from Snapchat, Instagram and TikTok lead forms and from your website arrive in NexCRM through Zapier or Make. You assign each one to an agent, who gets an email alert.'],
        ['Follow each client to the deal', 'Every buyer or tenant has a stage, an expected value, notes and reminders. The pipeline shows what each agent is working on and how much is close to closing.'],
        ['See which ad pays', 'Lead sources are counted for you, so you know whether Snapchat or Instagram is bringing the clients who actually buy.'],
        ['Made for how Saudi offices work', 'Arabic and English, Hijri and Gregorian dates side by side, and VAT invoices with a QR code for your fees.'],
      ],
      faq: [
        ['Can each branch have its own workspace?', 'Yes. Each branch or office gets its own workspace, and people only see the workspaces they were added to.'],
        ['Does NexCRM connect to property portals?', 'Not directly. Leads from portals can be imported from Excel or CSV, or sent in automatically with Zapier or Make.'],
        ['Can agents use it from their phones?', 'Yes. It opens in the phone browser and installs like an app on iPhone and Android.'],
      ],
    },
    ar: {
      nav: 'CRM للعقارات',
      title: 'برنامج CRM للعقارات والمكاتب العقارية في السعودية | NexCRM',
      desc: 'نظام CRM للمكاتب العقارية والوسطاء في السعودية: استقبل استفسارات إعلانات سناب شات وإنستقرام وتيك توك، وزّعها على المسوّقين وتابع كل عميل حتى الصفقة.',
      h1: 'نظام CRM للمكاتب العقارية في السعودية',
      lead: 'إعلان عقاري واحد قد يجلب خمسين رسالة في مساء واحد. NexCRM يضمن أن تصل كل رسالة إلى مسوّق، ويُرد عليها، وتُتابع حتى يوقّع العميل أو يعتذر.',
      alt: 'لوحة تحكم NexCRM: إجمالي العملاء، قيمة الصفقات، العملاء حسب المرحلة ومصادر العملاء',
      sections: [
        ['استفسارات إعلاناتك تُوزَّع فوراً', 'العملاء القادمون من نماذج سناب شات وإنستقرام وتيك توك ومن موقعك يصلون إلى NexCRM عبر Zapier أو Make. تسند كل عميل إلى مسوّق فيصله تنبيه بالبريد.'],
        ['تابع كل عميل حتى الصفقة', 'لكل مشترٍ أو مستأجر مرحلة وقيمة متوقعة وملاحظات وتذكيرات. يوضح خط المبيعات ما يعمل عليه كل مسوّق وكم اقترب من الإغلاق.'],
        ['اعرف أي إعلان يربح', 'مصادر العملاء تُحسب لك، فتعرف هل سناب شات أم إنستقرام يجلب العملاء الذين يشترون فعلاً.'],
        ['مصمم لطريقة عمل المكاتب السعودية', 'عربي وإنجليزي، التاريخ الهجري والميلادي جنباً إلى جنب، وفواتير ضريبية برمز QR لأتعابك.'],
      ],
      faq: [
        ['هل يمكن أن يكون لكل فرع مساحة عمل خاصة؟', 'نعم. لكل فرع أو مكتب مساحة عمل مستقلة، ولا يرى المستخدم إلا المساحات التي أُضيف إليها.'],
        ['هل يرتبط NexCRM بالمنصات العقارية؟', 'ليس مباشرة. يمكن استيراد عملاء المنصات من ملف إكسل أو CSV، أو إرسالهم تلقائياً عبر Zapier أو Make.'],
        ['هل يستخدمه المسوّقون من جوالاتهم؟', 'نعم. يفتح في متصفح الجوال ويُثبَّت كتطبيق على آيفون وأندرويد.'],
      ],
    },
  },
  {
    slug: 'small-business-crm', shot: 'dashboard',
    en: {
      nav: 'CRM for small business',
      title: 'CRM for Small and Medium Businesses in Saudi Arabia | NexCRM',
      desc: 'A simple Arabic and English CRM for small and medium businesses in Saudi Arabia: leads, pipeline, WhatsApp follow-up and VAT invoices at a flat monthly price.',
      h1: 'A simple CRM for small and medium businesses in Saudi Arabia',
      lead: 'A CRM is one place where every customer enquiry is written down, has an owner, and has a next step. NexCRM does that without a long setup project or a price per user.',
      alt: 'NexCRM dashboard for a small business: leads, pipeline value and follow-ups',
      sections: [
        ['Who it is for', 'Clinics, contracting companies, training centres, marketing agencies, showrooms, online stores and any business that sells by talking to customers.'],
        ['What you get', 'A list of every lead with its source and owner, a sales pipeline, follow-up reminders, one-tap WhatsApp with AI-drafted replies, VAT invoices with a QR code, and reports on what is working.'],
        ['One price for the whole team', 'A flat monthly price, not a price per user, with a 14-day free trial and no card needed. If you want it done for you, we set up the account, import your data and train the team.'],
      ],
      faq: [
        ['How fast can we start?', 'The same day. Request a trial and we set up your account and contact you on WhatsApp within hours.'],
        ['Is there a long-term contract?', 'No. Plans are monthly and you can cancel at any time. Paying yearly is optional.'],
        ['Does it issue ZATCA e-invoices?', 'NexCRM issues simplified VAT invoices with the Phase 1 QR code. Phase 2 integration with the Fatoora platform is not available yet.'],
      ],
    },
    ar: {
      nav: 'CRM للشركات الصغيرة',
      title: 'برنامج CRM للشركات الصغيرة والمتوسطة في السعودية | NexCRM',
      desc: 'برنامج إدارة علاقات العملاء (CRM) بالعربية والإنجليزية للشركات الصغيرة والمتوسطة في السعودية: العملاء، خط المبيعات، متابعة واتساب وفواتير ضريبية بسعر شهري ثابت.',
      h1: 'برنامج CRM بسيط للشركات الصغيرة والمتوسطة في السعودية',
      lead: 'نظام إدارة علاقات العملاء هو مكان واحد يُسجَّل فيه كل استفسار، وله مسؤول، وله خطوة تالية. NexCRM يقدم ذلك بدون مشروع إعداد طويل وبدون سعر لكل مستخدم.',
      alt: 'لوحة تحكم NexCRM لشركة صغيرة: العملاء، قيمة الصفقات والمتابعات',
      sections: [
        ['لمن هذا البرنامج', 'العيادات، شركات المقاولات، مراكز التدريب، وكالات التسويق، المعارض، المتاجر الإلكترونية، وكل نشاط يبيع عبر التواصل مع العملاء.'],
        ['ماذا تحصل عليه', 'قائمة بكل عميل مع مصدره ومسؤوله، خط مبيعات، تذكيرات متابعة، واتساب بضغطة مع ردود يكتبها الذكاء الاصطناعي، فواتير ضريبية برمز QR، وتقارير توضح ما ينجح.'],
        ['سعر واحد للفريق كله', 'سعر شهري ثابت وليس لكل مستخدم، مع تجربة مجانية 14 يوماً بدون بطاقة. وإن أردت أن نتولى الأمر، نجهز الحساب ونستورد بياناتك وندرب فريقك.'],
      ],
      faq: [
        ['متى نستطيع البدء؟', 'في نفس اليوم. اطلب التجربة فنجهز حسابك ونتواصل معك على واتساب خلال ساعات.'],
        ['هل يوجد عقد طويل؟', 'لا. الاشتراك شهري وتستطيع الإلغاء في أي وقت، والدفع السنوي اختياري.'],
        ['هل يصدر فواتير إلكترونية متوافقة مع زاتكا؟', 'يصدر NexCRM فواتير ضريبية مبسطة برمز QR للمرحلة الأولى. الربط مع منصة فاتورة للمرحلة الثانية غير متاح حالياً.'],
      ],
    },
  },
];

const UI = {
  en: { home: 'Home', pricing: 'Pricing', trial: 'Start free trial', demo: 'Book a WhatsApp demo', faq: 'Common questions', more: 'More about NexCRM', other: 'العربية',
        cta: 'Try it with your own leads', ctaSub: '14-day free trial, no card needed. We set up your account the same day.', note: 'Real NexCRM screen with sample data.',
        privacy: 'Privacy', terms: 'Terms', built: 'Built in Riyadh.' },
  ar: { home: 'الرئيسية', pricing: 'الأسعار', trial: 'ابدأ التجربة المجانية', demo: 'احجز عرضاً على واتساب', faq: 'أسئلة شائعة', more: 'المزيد عن NexCRM', other: 'English',
        cta: 'جرّبه مع عملائك', ctaSub: 'تجربة مجانية 14 يوماً بدون بطاقة. نجهز حسابك في نفس اليوم.', note: 'شاشة حقيقية من NexCRM ببيانات تجريبية.',
        privacy: 'الخصوصية', terms: 'الشروط', built: 'صُمّم في الرياض.' },
};
const MARK = '<svg viewBox="0 0 512 512" aria-hidden="true"><g transform="translate(256 256) scale(1.25) translate(-256 -256)"><polyline points="170,362 170,150 342,362 342,248" fill="none" stroke="#fff" stroke-width="54" stroke-linejoin="round" stroke-linecap="round"/><circle cx="342" cy="156" r="31" fill="#fff" fill-opacity=".7"/></g></svg>';
const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const pageUrl = (slug, lang) => SITE + (lang === 'en' ? '/en/' : '/') + slug;
const homeHref = (lang) => (lang === 'en' ? '/en/' : '/');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{background:#080c14;color:#f1f5ff;font-family:'IBM Plex Sans','IBM Plex Sans Arabic',system-ui,-apple-system,'Segoe UI',Tahoma,sans-serif;line-height:1.7;-webkit-font-smoothing:antialiased}
a{color:#7fb0ff}a:focus-visible,button:focus-visible{outline:2px solid #7fb0ff;outline-offset:2px}
.wrap{max-width:1040px;margin:0 auto;padding:0 24px}
header{border-bottom:1px solid rgba(255,255,255,.08)}
.top{display:flex;align-items:center;gap:14px;height:64px}
.brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:#fff;font-weight:700;font-size:18px;margin-inline-end:auto}
.logo{width:32px;height:32px;border-radius:9px;background:#2563eb;overflow:hidden;display:block}.logo svg{width:100%;height:100%;display:block}
.top a.link{color:#9fb0cc;text-decoration:none;font-size:14px}.top a.link:hover{color:#fff}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:#2563eb;color:#fff;text-decoration:none;font-weight:600;font-size:15px;border-radius:10px;padding:12px 20px}
.btn:hover{background:#1d4fd8}.btn.sm{padding:8px 14px;font-size:14px}
.btn.wa{background:transparent;color:#4ade80;border:1px solid rgba(74,222,128,.35)}.btn.wa:hover{background:rgba(74,222,128,.08)}
.hero{padding:64px 0 36px;max-width:780px}
h1{font-size:clamp(30px,4.6vw,46px);line-height:1.15;font-weight:700;letter-spacing:-.01em}
[dir=rtl] h1{line-height:1.35;letter-spacing:0}
.lead{font-size:18px;color:#c4cfe3;margin-top:18px;max-width:680px}
.acts{display:flex;gap:10px;flex-wrap:wrap;margin-top:26px}
.frame{border-radius:14px;overflow:hidden;border:1px solid rgba(255,255,255,.14);background:#f5f7fa;box-shadow:0 30px 80px rgba(0,0,0,.45)}
.frame img{display:block;width:100%;height:auto}
.note{font-size:12.5px;color:#737f96;margin-top:10px;text-align:center}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:36px 48px;padding:64px 0 24px}
h2{font-size:21px;font-weight:600;line-height:1.35;margin-bottom:8px}
.grid p,.faq p{color:#c4cfe3;font-size:16px}
.faq{padding:40px 0 24px;max-width:780px}.faq h2{font-size:26px;margin-bottom:18px}
.faq h3{font-size:17px;font-weight:600;margin:22px 0 6px}
.cta{margin:48px 0 0;padding:36px;border-radius:16px;background:#0f1629;border:1px solid rgba(255,255,255,.1)}
.cta h2{font-size:26px}.cta p{color:#c4cfe3;margin-top:6px}
.more{padding:48px 0 20px}.more h2{font-size:16px;color:#9fb0cc;font-weight:600;margin-bottom:10px}
.more ul{list-style:none;display:flex;flex-wrap:wrap;gap:8px 10px}
.more a{display:inline-block;text-decoration:none;color:#dbe6ff;border:1px solid rgba(255,255,255,.14);border-radius:99px;padding:7px 14px;font-size:14px}.more a:hover{border-color:#7fb0ff}
footer{border-top:1px solid rgba(255,255,255,.08);margin-top:40px;padding:22px 0 40px;color:#7c8ca8;font-size:14px}
footer .wrap{display:flex;gap:18px;flex-wrap:wrap}footer a{color:#9fb0cc;text-decoration:none}
@media(max-width:720px){.grid{grid-template-columns:1fr;gap:28px;padding:44px 0 12px}.hero{padding:40px 0 28px}.top a.link{display:none}.cta{padding:24px}}`;

export function renderPage(page, lang) {
  const c = page[lang], u = UI[lang], dir = lang === 'ar' ? 'rtl' : 'ltr';
  const url = pageUrl(page.slug, lang), home = homeHref(lang);
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': url, url, name: c.title, description: c.desc, inLanguage: lang, isPartOf: { '@id': SITE + '/#website' }, about: { '@type': 'SoftwareApplication', name: 'NexCRM', applicationCategory: 'BusinessApplication', operatingSystem: 'Web' } },
    { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'NexCRM', item: SITE + home }, { '@type': 'ListItem', position: 2, name: c.nav, item: url } ] },
    { '@type': 'FAQPage', mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ] };
  const others = PAGES.filter((p) => p.slug !== page.slug);
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${esc(c.title)}</title>
<meta name="description" content="${esc(c.desc)}"/>
<link rel="canonical" href="${url}"/>
<link rel="alternate" hreflang="ar" href="${pageUrl(page.slug, 'ar')}"/>
<link rel="alternate" hreflang="en" href="${pageUrl(page.slug, 'en')}"/>
<link rel="alternate" hreflang="x-default" href="${pageUrl(page.slug, 'ar')}"/>
<meta property="og:type" content="website"/><meta property="og:site_name" content="NexCRM"/>
<meta property="og:title" content="${esc(c.title)}"/><meta property="og:description" content="${esc(c.desc)}"/>
<meta property="og:url" content="${url}"/><meta property="og:image" content="${SITE}/og-image.jpg"/>
<meta property="og:locale" content="${lang === 'ar' ? 'ar_SA' : 'en_US'}"/><meta name="twitter:card" content="summary_large_image"/>
<link rel="icon" href="/favicon.svg" type="image/svg+xml"/><link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32"/>
<link rel="apple-touch-icon" href="/apple-touch-icon.png"/><meta name="theme-color" content="#080c14"/>
<link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap"/>
<style>${CSS}</style>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<header><div class="wrap top">
  <a class="brand" href="${home}"><span class="logo">${MARK}</span>NexCRM</a>
  <a class="link" href="${home}#pricing">${u.pricing}</a>
  <a class="link" href="${lang === 'en' ? '/' + page.slug : '/en/' + page.slug}" lang="${lang === 'en' ? 'ar' : 'en'}">${u.other}</a>
  <a class="btn sm" href="${home}#pricing">${u.trial}</a>
</div></header>
<main class="wrap">
  <div class="hero">
    <h1>${esc(c.h1)}</h1>
    <p class="lead">${esc(c.lead)}</p>
    <div class="acts"><a class="btn" href="${home}#pricing">${u.trial}</a><a class="btn wa" href="${WA}" target="_blank" rel="noopener">${u.demo}</a></div>
  </div>
  <div class="frame"><img src="/shot-${page.shot}-${lang}.webp" width="2000" height="1250" alt="${esc(c.alt)}" fetchpriority="high" decoding="async"/></div>
  <p class="note">${u.note}</p>
  <div class="grid">
${c.sections.map(([h, p]) => `    <section><h2>${esc(h)}</h2><p>${esc(p)}</p></section>`).join('\n')}
  </div>
  <div class="faq">
    <h2>${u.faq}</h2>
${c.faq.map(([q, a]) => `    <h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n')}
  </div>
  <div class="cta"><h2>${u.cta}</h2><p>${u.ctaSub}</p><div class="acts"><a class="btn" href="${home}#pricing">${u.trial}</a><a class="btn wa" href="${WA}" target="_blank" rel="noopener">${u.demo}</a></div></div>
  <nav class="more" aria-label="${u.more}"><h2>${u.more}</h2><ul>
    <li><a href="${home}">${u.home}</a></li>
${others.map((p) => `    <li><a href="${lang === 'en' ? '/en/' : '/'}${p.slug}">${esc(p[lang].nav)}</a></li>`).join('\n')}
  </ul></nav>
</main>
<footer><div class="wrap">
  <a href="${home}">NexCRM</a><a href="/privacy">${u.privacy}</a><a href="/terms">${u.terms}</a>
  <a href="${WA}" target="_blank" rel="noopener">WhatsApp</a><a href="#" data-cookie-settings>${lang === 'ar' ? 'إعدادات الكوكيز' : 'Cookie settings'}</a>
  <span>${u.built} © 2026 NexCRM</span>
</div></footer>
<script src="/consent.js" defer></script>
</body>
</html>
`;
}
