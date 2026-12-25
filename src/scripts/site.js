// Small progressive-enhancement script shared by every page. No framework.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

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
  if (menuBtn?.getAttribute('aria-expanded') === 'true') {
    menuBtn.click();
    menuBtn.focus();
  }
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
    try {
      if (!document.execCommand('copy')) throw new Error();
    } catch {
      showToast('Could not copy. Please copy the link or text manually.');
      return;
    } finally {
      ta.remove();
      el.focus({ preventScroll: true });
    }
  }
  showToast(el.dataset.copyMsg || 'Copied!');
});

/* ---------- carousels ---------- */
$$('[data-carousel]').forEach((root) => {
  const id = root.id;
  const slides = $$('.carousel-slide', root);
  if (slides.length < 2) return;
  const dots = $$(`[data-carousel-dot="${id}"]`);
  const host = root.parentElement;
  let toggleBtn = host.querySelector('[data-carousel-toggle]');
  if (!toggleBtn) {
    toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.dataset.carouselToggle = id;
    toggleBtn.className = 'absolute top-3 right-3 w-10 h-10 rounded-full bg-black/60 text-white';
    toggleBtn.append(document.createElement('i'));
    host.append(toggleBtn);
  }
  root.setAttribute('aria-roledescription', 'carousel');
  host.querySelectorAll('button').forEach(btn => btn.setAttribute('aria-controls', id));
  slides.forEach((slide, n) => {
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-label', (n + 1) + ' of ' + slides.length);
  });
  const interval = Number(root.dataset.interval) || 5000;
  let index = 0;
  let timer;
  let paused = motion.matches;
  let visible = false;
  let hover = false;
  let focused = false;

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
  function sync() {
    clearInterval(timer);
    if (visible && !document.hidden && !paused && !hover && !focused) {
      timer = setInterval(() => show(index + 1), interval);
    }
    toggleBtn.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
    $('i', toggleBtn).className = paused ? 'fa-solid fa-play text-xs' : 'fa-solid fa-pause text-xs';
  }
  function move(n) {
    show(n);
    sync();
  }
  host.querySelector('[data-carousel-prev]').addEventListener('click', () => move(index - 1));
  host.querySelector('[data-carousel-next]').addEventListener('click', () => move(index + 1));
  dots.forEach(dot => dot.addEventListener('click', () => move(Number(dot.dataset.index))));
  toggleBtn.addEventListener('click', () => {
    paused = !paused;
    // An explicit Play should work even while the button retains focus.
    hover = focused = false;
    sync();
  });
  host.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    move(index + (e.key === 'ArrowRight' ? 1 : -1));
  });
  let start;
  root.addEventListener('pointerdown', e => {
    if (e.isPrimary && e.pointerType !== 'mouse') start = [e.clientX, e.clientY];
  });
  root.addEventListener('pointercancel', () => { start = null; });
  root.addEventListener('pointerup', e => {
    if (!start || !e.isPrimary) return;
    const dx = e.clientX - start[0];
    const dy = e.clientY - start[1];
    start = null;
    if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(index - Math.sign(dx));
  });
  host.addEventListener('pointerenter', e => { hover = e.pointerType === 'mouse'; sync(); });
  host.addEventListener('pointerleave', () => { hover = false; sync(); });
  host.addEventListener('focusin', e => { focused = e.target.matches(':focus-visible'); sync(); });
  host.addEventListener('focusout', () => { focused = false; sync(); });
  motion.addEventListener('change', () => { if (motion.matches) paused = true; sync(); });
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(root);
  show(index);
  sync();
});

/* Keep player, direct link and share target together. */
const player = $('#mainVideoPlayer');
if (player) {
  const title = $('#currentVideoTitle');
  const external = $('#youtubeLink');
  const reset = $('#latestUploads');
  const initial = { src: player.src, title: title.textContent.trim(), href: external.href };
  function selectVideo(video) {
    const url = new URL(video.src);
    url.searchParams.set('rel', '0');
    url.searchParams.set('autoplay', '1');
    player.src = url.href;
    player.title = title.textContent = video.title;
    external.href = $('#shareVideo').dataset.copy = video.href;
    reset.hidden = video === initial;
    player.focus({ preventScroll: true });
    player.scrollIntoView({ block: 'center', behavior: motion.matches ? 'instant' : 'smooth' });
  }
  reset.addEventListener('click', () => selectVideo(initial));
  $$('[data-video-embed]').forEach(card => {
    card.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      selectVideo({ src: card.dataset.videoEmbed, title: card.dataset.videoTitle, href: card.href });
    });
  });
}

/* ---------- prayer request -> prefilled WhatsApp message ---------- */
const prayerForm = $('#prayerForm');
if (prayerForm) {
  const WHATSAPP = prayerForm.dataset.whatsapp;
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
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    const box = $('#prayerSuccessBox');
    box.textContent = 'Press Send in WhatsApp to deliver your request. If it did not open, allow pop-ups and try again.';
    box.classList.remove('hidden');
  }
  prayerForm.addEventListener('submit', (e) => { e.preventDefault(); openInWhatsApp(); });
  $('[data-whatsapp-send]')?.addEventListener('click', openInWhatsApp);
}
