// Builds the deployed site into ./dist on every Vercel deploy.
//   /      -> Arabic page (static Arabic HTML, so Google indexes Arabic text)
//   /en/   -> English page
// index.html stays the single source you edit. The translations come from the
// T dictionary inside it, exactly as the in-page language switch applies them.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { parseHTML } from 'linkedom';
import { PAGES, renderPage, pageUrl } from './pages.mjs';

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.join(ROOT, 'dist');
const SITE = 'https://www.getnexcrm.com';
const SKIP = new Set(['dist', 'node_modules', '.git', '.github', 'build.mjs', 'package.json',
  'package-lock.json', 'vercel.json', 'README.md', '.gitignore', '.vercel', 'pages.mjs']);

const src = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

// 1. Pull the T dictionary out of the page script and evaluate it in isolation.
const start = src.indexOf('const T = {');
const end = src.indexOf('function toggleLang');
if (start < 0 || end < 0) throw new Error('Translation dictionary not found');
const ctx = {};
vm.runInNewContext(src.slice(start, end) + '\n;this.T = T;', ctx);
const T = ctx.T;
if (!T || !T.ar || !T.en) throw new Error('T.ar / T.en missing');

const META = {
  ar: {
    title: 'NexCRM | نظام CRM عربي للشركات في السعودية — واتساب وفواتير زاتكا',
    desc: 'نظام إدارة علاقات العملاء (CRM) عربي مصمم للشركات السعودية: صندوق واتساب موحّد، تقييم العملاء بالذكاء الاصطناعي، فواتير ضريبية برمز زاتكا، وسعر ثابت غير مرتبط بعدد المستخدمين. جرّبه مجاناً 14 يوماً.',
    url: SITE + '/', locale: 'ar_SA', alt: 'en_US', dir: 'rtl',
  },
  en: {
    title: 'NexCRM — The Arabic-First CRM Built for Saudi Business',
    desc: 'The Arabic-first CRM for Saudi businesses: one WhatsApp inbox, AI lead scoring, ZATCA QR VAT invoices and a flat monthly price, not per seat. Start a 14-day free trial.',
    url: SITE + '/en/', locale: 'en_US', alt: 'ar_SA', dir: 'ltr',
  },
};

const ALT_AR = {
  'tour-a1': 'لوحة تحكم NexCRM: الإجماليات، العملاء حسب المرحلة، الأداء الشهري ومصادر العملاء',
  'tour-a2': 'قائمة العملاء في NexCRM مع الجوال والمصدر والحالة والقيمة والمسؤول لكل عميل',
  'tour-a3': 'خط المبيعات في NexCRM: عمود لكل مرحلة مع إجمالي قيمتها',
  'tour-a4': 'لوحة تحكم NexCRM على الجوال',
  'tour-a5': 'خط المبيعات في NexCRM على الجوال',
  'deal-a1': 'NexCRM على الجوال: الإجماليات، العملاء حسب المرحلة والمتابعات',
};

function setAttr(doc, sel, attr, val) {
  doc.querySelectorAll(sel).forEach((el) => el.setAttribute(attr, val));
}

function build(lang) {
  const { document } = parseHTML(src);
  const m = META[lang];
  const html = document.documentElement;
  html.setAttribute('lang', lang);
  html.setAttribute('dir', m.dir);
  if (lang === 'ar') document.body.classList.add('ar'); else document.body.classList.remove('ar');

  // Same order as the runtime switch: T[lang] applied by element id.
  for (const [id, val] of Object.entries(T[lang])) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = val;
  }

  // Head: per-language title, description, canonical, hreflang, social tags.
  document.title = m.title;
  setAttr(document, 'meta[name="description"]', 'content', m.desc);
  setAttr(document, 'meta[property="og:title"], meta[name="twitter:title"]', 'content', m.title);
  setAttr(document, 'meta[property="og:description"], meta[name="twitter:description"]', 'content', m.desc);
  setAttr(document, 'meta[property="og:url"]', 'content', m.url);
  setAttr(document, 'meta[property="og:locale"]', 'content', m.locale);
  setAttr(document, 'meta[property="og:locale:alternate"]', 'content', m.alt);
  setAttr(document, 'link[rel="canonical"]', 'href', m.url);
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((l) => l.remove());
  const canon = document.querySelector('link[rel="canonical"]');
  for (const [hl, href] of [['ar', SITE + '/'], ['en', SITE + '/en/'], ['x-default', SITE + '/']]) {
    const l = document.createElement('link');
    l.setAttribute('rel', 'alternate'); l.setAttribute('hreflang', hl); l.setAttribute('href', href);
    canon.after(l);
  }
  // Product screenshots and their alt text follow the page language.
  document.querySelectorAll('img[data-src-' + lang + ']').forEach((img) => {
    img.setAttribute('src', img.getAttribute('data-src-' + lang));
    const alt = lang === 'ar' && ALT_AR[img.getAttribute('data-alt-id')];
    if (alt) img.setAttribute('alt', alt);
  });
  // Footer: links to the topic pages, so visitors and crawlers can reach them from the home page.
  const foot = document.querySelector('footer .footer-links');
  if (foot) {
    const nav = document.createElement('div');
    nav.setAttribute('class', 'footer-links footer-topics');
    nav.innerHTML = PAGES.map((p) => `<a href="${lang === 'en' ? '/en/' : '/'}${p.slug}">${p[lang].nav}</a>`).join('\n    ');
    foot.after(nav);
  }
  const flag = document.createElement('script');
  flag.textContent = `window.NX_PAGE_LANG=${JSON.stringify(lang)};`;
  document.head.prepend(flag);
  // charset must stay first in <head>
  const charset = document.querySelector('meta[charset]');
  if (charset) document.head.prepend(charset);

  let out = '<!DOCTYPE html>\n' + html.outerHTML;
  // Root-relative asset paths so /en/ resolves favicons, images, scripts.
  out = out.replace(/\b(src|href)="(?!https?:|\/|#|mailto:|tel:|data:|javascript:)([^"]+)"/g, '$1="/$2"');
  return out;
}

// 2. Copy static files, then write the two language pages.
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(ROOT)) {
  if (SKIP.has(f) || f.startsWith('.')) continue;
  const p = path.join(ROOT, f);
  if (fs.statSync(p).isFile()) fs.copyFileSync(p, path.join(OUT, f));
}
fs.writeFileSync(path.join(OUT, 'index.html'), build('ar'));
fs.mkdirSync(path.join(OUT, 'en'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'en', 'index.html'), build('en'));
for (const p of PAGES) {
  fs.writeFileSync(path.join(OUT, p.slug + '.html'), renderPage(p, 'ar'));
  fs.writeFileSync(path.join(OUT, 'en', p.slug + '.html'), renderPage(p, 'en'));
}

// 3. Sitemap with hreflang pairs.
const today = new Date().toISOString().slice(0, 10);
const pair = '\n    <xhtml:link rel="alternate" hreflang="ar" href="' + SITE + '/"/>' +
  '\n    <xhtml:link rel="alternate" hreflang="en" href="' + SITE + '/en/"/>' +
  '\n    <xhtml:link rel="alternate" hreflang="x-default" href="' + SITE + '/"/>';
const urls = [
  [SITE + '/', '1.0', pair],
  [SITE + '/en/', '0.9', pair],
  ...PAGES.flatMap((p) => {
    const alt = '\n    <xhtml:link rel="alternate" hreflang="ar" href="' + pageUrl(p.slug, 'ar') + '"/>' +
      '\n    <xhtml:link rel="alternate" hreflang="en" href="' + pageUrl(p.slug, 'en') + '"/>' +
      '\n    <xhtml:link rel="alternate" hreflang="x-default" href="' + pageUrl(p.slug, 'ar') + '"/>';
    return [[pageUrl(p.slug, 'ar'), '0.8', alt], [pageUrl(p.slug, 'en'), '0.7', alt]];
  }),
  [SITE + '/privacy', '0.3', ''],
  [SITE + '/terms', '0.3', ''],
];
fs.writeFileSync(path.join(OUT, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
  urls.map(([u, pr, alt]) => `  <url>\n    <loc>${u}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${pr}</priority>${alt}\n  </url>`).join('\n') +
  '\n</urlset>\n');

// 4. llms.txt: a plain summary for AI assistants, generated so it always lists the current pages.
fs.writeFileSync(path.join(OUT, 'llms.txt'), `# NexCRM

> NexCRM is a sales CRM for businesses in Saudi Arabia, in Arabic (right to left) and English. It collects customer enquiries from WhatsApp, ads and the website into one list, assigns each to a salesperson, and tracks it through a pipeline until the deal closes. Flat monthly price, not per user.

## Facts

- Who it is for: small and medium businesses in Saudi Arabia that sell through conversations: clinics, real estate offices, contracting, training centres, marketing agencies, showrooms, online stores.
- Main features: leads list with source and owner; sales pipeline with five stages (New, In Progress, Qualified, Converted, Unqualified) and value per stage; follow-up reminders; one-tap WhatsApp with AI-drafted replies in Arabic or English; AI lead scoring from 1 to 10; email, SMS and WhatsApp campaigns with recorded consent; simplified VAT invoices with QR code; Hijri and Gregorian dates; separate workspaces per branch or client; Excel and CSV import and export.
- E-invoicing: issues simplified VAT invoices with the ZATCA Phase 1 QR code. Phase 2 (Fatoora integration) is not available yet.
- Lead capture: website form, and Instagram, Snapchat and TikTok lead ads through Zapier or Make.
- Pricing: Starter SAR 349 per month, Pro SAR 699 per month, Agency SAR 1,199 per month. Flat price, not per user. 14-day free trial, no card needed. Optional one-time setup service: SAR 1,500.
- Platforms: web browser; installs as an app on iPhone and Android.
- Languages: Arabic and English.
- Contact: WhatsApp +966 54 833 4354. Based in Riyadh, Saudi Arabia.

## Pages

- [Home, Arabic](${SITE}/): overview, features, pricing, free trial
- [Home, English](${SITE}/en/)
${PAGES.map((p) => `- [${p.en.nav}](${pageUrl(p.slug, 'en')}): ${p.en.desc}\n- [${p.ar.nav}](${pageUrl(p.slug, 'ar')}): ${p.ar.desc}`).join('\n')}
- [Privacy](${SITE}/privacy)
- [Terms](${SITE}/terms)
`);

console.log('Built dist/: / (ar), /en/ (en), sitemap with', urls.length, 'URLs');
