(() => {
  const messages = {
    en: { title:'Cookie choices', body:'This site sets or reads no cookies, and uses no analytics or ad tracking. Account sign-in may use separate browser storage after you choose Continue (not cookies). Your choice is not saved, so this notice returns next visit.', yes:'Accept optional cookies', no:'Reject optional cookies' },
    de: { title:'Cookie-Auswahl', body:'Diese Website setzt oder liest keine Cookies und verwendet keine Analyse- oder Werbe-Tracker. Die Konto-Anmeldung kann nach deiner Zustimmung separaten Browser-Speicher verwenden (keine Cookies). Deine Wahl wird nicht gespeichert; dieser Hinweis erscheint beim nächsten Besuch erneut.', yes:'Optionale Cookies akzeptieren', no:'Optionale Cookies ablehnen' },
    tr: { title:'Çerez tercihleri', body:'Bu site çerez ayarlamaz veya okumaz; analiz ya da reklam takibi de kullanmaz. Hesap girişi, Devam etmeyi seçtikten sonra ayrı tarayıcı depolaması kullanabilir (çerez değil). Tercihin kaydedilmez ve bildirim sonraki ziyarette yeniden görünür.', yes:'İsteğe bağlı çerezleri kabul et', no:'İsteğe bağlı çerezleri reddet' },
    zh: { title:'Cookie 选择', body:'本网站不会设置或读取 Cookie，也不使用分析或广告跟踪。你选择继续登录后，账户功能可能使用单独的浏览器存储（不是 Cookie）。你的选择不会保存；下次访问会再次显示此提示。', yes:'接受可选 Cookie', no:'拒绝可选 Cookie' },
    ar: { title:'خيارات ملفات تعريف الارتباط', body:'لا يضع هذا الموقع ملفات تعريف ارتباط ولا يقرأها، ولا يستخدم التحليلات أو التتبع الإعلاني. قد يستخدم تسجيل الدخول تخزينًا منفصلًا في المتصفح بعد اختيار المتابعة (وليس ملفات ارتباط). لا يُحفظ اختيارك وسيظهر الإشعار مجددًا في الزيارة القادمة.', yes:'قبول ملفات الارتباط الاختيارية', no:'رفض ملفات الارتباط الاختيارية' },
    morse: { title:'-.-. --- --- -.- .. . / -.-. .... --- .. -.-. . ...', body:'- .... .. ... / ... .. - . / -.-. --- -.. . / ..- ... . ... / -. --- / -.-. --- --- -.- .. . ... / -. --- .-- .-.-.- / -.-- --- ..- .-. / -.-. .... --- .. -.-. . / .. ... / -. --- - / ... .- ...- . -.. .-.-.-', yes:'.- -.-. -.-. . .--. - / --- .--. - .. --- -. .- .-.. / -.-. --- --- -.- .. . ...', no:'.-. . .--- . -.-. - / --- .--. - .. --- -. .- .-.. / -.-. --- --- -.- .. . ...' }
  };
  let panel;
  let choice = null;
  const currentLanguage = () => document.getElementById('language')?.value === 'morse' ? 'morse' : (document.getElementById('language')?.value || document.documentElement.lang || 'en').slice(0,2);
  function render() {
    const t = messages[currentLanguage()] || messages.en;
    panel.innerHTML = `<div class="consent-copy"><strong>${t.title}</strong><p>${t.body}</p></div><div class="consent-actions"><button type="button" data-choice="accept">${t.yes}</button><button type="button" data-choice="reject">${t.no}</button></div>`;
    panel.hidden = false;
    panel.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
      choice = button.dataset.choice === 'accept';
      window.siteCookieConsent = choice;
      window.dispatchEvent(new CustomEvent('site-cookie-consent-change', { detail: { allowed: choice } }));
      panel.hidden = true;
    }));
  }
  document.addEventListener('DOMContentLoaded', () => {
    window.siteCookieConsent = null;
    panel = document.createElement('aside');
    panel.className = 'consent-panel';
    panel.setAttribute('aria-label', 'Cookie choices');
    panel.setAttribute('role', 'region');
    document.body.append(panel);
    render();
    document.querySelectorAll('[data-cookie-settings]').forEach(link => link.addEventListener('click', event => { event.preventDefault(); render(); }));
    window.addEventListener('site-language-change', render);
  });
})();
