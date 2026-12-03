(() => {
  const messages = {
    en: { title: 'Your privacy, your choice', body: 'We use no analytics or advertising cookies. This site stores your language and this choice in your browser. Optional web fonts contact Google only if you allow them.', yes: 'Allow web fonts', no: 'System fonts only', change: 'Cookie settings' },
    de: { title: 'Deine Privatsphäre, deine Wahl', body: 'Wir verwenden keine Analyse- oder Werbe-Cookies. Sprache und diese Auswahl werden lokal gespeichert. Optionale Webfonts kontaktieren Google nur mit deiner Zustimmung.', yes: 'Webfonts erlauben', no: 'Nur Systemschriften', change: 'Cookie-Einstellungen' },
    tr: { title: 'Gizliliğin, senin seçimin', body: 'Analiz veya reklam çerezi kullanmıyoruz. Dil ve tercihin tarayıcında saklanır. İsteğe bağlı web yazı tipleri yalnızca izninle Google’a bağlanır.', yes: 'Web yazı tiplerine izin ver', no: 'Yalnızca sistem yazı tipleri', change: 'Çerez ayarları' },
    zh: { title: '隐私由你选择', body: '我们不使用分析或广告 Cookie。语言和此选择保存在浏览器中。只有在你允许时，网站才会联系 Google 加载可选网页字体。', yes: '允许网页字体', no: '仅使用系统字体', change: 'Cookie 设置' },
    ar: { title: 'خصوصيتك، اختيارك', body: 'لا نستخدم ملفات تعريف ارتباط للتحليلات أو الإعلانات. تُحفظ اللغة وهذا الاختيار في متصفحك. لا يتصل الموقع بـ Google لتحميل الخطوط الاختيارية إلا بإذنك.', yes: 'السماح بخطوط الويب', no: 'خطوط النظام فقط', change: 'إعدادات ملفات الارتباط' },
    morse: { title: ' -.-- --- ..- .-. / .--. .-. .. ...- .- -.-. -.-- / -.-- --- ..- .-. / -.-. .... --- .. -.-. .', body: ' -. --- / .- -. .- .-.. -.-- - .. -.-. ... / --- .-. / .- -.. ... .-.-.- / .-- . -... / ..-. --- -. - ... / --- -. .-.. -.-- / .- ..-. - . .-. / -.-- --- ..- .-. / --- -.- .- -.-- .-.-.-', yes: '.- .-.. .-.. --- .-- / .-- . -... / ..-. --- -. - ...', no: '... -.-- ... - . -- / ..-. --- -. - ... / --- -. .-.. -.--', change: ' -.-. --- --- -.- .. . / ... . - - .. -. --. ...' }
  };
  const key = 'donyermisin-privacy-v1';
  const expiry = 180 * 24 * 60 * 60 * 1000;
  const fontUrl = 'https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&family=Noto+Sans+SC:wght@400;500;600;700;800&family=Noto+Sans+Arabic:wght@400;500;600;700;800&display=swap';
  let panel;
  const language = () => document.documentElement.lang === 'morse' ? 'morse' : (document.getElementById('language')?.value || document.documentElement.lang || 'en').slice(0,2);
  function font(allowed) {
    document.getElementById('optional-web-fonts')?.remove();
    if (allowed) { const l = document.createElement('link'); l.id = 'optional-web-fonts'; l.rel = 'stylesheet'; l.href = fontUrl; document.head.append(l); }
  }
  function stored() { try { const x = JSON.parse(localStorage.getItem(key)); if (x && x.expires > Date.now()) return x; localStorage.removeItem(key); } catch {} return null; }
  function save(allowed) { try { localStorage.setItem(key, JSON.stringify({ fonts: allowed, expires: Date.now()+expiry })); } catch {} font(allowed); panel.hidden = true; }
  function render() {
    const t = messages[language()] || messages.en;
    panel.innerHTML = `<div class="consent-copy"><strong>${t.title}</strong><p>${t.body}</p></div><div class="consent-actions"><button type="button" data-allow="true">${t.yes}</button><button type="button" data-allow="false">${t.no}</button></div>`;
    panel.hidden = false;
    panel.querySelectorAll('button').forEach(b => b.onclick = () => save(b.dataset.allow === 'true'));
  }
  function open() { render(); }
  document.addEventListener('DOMContentLoaded', () => {
    panel = document.createElement('aside'); panel.className = 'consent-panel'; panel.setAttribute('aria-label','Privacy choices'); panel.setAttribute('role','region'); panel.hidden = true; document.body.append(panel);
    const choice = stored(); if (choice) font(choice.fonts); else render();
    document.querySelectorAll('[data-cookie-settings]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); open(); }));
    window.addEventListener('site-language-change', render);
  });
})();
