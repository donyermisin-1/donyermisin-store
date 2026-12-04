(() => {
  const STORAGE_KEY = 'donyermisin-cookie-choice-v1';
  const MAX_AGE = 180 * 24 * 60 * 60 * 1000;
  const messages = {
    en:{title:'Cookie choices',body:'This site does not use optional cookies or tracking right now. Your choice is saved only in this browser for 180 days so we will not ask again on refresh. This site cannot read cookies from other websites.',yes:'Accept optional cookies',no:'Reject optional cookies'},
    de:{title:'Cookie-Auswahl',body:'Diese Website verwendet derzeit keine optionalen Cookies oder Tracker. Deine Auswahl wird 180 Tage nur in diesem Browser gespeichert, damit die Abfrage beim Neuladen nicht erneut erscheint. Diese Website kann keine Cookies anderer Websites lesen.',yes:'Optionale Cookies akzeptieren',no:'Optionale Cookies ablehnen'},
    tr:{title:'Çerez tercihleri',body:'Bu site şu anda isteğe bağlı çerez veya takip aracı kullanmıyor. Seçimin yalnızca bu tarayıcıda 180 gün saklanır; sayfayı yenileyince tekrar sorulmaz. Bu site başka web sitelerinin çerezlerini okuyamaz.',yes:'İsteğe bağlı çerezleri kabul et',no:'İsteğe bağlı çerezleri reddet'},
    zh:{title:'Cookie 选择',body:'本网站目前不使用可选 Cookie 或跟踪工具。你的选择只保存在此浏览器中 180 天，刷新时不会再次询问。本网站无法读取其他网站的 Cookie。',yes:'接受可选 Cookie',no:'拒绝可选 Cookie'},
    ar:{title:'خيارات ملفات تعريف الارتباط',body:'لا يستخدم هذا الموقع حاليًا ملفات تعريف ارتباط اختيارية أو أدوات تتبع. يُحفظ اختيارك في هذا المتصفح فقط لمدة 180 يومًا حتى لا يُطلب منك مجددًا عند التحديث. لا يستطيع هذا الموقع قراءة ملفات تعريف الارتباط لمواقع أخرى.',yes:'قبول ملفات الارتباط الاختيارية',no:'رفض ملفات الارتباط الاختيارية'}
  };
  const morse = {a:'.-',b:'-...',c:'-.-.',d:'-..',e:'.',f:'..-.',g:'--.',h:'....',i:'..',j:'.---',k:'-.-',l:'.-..',m:'--',n:'-.',o:'---',p:'.--.',q:'--.-',r:'.-.',s:'...',t:'-',u:'..-',v:'...-',w:'.--',x:'-..-',y:'-.--',z:'--..','0':'-----','1':'.----','2':'..---','3':'...--','4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.','?':'..--..','.':'.-.-.-',',':'--..--'};
  const toMorse = text => Array.from(text.toLowerCase(), c => c === ' ' ? ' / ' : morse[c] || c).join('');
  let panel;
  const currentLanguage = () => document.getElementById('language')?.value === 'morse' ? 'morse' : (document.getElementById('language')?.value || document.documentElement.lang || 'en').slice(0,2);
  function copy() {
    const lang = currentLanguage();
    if (lang === 'morse') return Object.fromEntries(Object.entries(messages.en).map(([key,value]) => [key,toMorse(value)]));
    return messages[lang] || messages.en;
  }
  function saveChoice(allowed) {
    const record = { choice: allowed ? 'accepted' : 'rejected', expiresAt: Date.now() + MAX_AGE };
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(record)); } catch (_) { /* Keep this choice for the current page if storage is unavailable. */ }
    window.siteCookieConsent = allowed;
    window.dispatchEvent(new CustomEvent('site-cookie-consent-change', { detail: { allowed } }));
    panel.hidden = true;
  }
  function render(show = false) {
    const t = copy();
    panel.innerHTML = `<div class="consent-copy"><strong>${t.title}</strong><p>${t.body}</p></div><div class="consent-actions"><button type="button" data-choice="accept">${t.yes}</button><button type="button" data-choice="reject">${t.no}</button></div>`;
    if (show) panel.hidden = false;
    panel.querySelectorAll('button').forEach(button => button.addEventListener('click', () => saveChoice(button.dataset.choice === 'accept')));
  }
  document.addEventListener('DOMContentLoaded', () => {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); } catch (_) { saved = null; }
    const valid = saved && ['accepted','rejected'].includes(saved.choice) && Number(saved.expiresAt) > Date.now();
    if (!valid) { try { localStorage.removeItem(STORAGE_KEY); } catch (_) {} }
    window.siteCookieConsent = valid ? saved.choice === 'accepted' : null;
    panel = document.createElement('aside');
    panel.className = 'consent-panel';
    panel.setAttribute('aria-label', 'Cookie choices');
    panel.setAttribute('role', 'region');
    panel.hidden = valid;
    document.body.append(panel);
    render();
    document.querySelectorAll('[data-cookie-settings]').forEach(link => link.addEventListener('click', event => { event.preventDefault(); render(true); }));
    window.addEventListener('site-language-change', () => { if (!panel.hidden) render(); });
  });
})();
