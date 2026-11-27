(() => {
'use strict';

/* =====================================================================
   EDIT HERE — PROJECTS
   Add, replace or remove videos by editing this list. One object = one card.
   - file:   path to an MP4 inside assets/videos/
   - poster: optional thumbnail image in assets/images/ (leave '' for the built-in cover)
   - wide:   true makes the card full-width (use for landscape videos)
   - clips:  rows of clip widths drawn on the cover, e.g. [[3,1],[1,2,1]]
   - tag/title/desc: text in English (en) and Arabic (ar); note (optional): small line under the description
   ===================================================================== */
const PROJECTS = [
  { file: 'assets/videos/podcast-reel.mp4', poster: 'assets/images/thumb-podcast.jpg', wide: true, clips: [[3,1.4,2.2,1],[1.2,3,1.6],[2,1,3]],
    tag:   { en: 'Podcast Intro', ar: 'مقدمة بودكاست' },
    title: { en: 'Podcast Intro — Awtad', ar: 'مقدمة بودكاست «أوتاد»' },
    desc:  { en: 'The opening intro I made for the podcast “Awtad”.', ar: 'مقدمة برنامج البودكاست «أوتاد» من تنفيذي.' },
    note:  { en: 'Full episodes aren’t shown out of respect for the program’s privacy and rights.', ar: 'لا أعرض حلقات البرنامج احتراماً لخصوصيته وحقوقه.' } },
  { file: 'assets/videos/cinematic-practice.mp4', poster: 'assets/images/thumb-cinematic.jpg', wide: true, clips: [[2,1,3,1.4],[1,2.6,1.2],[3,1.6,1]],
    tag:   { en: 'Cinematic Practice', ar: 'تمرين سينمائي' },
    title: { en: 'Cinematic Practice', ar: 'تمرين سينمائي' },
    desc:  { en: 'A practice piece made after attending content creator Joe Hattab’s course, exploring pacing, transitions and mood.', ar: 'عمل تدريبي أنجزته بعد حضور كورس صانع المحتوى جو حطاب، لاستكشاف الإيقاع والانتقالات والأجواء.' } },
  { file: 'assets/videos/medical-video.mp4', poster: 'assets/images/thumb-medical.jpg', clips: [[1.5,3,1],[3,1,2.4],[1,2,1.4,2]],
    tag:   { en: 'Medical Video', ar: 'فيديو طبي' },
    title: { en: 'Medical Video', ar: 'فيديو طبي' },
    desc:  { en: 'A clear, structured edit for a medical topic, built so the information is easy to follow.', ar: 'مونتاج واضح ومنظّم لموضوع طبي، يركّز على تقديم المعلومة بسهولة.' } },
  { file: 'assets/videos/educational-video.mp4', poster: 'assets/images/thumb-educational.jpg', clips: [[1,2.4,1.4],[2.4,1,2],[1.6,3,1]],
    tag:   { en: 'Educational Video', ar: 'فيديو تعليمي' },
    title: { en: 'Educational Video', ar: 'فيديو تعليمي' },
    desc:  { en: 'An educational talking-head edit with animated captions and graphics, from raw footage to final cut.', ar: 'مونتاج فيديو تعليمي لمتحدث أمام الكاميرا مع كابشن متحرك ورسوم، من اللقطات الخام إلى النسخة النهائية.' } }
];

/* EDIT HERE — SKILLS (s = English text, Arabic text; Arabic defaults to English) */
const s = (en, ar = en) => ({ en, ar });
const SKILLS = [
  { g: s('Video Editing', 'مونتاج الفيديو'), i: [s('Adobe Premiere Pro 2025'), s('Podcast Editing', 'مونتاج البودكاست'), s('Reels & Shorts', 'ريلز وشورتس'), s('YouTube Video Editing', 'مونتاج فيديوهات يوتيوب'), s('Talking-Head Videos', 'فيديوهات المتحدث المباشر')] },
  { g: s('Post-Production', 'ما بعد الإنتاج'), i: [s('Captions and Subtitles', 'الكابشن والترجمة'), s('B-roll Integration', 'دمج لقطات B-roll'), s('Basic Audio Editing', 'تحرير صوتي أساسي'), s('Basic Color Correction', 'تصحيح ألوان أساسي')] },
  { g: s('Motion & Design', 'الموشن والتصميم'), i: [s('Adobe After Effects (Basic Knowledge)', 'Adobe After Effects (معرفة أساسية)')] },
  { g: s('Technical Skills', 'المهارات التقنية'), i: [s('C++ (Currently Learning)', 'C++ (قيد التعلّم)'), s('MATLAB'), s('Microsoft Office'), s('ICDL Certificate', 'شهادة ICDL')] }
];

/* EDIT HERE — TEXT (every element with data-i18n="key" reads from here) */
const T = {
  en: { skip:'Skip to content', nav_home:'Home', nav_about:'About', nav_projects:'Projects', nav_skills:'Skills', nav_contact:'Contact',
    lang_btn:'العربية', lang_aria:'Switch to Arabic', theme_aria:'Switch light/dark theme', menu_aria:'Open menu', close_aria:'Close video',
    avail:'Available for remote projects', hello:"Hello, I'm", name:'Hadi Ali Alhousein', role:'Video Editor',
    desc:'I turn raw footage into clear, engaging stories — from podcast episodes to short-form social content.',
    cta1:'Explore My Work', cta2:"Let's Talk", about_h:'Thoughtful editing. Meaningful stories.',
    about_p1:"I'm Hadi, a video editor and a Telecommunications & Electronics Engineering student at the University of Damascus.",
    about_p2:'I work on podcast episodes, Reels, Shorts, and talking-head videos. My approach is to keep the message at the center, shape a clear flow, and make every cut serve the story.',
    about_p3:"Alongside creative work, I'm continuously developing my technical and programming skills.",
    st1:'Podcast episodes edited', st2:'Short-form edits delivered',
    proj_h:'Selected Projects', proj_p:'Select a project to watch it.', sk_h:'Skills',
    ct_h:'Have a project in mind?', ct_p:"I'm open to remote projects worldwide. Send a short brief with your goals and timeline, and I'll reply as soon as I can.",
    ct_btn:'Contact Me', ct_email:'Email', ct_phone:'Phone / WhatsApp', ct_wa:'WhatsApp', ct_qr:'Scan to chat on WhatsApp', top:'Back to top', play:'Play', miss:'This video is not available yet. Add the file here:',
    doc:'Hadi Ali Alhousein — Video Editor' },
  ar: { skip:'تخطَّ إلى المحتوى', nav_home:'الرئيسية', nav_about:'من أنا', nav_projects:'الأعمال', nav_skills:'المهارات', nav_contact:'تواصل',
    lang_btn:'English', lang_aria:'التبديل إلى الإنجليزية', theme_aria:'تبديل الوضع الفاتح/الداكن', menu_aria:'فتح القائمة', close_aria:'إغلاق الفيديو',
    avail:'متاح لمشاريع عن بُعد', hello:'مرحباً، أنا', name:'هادي علي الحسين', role:'محرّر فيديو',
    desc:'أحوّل اللقطات الخام إلى قصص واضحة وجذابة، من حلقات البودكاست إلى المحتوى القصير لوسائل التواصل.',
    cta1:'استعرض أعمالي', cta2:'لنتحدث', about_h:'مونتاج مدروس. قصص ذات معنى.',
    about_p1:'أنا هادي، محرّر فيديو وطالب هندسة اتصالات وإلكترونيات في جامعة دمشق.',
    about_p2:'أعمل على حلقات البودكاست والريلز والشورتس وفيديوهات المتحدث المباشر. نهجي أن تبقى الرسالة في المركز، وأن أبني تسلسلاً واضحاً، وأن يخدم كل قَطْع في المونتاج القصة.',
    about_p3:'وإلى جانب العمل الإبداعي، أواصل تطوير مهاراتي التقنية والبرمجية.',
    st1:'حلقات بودكاست تم مونتاجها', st2:'مقاطع قصيرة تم تسليمها',
    proj_h:'أعمال مختارة', proj_p:'اختر مشروعاً لمشاهدته.', sk_h:'المهارات',
    ct_h:'هل لديك مشروع في بالك؟', ct_p:'أنا متاح لمشاريع عن بُعد حول العالم. أرسل لي نبذة مختصرة عن فكرتك والمدة المطلوبة، وسأردّ عليك في أقرب وقت.',
    ct_btn:'تواصل معي', ct_email:'البريد الإلكتروني', ct_phone:'الهاتف / واتساب', ct_wa:'واتساب', ct_qr:'امسح الرمز للتحدث عبر واتساب', top:'العودة للأعلى', play:'تشغيل', miss:'هذا الفيديو غير متوفر بعد. أضف الملف في المسار:',
    doc:'هادي علي الحسين — محرّر فيديو' }
};

/* ===================== Core (no need to edit below) ===================== */
const root = document.documentElement;
const $ = (q, c = document) => c.querySelector(q);
const $$ = (q, c = document) => [...c.querySelectorAll(q)];
const store = {
  get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
};
let lang = root.lang === 'ar' ? 'ar' : 'en';

const mini = c => `<span class="tl" aria-hidden="true"><span class="rows">${c.map((r, y) => `<span class="row">${r.map((w, x) => `<b style="flex:${w}"${y === 1 && x % 2 === 0 ? ' class="ac"' : ''}></b>`).join('')}</span>`).join('')}</span><span class="ph"></span></span>`;

function render() {
  $('#grid').innerHTML = PROJECTS.map((p, i) => `
    <li class="card${p.wide ? ' wide' : ''}">
      <button class="thumb${p.poster ? '' : ' noimg'}" type="button" data-i="${i}" aria-label="${T[lang].play}: ${p.title[lang]}">
        ${p.poster ? `<img src="${p.poster}" alt="" loading="lazy" decoding="async">` : ''}${mini(p.clips)}<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>
      </button>
      <div class="meta"><span class="tag">${p.tag[lang]}</span><h3>${p.title[lang]}</h3><p>${p.desc[lang]}</p>${p.note ? `<small class="note">${p.note[lang]}</small>` : ''}</div>
    </li>`).join('');
  $('#skillList').innerHTML = SKILLS.map(g =>
    `<div class="sg"><h3>${g.g[lang]}</h3><ul>${g.i.map(x => `<li>${x[lang]}</li>`).join('')}</ul></div>`).join('');
}

function apply() {
  root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = T[lang].doc;
  $$('[data-i18n]').forEach(e => { e.textContent = T[lang][e.dataset.i18n]; });
  $$('[data-i18n-aria]').forEach(e => e.setAttribute('aria-label', T[lang][e.dataset.i18nAria]));
  render();
}

/* Language toggle (no reload, quick fade) */
$('#lang').addEventListener('click', () => {
  root.classList.add('sw');
  setTimeout(() => { lang = lang === 'en' ? 'ar' : 'en'; store.set('lang', lang); apply(); root.classList.remove('sw'); }, 160);
});

/* Theme toggle */
$('#theme').addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.classList.add('tt'); root.dataset.theme = next; store.set('theme', next);
  setTimeout(() => root.classList.remove('tt'), 450);
});

/* Mobile menu */
const menu = $('#menu'), links = $('#links');
const setMenu = open => { links.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

/* Video modal: native <dialog> + HTML5 <video>; placeholder if file is missing */
const dlg = $('#modal'), stage = $('#stage');
$('#grid').addEventListener('click', e => {
  const b = e.target.closest('.thumb'); if (!b) return;
  const p = PROJECTS[b.dataset.i];
  $('#mt').textContent = p.title[lang];
  stage.innerHTML = '';
  const v = document.createElement('video');
  v.controls = true; v.playsInline = true; v.preload = 'metadata';
  if (p.poster) v.poster = p.poster;
  v.addEventListener('error', () => {
    stage.innerHTML = `<div class="miss"><p>${T[lang].miss}</p><code>${p.file}</code></div>`;
  });
  v.src = p.file; stage.append(v);
  dlg.showModal(); v.play().catch(() => {});
});
$('#close').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener('close', () => { const v = $('video', stage); if (v) v.pause(); stage.innerHTML = ''; });

/* Section reveal */
root.classList.add('js');
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .1 });
$$('.rv').forEach(el => io.observe(el));

/* Decorative audio waveform in the hero timeline */
const wave = $('#wave');
if (wave) for (let i = 0; i < 56; i++) {
  const b = document.createElement('i');
  b.style.height = (18 + 74 * Math.abs(Math.sin(i * .7) * Math.sin(i * .21 + 1))) + '%';
  wave.append(b);
}

apply();
})();
