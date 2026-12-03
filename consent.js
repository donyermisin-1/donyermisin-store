(() => {
  const messages = {
    en: { title:'Cookie choices', body:'The site code currently sets or reads no cookies, and uses no analytics or ad tracking. Your choice only lasts for this page visit; it is not saved in browser storage, so this notice appears again next visit.', yes:'Accept optional cookies', no:'Reject optional cookies' },
    de: { title:'Cookie-Auswahl', body:'Der Website-Code setzt oder liest derzeit keine Cookies und verwendet keine Analyse- oder Werbe-Tracker. Deine Wahl gilt nur für diesen Besuch und wird nicht im Browser gespeichert; beim nächsten Besuch erscheint dieser Hinweis erneut.', yes:'Optionale Cookies akzeptieren', no:'Optionale Cookies ablehnen' },
    tr: { title:'Çerez tercihleri', body:'Site kodu şu anda çerez ayarlamaz veya okumaz; analiz ya da reklam takibi de kullanmaz. Tercihin yalnızca bu ziyaret boyunca geçerlidir ve tarayıcıya kaydedilmez; sonraki ziyarette bu bildirim tekrar görünür.', yes:'İsteğe bağlı çerezleri kabul et', no:'İsteğe bağlı çerezleri reddet' },
    zh: { title:'Cookie 选择', body:'网站代码目前不会设置或读取 Cookie，也不使用分析或广告跟踪。你的选择只在本次访问期间有效，不会保存到浏览器；下次访问时会再次显示此提示。', yes:'接受可选 Cookie', no:'拒绝可选 Cookie' },
    ar: { title:'خيارات ملفات تعريف الارتباط', body:'لا يضع رمز الموقع حاليًا ملفات تعريف ارتباط ولا يقرأها، ولا يستخدم أدوات التحليلات أو التتبع الإعلاني. يسري اختيارك لهذه الزيارة فقط ولا يُحفظ في المتصفح، لذلك سيظهر هذا الإشعار مجددًا في الزيارة القادمة.', yes:'قبول ملفات الارتباط الاختيارية', no:'رفض ملفات الارتباط الاختيارية' },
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
