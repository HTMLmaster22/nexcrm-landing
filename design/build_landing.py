#!/usr/bin/env python3
"""Landing v3: real product screens instead of mock-ups, calmer page, new mark. Usage: build_landing.py SRC OUT"""
import re, sys
src, out = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf-8').read()

def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, f'expected {count} of {old[:70]!r}, found {n}'
    s = s.replace(old, new)

def cut(start, end, new=''):
    """replace from the first `start` up to (not including) the next `end`"""
    global s
    a = s.index(start); b = s.index(end, a)
    s = s[:a] + new + s[b:]

def div_block_end(html, a):
    """index just past the </div> that closes the <div> starting at a"""
    depth, i = 0, a
    for m in re.finditer(r'<div\b|</div>', html[a:]):
        depth += 1 if m.group(0) != '</div>' else -1
        if depth == 0:
            return a + m.end()
    raise AssertionError('unbalanced div')

MARK = '<svg viewBox="0 0 512 512" aria-hidden="true"><g transform="translate(256 256) scale(1.25) translate(-256 -256)"><polyline points="170,362 170,150 342,362 342,248" fill="none" stroke="#fff" stroke-width="54" stroke-linejoin="round" stroke-linecap="round"/><circle cx="342" cy="156" r="31" fill="#fff" fill-opacity=".7"/></g></svg>'

# ── 1. Header ──
rep('<div class="nav-logo-icon">N</div>', '<div class="nav-logo-icon">' + MARK + '</div>')
s = s.replace('🇸🇦 عربي', 'عربي').replace('🇬🇧 English', 'English')

# ── 2. Hero: no badge, no stat boxes; one plain line of facts ──
cut('  <div class="hero-pill">', '  <h1 id="hero-h1">')
a = s.index('  <div class="hero-nums">'); b = div_block_end(s, s.index('<div class="hero-nums">', a))
s = s[:a] + '  <p class="hero-facts" id="hero-facts">14-day free trial, no card needed. Arabic and English.</p>\n' + s[b:]

# ── 3. Product tour replaces the scripted mock demo ──
def shot(name, alt_id, alt, w=2000, h=1250, lazy=True, cls=''):
    return (f'<img {"class=" + chr(34) + cls + chr(34) + " " if cls else ""}src="shot-{name}-en.webp" data-src-en="shot-{name}-en.webp" data-src-ar="shot-{name}-ar.webp" '
            f'width="{w}" height="{h}" alt="{alt}" data-alt-id="{alt_id}"{" loading=" + chr(34) + "lazy" + chr(34) if lazy else " fetchpriority=" + chr(34) + "high" + chr(34)} decoding="async"/>')
tour = f'''<!-- PRODUCT TOUR: real screens, sample data -->
<section class="tour-section" id="product">
  <div class="tour-inner">
    <div class="tour-tabs" role="tablist" aria-label="Product screens">
      <button type="button" class="tour-tab on" role="tab" aria-selected="true" data-tour="1" id="tour-t1">Dashboard</button>
      <button type="button" class="tour-tab" role="tab" aria-selected="false" data-tour="2" id="tour-t2">Leads</button>
      <button type="button" class="tour-tab" role="tab" aria-selected="false" data-tour="3" id="tour-t3">Pipeline</button>
      <button type="button" class="tour-tab" role="tab" aria-selected="false" data-tour="4" id="tour-t4">On your phone</button>
    </div>
    <div class="tour-panel" data-panel="1">
      <div class="tour-frame">{shot('dashboard', 'tour-a1', 'NexCRM dashboard: totals, leads by stage, monthly performance and lead sources', lazy=False)}</div>
      <p class="tour-cap" id="tour-c1">Dashboard. Today's numbers, every lead by stage, and who hasn't been contacted yet.</p>
    </div>
    <div class="tour-panel" data-panel="2" hidden>
      <div class="tour-frame">{shot('leads', 'tour-a2', 'NexCRM leads list with phone, source, status, value and owner for each lead')}</div>
      <p class="tour-cap" id="tour-c2">Leads. Every enquiry with its source, owner and value. One tap opens WhatsApp.</p>
    </div>
    <div class="tour-panel" data-panel="3" hidden>
      <div class="tour-frame">{shot('pipeline', 'tour-a3', 'NexCRM sales pipeline board with a column for each stage and its total value')}</div>
      <p class="tour-cap" id="tour-c3">Pipeline. Move a deal from New to Converted and see the value sitting in each stage.</p>
    </div>
    <div class="tour-panel" data-panel="4" hidden>
      <div class="tour-phones">
        <div class="tour-phone">{shot('dashboard-phone', 'tour-a4', 'NexCRM dashboard on a phone', 780, 1600)}</div>
        <div class="tour-phone">{shot('pipeline-phone', 'tour-a5', 'NexCRM pipeline on a phone', 780, 1600)}</div>
      </div>
      <p class="tour-cap" id="tour-c4">On your phone. The same account, installed like an app on iPhone and Android.</p>
    </div>
    <p class="tour-note" id="tour-note">Real NexCRM screens. The names and numbers are sample data.</p>
  </div>
</section>

'''
cut('<!-- ANIMATED DEMO -->', '<!-- STORY / PAIN -->', tour)
cut('// ── ANIMATED DEMO ENGINE ──', '// ── SCROLL REVEAL ──', '''// ── PRODUCT TOUR ──
document.querySelectorAll('.tour-tab').forEach(function (tab) {
  tab.addEventListener('click', function () {
    var n = tab.getAttribute('data-tour');
    document.querySelectorAll('.tour-tab').forEach(function (t) { var on = t === tab; t.classList.toggle('on', on); t.setAttribute('aria-selected', on ? 'true' : 'false'); });
    document.querySelectorAll('.tour-panel').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== n; });
    try { if (window.gtag) gtag('event', 'view_product_screen', { screen: n }); } catch (e) {}
  });
});
function nxShots(l) { document.querySelectorAll('img[data-src-en]').forEach(function (i) { var u = i.getAttribute('data-src-' + l); if (u && i.getAttribute('src') !== u) i.setAttribute('src', u); }); }
''')
rep("  const t = T[lang];\n  Object.keys(t).forEach(id=>{\n    const el = document.getElementById(id);\n    if(el) el.innerHTML = t[id];\n  });\n}",
    "  const t = T[lang];\n  Object.keys(t).forEach(id=>{\n    const el = document.getElementById(id);\n    if(el) el.innerHTML = t[id];\n  });\n  try { nxShots(lang); } catch (e) {}\n}")

# ── 4. Pain section: these are not steps, so no 01/02/03; drop the count-up numbers ──
s, n = re.subn(r'\n\s*<div class="pain-num">\d+</div>', '', s); assert n == 3, n
a = s.index('<div class="stats-band'); b = div_block_end(s, a)
s = s[:a].rstrip() + '\n' + s[b:].lstrip('\n')

# ── 5. Feature cards: no badge under each one ──
s, n = re.subn(r'\n\s*<span class="feat-tag"[^>]*>.*?</span>', '', s); assert n >= 8, n

# ── 6. "For every business" block: a real phone screen instead of a drawn card ──
a = s.index('<div class="dealer-card">'); b = div_block_end(s, a)
s = s[:a] + '<div class="tour-phone tour-phone-solo">' + shot('dashboard-phone', 'deal-a1', 'NexCRM on a phone: totals, leads by stage and follow-ups', 780, 1600) + '</div>' + s[b:]

# ── 7. Copy for the new pieces (same mechanism as the rest of the page) ──
rep('function toggleLang(){', '''Object.assign(T.en, {
  'hero-facts': '14-day free trial, no card needed. Arabic and English.',
  'tour-t1': 'Dashboard', 'tour-t2': 'Leads', 'tour-t3': 'Pipeline', 'tour-t4': 'On your phone',
  'tour-c1': "Dashboard. Today's numbers, every lead by stage, and who hasn't been contacted yet.",
  'tour-c2': 'Leads. Every enquiry with its source, owner and value. One tap opens WhatsApp.',
  'tour-c3': 'Pipeline. Move a deal from New to Converted and see the value sitting in each stage.',
  'tour-c4': 'On your phone. The same account, installed like an app on iPhone and Android.',
  'tour-note': 'Real NexCRM screens. The names and numbers are sample data.'
});
Object.assign(T.ar, {
  'hero-facts': 'تجربة مجانية 14 يوماً بدون بطاقة. بالعربية والإنجليزية.',
  'tour-t1': 'لوحة التحكم', 'tour-t2': 'العملاء', 'tour-t3': 'خط المبيعات', 'tour-t4': 'على جوالك',
  'tour-c1': 'لوحة التحكم. أرقام اليوم، كل العملاء حسب المرحلة، ومن لم يتم التواصل معه بعد.',
  'tour-c2': 'العملاء. كل استفسار مع مصدره ومسؤوله وقيمته. ضغطة واحدة تفتح واتساب.',
  'tour-c3': 'خط المبيعات. انقل الصفقة من «جديد» إلى «تم التحويل» وشاهد قيمة كل مرحلة.',
  'tour-c4': 'على جوالك. نفس الحساب، يُثبَّت كتطبيق على آيفون وأندرويد.',
  'tour-note': 'شاشات حقيقية من NexCRM. الأسماء والأرقام بيانات تجريبية.'
});
function toggleLang(){''')
for k in ("'hero-badge':'🇸🇦 Built for Saudi Business',", "'hero-badge':'🇸🇦 مبني للأعمال السعودية',"):
    assert k in s; s = s.replace(k, '')

# ── 8. Styles ──
css = '''
/* ═══ v3: real screens, calmer page ═══ */
.reveal, .reveal.in { opacity:1 !important; transform:none !important; transition:none !important; }
.hero { min-height:0; padding:132px 24px 44px; }
.hero h1, .hero-story, .hero-btns { animation:none !important; }
.hero h1 em { background:none; -webkit-background-clip:border-box; background-clip:border-box; -webkit-text-fill-color:currentColor; color:#7fb0ff; }
.hero-lines { display:none; }
.hero-facts { margin-top:18px; font-size:14px; color:var(--text2); position:relative; }
.nav-logo-icon { overflow:hidden; background:#2563eb !important; box-shadow:none !important; }
.nav-logo-icon svg { width:100%; height:100%; display:block; }
.nav-logo-text { font-weight:700; }
.tour-section { padding:8px 24px 84px; position:relative; }
.tour-inner { max-width:1120px; margin:0 auto; }
.tour-tabs { display:flex; justify-content:center; gap:6px; flex-wrap:wrap; margin-bottom:18px; }
.tour-tab { font-family:inherit; font-size:14px; font-weight:500; color:var(--text2); background:transparent; border:1px solid transparent; border-radius:99px; padding:8px 16px; cursor:pointer; }
.tour-tab:hover { color:#fff; }
.tour-tab.on { color:#fff; background:rgba(255,255,255,0.08); border-color:rgba(255,255,255,0.14); }
.tour-tab:focus-visible { outline:2px solid #7fb0ff; outline-offset:2px; }
.tour-frame { border-radius:14px; overflow:hidden; border:1px solid rgba(255,255,255,0.14); background:#f5f7fa; box-shadow:0 30px 80px rgba(0,0,0,0.45); }
.tour-frame img { display:block; width:100%; height:auto; }
.tour-phones { display:flex; justify-content:center; gap:28px; flex-wrap:wrap; }
.tour-phone { width:min(280px,42vw); border-radius:30px; overflow:hidden; border:6px solid #1b2438; background:#f5f7fa; box-shadow:0 24px 60px rgba(0,0,0,0.45); }
.tour-phone img { display:block; width:100%; height:auto; }
.tour-phone-solo { margin:0 auto; width:min(300px,78vw); }
.tour-cap { text-align:center; font-size:15px; color:var(--text2); margin:18px auto 0; max-width:640px; line-height:1.6; }
.tour-note { text-align:center; font-size:12.5px; color:#737f96; margin-top:10px; }
.pain-card { padding-top:26px; }
.btn-main, .nav-demo, .price-card .pz-btn.primary { background:#2563eb !important; background-image:none !important; box-shadow:0 1px 2px rgba(0,0,0,0.25) !important; }
.btn-main:hover, .nav-demo:hover { background:#1d4fd8 !important; transform:none !important; }
[class*="eyebrow"] { text-transform:none !important; letter-spacing:0 !important; font-size:14px !important; font-weight:600 !important; }
@media (max-width:640px) { .hero { padding:104px 20px 32px; } .tour-section { padding:0 14px 56px; } .tour-tab { font-size:13px; padding:7px 12px; } .tour-frame { border-radius:10px; } }
'''
i = s.rindex('</style>', 0, s.index('</head>'))
s = s[:i] + css + s[i:]

# ── 9. Footer line: where it is built, stated plainly ──
rep('<p class="footer-copy">🇸🇦 Made in Saudi Arabia · © 2026 NexCRM</p>', '<p class="footer-copy" id="foot-copy">Built in Riyadh. © 2026 NexCRM</p>')
rep("  'tour-note': 'Real NexCRM screens. The names and numbers are sample data.'\n});", "  'tour-note': 'Real NexCRM screens. The names and numbers are sample data.',\n  'foot-copy': 'Built in Riyadh. © 2026 NexCRM'\n});")
rep("  'tour-note': 'شاشات حقيقية من NexCRM. الأسماء والأرقام بيانات تجريبية.'\n});", "  'tour-note': 'شاشات حقيقية من NexCRM. الأسماء والأرقام بيانات تجريبية.',\n  'foot-copy': 'صُمّم في الرياض. © 2026 NexCRM'\n});")
rep("function nxShots(l) {", "if (window.matchMedia && window.matchMedia('(max-width:640px)').matches) { var _pt = document.getElementById('tour-t4'); if (_pt) _pt.click(); }\nfunction nxShots(l) {")
s = s.replace('.pain-card { padding-top:26px; }', '.pain-card { padding-top:26px; }\n.footer-topics { margin-top:10px; opacity:.9; }\n.hero h1 { letter-spacing:-0.025em !important; }\nbody.ar .hero h1 { letter-spacing:0 !important; }\n.cta-section { background:#1f4fd6 !important; }')

open(out, 'w', encoding='utf-8').write(s)
print('ok', len(s))
