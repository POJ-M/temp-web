// Small progressive-enhancement script shared by every page. No framework.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- toast ---------- */
let toastTimer;
function showToast(msg) {
  const toast = $('#toastNotification');
  if (!toast) return;
  $('#toastMessage').textContent = msg;
  toast.classList.remove('translate-y-20', 'opacity-0');
  toast.classList.add('translate-y-0', 'opacity-100');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('translate-y-0', 'opacity-100');
    toast.classList.add('translate-y-20', 'opacity-0');
  }, 3000);
}

/* ---------- mobile menu ---------- */
const menuBtn = $('[data-menu-toggle]');
if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    const menu = $('#mobileMenu');
    const open = menu.classList.toggle('hidden') === false;
    menuBtn.setAttribute('aria-expanded', String(open));
    $('#menuIcon').className = open ? 'fa-solid fa-xmark text-xl' : 'fa-solid fa-bars text-xl';
  });
}

/* ---------- header dropdowns (mouse hover, keyboard Enter/Space, touch tap) ---------- */
function closeDropdowns(except) {
  $$('[data-dropdown].open').forEach((d) => {
    if (d === except) return;
    d.classList.remove('open');
    $('[data-dropdown-trigger]', d).setAttribute('aria-expanded', 'false');
  });
}
$$('[data-dropdown-trigger]').forEach((btn) => {
  const wrap = btn.closest('[data-dropdown]');
  btn.addEventListener('click', () => {
    const open = wrap.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
    closeDropdowns(wrap);
  });
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-dropdown]')) closeDropdowns();
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const openDd = $('[data-dropdown].open');
  if (openDd) {
    closeDropdowns();
    $('[data-dropdown-trigger]', openDd).focus();
  }
});

/* ---------- copy to clipboard (data-copy="text" or "@url") ---------- */
document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-copy]');
  if (!el) return;
  const text = el.dataset.copy === '@url' ? window.location.href : el.dataset.copy;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  showToast(el.dataset.copyMsg || 'Copied!');
});

/* ---------- carousels ---------- */
$$('[data-carousel]').forEach((root) => {
  const id = root.id;
  const slides = $$('.carousel-slide', root);
  if (slides.length < 2) return;
  const dots = $$(`[data-carousel-dot="${id}"]`);
  const toggleBtn = $(`[data-carousel-toggle="${id}"]`);
  const interval = Number(root.dataset.interval) || 5000;
  let index = Math.max(0, slides.findIndex((s) => s.classList.contains('active-slide')));
  let timer = null;
  let userPaused = reducedMotion; // never autoplay for people who asked for less motion
  let hovering = false;
  let visible = false;

  function show(i) {
    index = (i + slides.length) % slides.length;
    slides.forEach((s, n) => {
      s.classList.toggle('active-slide', n === index);
      s.setAttribute('aria-hidden', String(n !== index));
    });
    dots.forEach((d, n) => {
      const on = n === index;
      d.classList.toggle('w-8', on);
      d.classList.toggle('bg-amber-400', on);
      d.classList.toggle('w-2.5', !on);
      d.classList.toggle('bg-white/50', !on);
      if (on) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
    });
  }
  function stop() { clearInterval(timer); timer = null; }
  function start() {
    stop();
    if (!userPaused && !hovering && visible) timer = setInterval(() => show(index + 1), interval);
  }
  function syncToggle() {
    if (!toggleBtn) return;
    toggleBtn.setAttribute('aria-label', userPaused ? 'Play slideshow' : 'Pause slideshow');
    $('i', toggleBtn).className = userPaused ? 'fa-solid fa-play text-xs' : 'fa-solid fa-pause text-xs';
  }

  $$(`[data-carousel-prev="${id}"]`).forEach((b) => b.addEventListener('click', () => { show(index - 1); start(); }));
  $$(`[data-carousel-next="${id}"]`).forEach((b) => b.addEventListener('click', () => { show(index + 1); start(); }));
  dots.forEach((d) => d.addEventListener('click', () => { show(Number(d.dataset.index)); start(); }));
  if (toggleBtn) toggleBtn.addEventListener('click', () => { userPaused = !userPaused; syncToggle(); start(); });

  const host = root.parentElement || root;
  host.addEventListener('mouseenter', () => { hovering = true; stop(); });
  host.addEventListener('mouseleave', () => { hovering = false; start(); });
  host.addEventListener('focusin', () => { hovering = true; stop(); });
  host.addEventListener('focusout', () => { hovering = false; start(); });

  // Only run timers while the carousel is actually on screen.
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    start();
  }).observe(root);

  show(index);
  syncToggle();
});

/* ---------- sermon grid: play a sermon in the main player ---------- */
$$('[data-video-embed]').forEach((card) => {
  card.addEventListener('click', (e) => {
    const player = $('#mainVideoPlayer');
    if (!player) return; // no player on this page: let the link open YouTube
    e.preventDefault();
    const url = new URL(card.dataset.videoEmbed);
    url.searchParams.set('rel', '0');
    url.searchParams.set('autoplay', '1');
    player.src = url.href;
    const title = $('#currentVideoTitle');
    if (title && card.dataset.videoTitle) title.textContent = card.dataset.videoTitle;
    $('#recent-broadcast')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    showToast('Loading selected sermon...');
  });
});

/* ---------- prayer request -> prefilled WhatsApp message ---------- */
const prayerForm = $('#prayerForm');
if (prayerForm) {
  const WHATSAPP = '919486373603';
  function openInWhatsApp() {
    if (!prayerForm.reportValidity()) return;
    const v = new FormData(prayerForm);
    const category = prayerForm.elements.category.selectedOptions[0]?.textContent || '';
    const message = [
      'Praise the Lord Pastor Inbakumar,',
      'I would like to share a prayer request with Presence of Jesus Ministry.',
      '',
      `Name: ${v.get('name')}`,
      `Phone: ${v.get('phone')}`,
      `Village / City: ${v.get('city')}`,
      `Prayer Category: ${category}`,
      `Prayer Need: ${v.get('message')}`,
    ].join('\n');
    const win = window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    const box = $('#prayerSuccessBox');
    box.textContent = win
      ? 'WhatsApp has opened with your prayer request. Please press Send in WhatsApp to deliver it to the ministry. Your request has not been sent yet.'
      : 'Your browser blocked the WhatsApp window. Please allow pop-ups or use the WhatsApp Direct button. Your request has not been sent.';
    box.classList.remove('hidden');
  }
  prayerForm.addEventListener('submit', (e) => { e.preventDefault(); openInWhatsApp(); });
  $('[data-whatsapp-send]')?.addEventListener('click', openInWhatsApp);
}
