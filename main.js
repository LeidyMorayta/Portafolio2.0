/* Renderiza el contenido de data.js y agrega las animaciones. Sin dependencias. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const S = SITE;
  const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  /* ---------- Hero: texto dinámico ---------- */
  $('#quote').textContent = S.quote;
  if (S.cv) { const b = $('#cv-btn'); b.href = S.cv; b.hidden = false; }

  $('#stats').innerHTML = S.stats.map(
    (s) => `<li class="reveal"><strong data-count="${s.value}">${reduced ? s.value : 0}</strong><span>${s.label}</span></li>`
  ).join('');

  /* ---------- Rosetón gótico interactivo ---------- */
  const art = $('#art'), rose = $('.rose'), petals = $('#petals'), readout = $('#readout');
  const idle = readout.innerHTML;
  const KINDS = { proyecto: 'Proyecto', habilidad: 'Habilidad', formacion: 'Formación', liderazgo: 'Liderazgo', contacto: 'Contacto' };
  let p = '';
  for (let i = 0; i < 12; i++) {
    const a = i * 30;
    p += `<path class="p-in" d="M0,-92 C13,-80 13,-62 0,-50 C-13,-62 -13,-80 0,-92Z" transform="rotate(${a + 15})"/>`;
    p += `<line x1="0" y1="-56" x2="0" y2="-128" transform="rotate(${a})" stroke-opacity=".35" stroke-dasharray="2 5"/>`;
  }
  p += '<circle r="128" stroke-opacity=".5"/><circle r="70" stroke-opacity=".6"/>';
  S.rose.forEach((r, i) => {
    p += `<a class="petal" href="${r.target}" data-i="${i}" data-k="${r.kind || ''}" aria-label="${r.label}: ${r.text}">
      <g transform="rotate(${i * 30})"><path class="p-out" d="M0,-120 C26,-98 26,-64 0,-42 C-26,-64 -26,-98 0,-120Z"/><circle class="tip" cy="-123" r="2.6"/></g></a>`;
  });
  petals.innerHTML = p;

  let active = -1, touchSel = -1;
  const show = (i) => {
    active = i;
    $$('.petal', petals).forEach((el, k) => el.classList.toggle('on', k === i));
    rose.classList.toggle('active', i >= 0);
    if (i < 0) { readout.innerHTML = idle; return; }
    const r = S.rose[i];
    readout.innerHTML = `<b>◆ ${r.label}</b><span>${r.text}</span><em>${KINDS[r.kind] || ''} · clic para ir →</em>`;
  };
  $$('.petal', petals).forEach((el) => {
    const i = +el.dataset.i;
    el.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') show(i); });
    el.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') show(-1); });
    el.addEventListener('focus', () => show(i));
    el.addEventListener('blur', () => show(-1));
    el.addEventListener('click', (e) => {
      // En pantallas táctiles: el primer toque muestra el texto, el segundo navega
      if (art.dataset.ptr === 'touch' && touchSel !== i) { e.preventDefault(); touchSel = i; show(i); return; }
      touchSel = -1;
      if (!reduced) {
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('r', '52'); c.setAttribute('class', 'ripple'); rose.appendChild(c);
        setTimeout(() => c.remove(), 800);
      }
    });
  });
  document.addEventListener('pointerdown', (e) => { if (!e.target.closest('.petal')) { touchSel = -1; if (art.dataset.ptr === 'touch') show(-1); } });

  // Girar arrastrando (con inercia) + giro lento en reposo
  let ang = 0, vel = 0, dragging = false, moved = false, over = false, pid = null, sx = 0, sy = 0, lastA = 0;
  const angleAt = (x, y) => { const r = rose.getBoundingClientRect(); return Math.atan2(y - (r.top + r.height / 2), x - (r.left + r.width / 2)) * 180 / Math.PI; };
  art.addEventListener('dragstart', (e) => e.preventDefault());
  art.addEventListener('pointerenter', () => { over = true; });
  art.addEventListener('pointerleave', () => { over = false; });
  art.addEventListener('pointerdown', (e) => {
    art.dataset.ptr = e.pointerType;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    pid = e.pointerId; sx = e.clientX; sy = e.clientY; moved = false; vel = 0; lastA = angleAt(sx, sy);
  });
  art.addEventListener('pointermove', (e) => {
    if (e.pointerId !== pid) return;
    if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) > 6) { moved = true; dragging = true; try { art.setPointerCapture(pid); } catch (_) {} }
    if (!moved) return;
    const a = angleAt(e.clientX, e.clientY); let d = a - lastA;
    if (d > 180) d -= 360; if (d < -180) d += 360;
    ang += d; vel = d; lastA = a;
  });
  const endDrag = (e) => { if (e.pointerId !== pid) return; pid = null; dragging = false; setTimeout(() => { moved = false; }, 0); };
  art.addEventListener('pointerup', endDrag);
  art.addEventListener('pointercancel', endDrag);
  art.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  const spinLoop = () => {
    if (!dragging) {
      if (Math.abs(vel) > .01) { ang += vel; vel *= .95; }
      else if (!over && !reduced) ang += .04;
    }
    petals.setAttribute('transform', `rotate(${ang.toFixed(2)})`);
    requestAnimationFrame(spinLoop);
  };
  spinLoop();

  /* ---------- Proyectos ---------- */
  const slides = (pr) => pr.media.map((m, i) =>
    `<img class="slide ${i === 0 ? 'on' : ''}" src="${m.src}" alt="${m.alt || 'Captura de ' + pr.title}" loading="lazy" decoding="async" data-fit="${m.fit || 'cover'}" ${m.pixel ? 'data-pixel' : ''} ${m.bg ? `style="--sbg:${m.bg}"` : ''}>`
  ).join('');
  const controls = (pr) => pr.media.length > 1
    ? `<button class="car-btn prev" aria-label="Imagen anterior">‹</button><button class="car-btn next" aria-label="Imagen siguiente">›</button>
       <div class="dots" aria-hidden="true">${pr.media.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` : '';
  const media = (pr) => {
    if (!pr.media || !pr.media.length) {
      return `<div class="arch"><div class="arch-fill ph"><span class="ph-label">CAPTURA<br><small>próximamente</small></span></div></div>`;
    }
    if (pr.frame && pr.link) {
      return `<a class="win" href="${pr.link.url}" target="_blank" rel="noopener" aria-label="${pr.link.label} (se abre en otra pestaña)">
        <div class="win-bar"><i></i><i></i><i></i><span class="win-url">${pr.frame}</span></div>
        <div class="win-view car">${slides(pr)}<span class="win-open">Abrir sitio ↗</span></div></a>`;
    }
    return `<div class="arch"><div class="arch-fill car">${slides(pr)}${controls(pr)}</div></div>`;
  };

  $('#projects').innerHTML = S.projects.map((pr, i) => `
    <article id="p-${slug(pr.title)}" class="card project reveal ${pr.featured ? 'featured' : ''} ${pr.flip ? 'flip' : ''}" style="--d:${(i % 2) * .1}s">
      <div class="media">${media(pr)}</div>
      <div class="body">
        ${pr.badge ? `<span class="badge ${pr.tone || ''}">${pr.badge}</span>` : ''}
        <p class="kicker">${pr.kicker}</p>
        <h3>${pr.title}</h3>
        <p class="summary">${pr.summary}</p>
        ${pr.role ? `<p class="role-line"><b>Rol</b>${pr.role}</p>` : ''}
        <ul class="tags">${pr.tags.map((t) => `<li>${t}</li>`).join('')}</ul>
        ${pr.link ? `<div class="proj-actions"><a class="btn btn-primary" href="${pr.link.url}" target="_blank" rel="noopener"><span>${pr.link.label} ↗</span></a></div>` : ''}
        ${pr.downloads ? `<div class="downloads">${pr.downloads.map((d) =>
          `<a class="btn ${d.primary ? 'btn-primary' : 'btn-ghost'}" href="${d.url}" download><span>↓ ${d.label}<small>${d.note || ''}</small></span></a>`).join('')}</div>
          ${pr.dlNote ? `<p class="dl-note">${pr.dlNote}</p>` : ''}` : ''}
      </div>
    </article>`).join('');

  // Carruseles
  $$('.car').forEach((c) => {
    const sl = $$('.slide', c); if (sl.length < 2) return;
    const dots = $$('.dots i', c); let n = 0, t;
    const go = (k) => {
      sl[n].classList.remove('on'); if (dots[n]) dots[n].classList.remove('on');
      n = (k + sl.length) % sl.length;
      sl[n].classList.add('on'); if (dots[n]) dots[n].classList.add('on');
    };
    const prev = $('.prev', c), next = $('.next', c);
    if (prev) prev.addEventListener('click', () => go(n - 1));
    if (next) next.addEventListener('click', () => go(n + 1));
    if (!reduced) {
      const start = () => { clearInterval(t); t = setInterval(() => go(n + 1), 4500); };
      c.addEventListener('pointerenter', () => clearInterval(t));
      c.addEventListener('pointerleave', start);
      start();
    }
  });

  /* ---------- Sobre mí ---------- */
  $('#bio').innerHTML = S.bio.map((t) => `<p>${t}</p>`).join('');
  if (S.photo) {
    const f = $('#portrait');
    f.classList.remove('ph');
    f.innerHTML = `<img src="${S.photo.src}" alt="${S.photo.alt || ''}" loading="lazy" decoding="async">`;
  }
  $('#soft').innerHTML = S.softSkills.map((s, i) => `
    <div class="card reveal" style="--d:${(i % 3) * .08}s">
      <div class="ico" aria-hidden="true">${s.icon}</div><h4>${s.title}</h4><p>${s.text}</p>
    </div>`).join('');

  /* ---------- Skills ---------- */
  $('#langs').innerHTML = S.languages.map((l) => `
    <div class="skill reveal">
      <div class="row"><span class="nm">${l.name}</span>${l.note ? `<span class="nt">${l.note}</span>` : ''}</div>
      <div class="gauge" role="img" aria-label="${l.name}: nivel ${l.level} de 10">
        ${Array.from({ length: 10 }, (_, i) => `<i class="${i < l.level ? 'on' : ''}" style="--i:${i}"></i>`).join('')}
      </div>
    </div>`).join('');
  $('#spoken').innerHTML = S.spoken.map((s) => `<div class="card reveal"><b>${s.name}</b><span>${s.level}</span></div>`).join('');

  /* ---------- Formación ---------- */
  $('#creds').innerHTML = S.credentials.map((c, i) => `
    <article class="card cred reveal" style="--d:${i * .1}s">
      <div class="ico" aria-hidden="true">${c.icon}</div>
      <p class="cred-kind">${c.kind}</p>
      <h3>${c.title}</h3>
      ${c.org ? `<p class="cred-org">${c.org}</p>` : ''}
      <p class="cred-detail">${c.detail}</p>
      ${c.meta ? `<p class="cred-meta"><span>${c.meta.label}</span><b>${c.meta.value}</b></p>` : ''}
      ${c.url ? `<a class="cred-link" href="${c.url}" target="_blank" rel="noopener">Ver credencial ↗</a>` : ''}
    </article>`).join('');

  /* ---------- Línea de tiempo ---------- */
  const tl = (items) => items.map((e) => `
    <li class="reveal"><div class="card tl-card">
      <span class="when">${e.when}</span>
      <h4>${e.title}</h4><p>${e.text}</p>
      ${e.badge ? `<span class="badge ${e.tone === 'win' ? '' : e.tone || ''}">${e.badge}</span>` : ''}
    </div></li>`).join('');
  $('#events').innerHTML = tl(S.events);
  $('#leadership').innerHTML = tl(S.leadership);

  /* ---------- Momentos (galería con visor) ---------- */
  const momentsEl = $('#moments');
  if (S.moments && S.moments.length) {
    momentsEl.innerHTML = S.moments.map((m, i) => `
      <figure class="shot reveal ${m.big ? 'big' : ''}" style="--d:${i * .1}s">
        <button class="shot-btn" type="button" data-i="${i}" aria-label="Ampliar: ${m.title}">
          <img src="${m.src}" alt="${m.alt || m.title}" loading="lazy" decoding="async" style="object-position:${m.pos || '50% 50%'}">
          <span class="tint" aria-hidden="true"></span>
          <figcaption><b>${m.title}</b><span>${m.sub || ''}</span></figcaption>
        </button>
      </figure>`).join('');
    const lb = $('#lightbox'), lbImg = $('#lb-img'), lbCap = $('#lb-cap');
    $$('.shot-btn', momentsEl).forEach((b) => b.addEventListener('click', () => {
      const m = S.moments[+b.dataset.i];
      lbImg.src = m.src; lbImg.alt = m.alt || m.title;
      lbCap.textContent = `${m.title} · ${m.sub || ''}`;
      lb.showModal();
    }));
    lb.addEventListener('click', () => lb.close());
  } else {
    $('.moments-title').hidden = true;
  }

  /* ---------- Contacto ---------- */
  const mail = $('#mail-btn');
  mail.href = `mailto:${S.email}`;
  $('span', mail).textContent = S.email;
  $('#socials').innerHTML = S.links.filter((l) => l.url).map(
    (l) => `<li><a href="${l.url}" target="_blank" rel="noopener"><small>${l.label}</small>${l.handle} ↗</a></li>`
  ).join('');

  /* ---------- Navegación ---------- */
  const nav = $('#nav'), burger = $('#burger'), menu = $('#menu');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 20);
  onScroll(); addEventListener('scroll', onScroll, { passive: true });
  const closeMenu = () => { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); };
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  $$('a', menu).forEach((a) => a.addEventListener('click', closeMenu));

  const links = $$('a', menu);
  const spy = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => spy.observe(s));

  /* ---------- Reveal + contadores ---------- */
  const count = (el) => {
    const to = +el.dataset.count; if (reduced) { el.textContent = to; return; }
    const t0 = performance.now(), dur = 1400;
    const tick = (t) => { const k = Math.min((t - t0) / dur, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    $$('[data-count]', e.target).forEach(count);
    io.unobserve(e.target);
  }), { threshold: .12 });
  $$('.reveal').forEach((el) => io.observe(el));

  /* ---------- Brillo que sigue al cursor en las tarjetas ---------- */
  $$('.card').forEach((c) => c.addEventListener('pointermove', (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', `${e.clientX - r.left}px`);
    c.style.setProperty('--my', `${e.clientY - r.top}px`);
  }));

  /* ---------- Texto de arranque (tipo terminal) ---------- */
  const boot = $('#boot');
  const lines = ['> cargando perfil …', '> usuario: leidy_morayta', '> estado: <span class="ok">en línea ✓</span>'];
  if (reduced) boot.innerHTML = lines.join('\n');
  else {
    let i = 0, out = '';
    const next = () => { if (i >= lines.length) return; out += (i ? '\n' : '') + lines[i++]; boot.innerHTML = out; setTimeout(next, 650); };
    setTimeout(next, 300);
  }

  /* ---------- Inclinación suave del rosetón ---------- */
  if (!reduced && matchMedia('(hover: hover)').matches) {
    addEventListener('pointermove', (e) => {
      if (scrollY > innerHeight) return;
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      rose.style.setProperty('--ry', `${x * 14}deg`);
      rose.style.setProperty('--rx', `${-y * 14}deg`);
    }, { passive: true });
  }

  /* ---------- Brasas / partículas de datos ---------- */
  if (reduced) return;
  const cv = $('#embers'), ctx = cv.getContext('2d');
  const cols = ['185,79,181', '217,191,140', '209,100,143', '138,99,224'];
  let w, h, dpr, parts = [];
  const spawn = (init) => ({
    x: Math.random() * w, y: init ? Math.random() * h : h + 12,
    r: (Math.random() * 1.5 + .4) * dpr, v: (Math.random() * .3 + .08) * dpr,
    dx: (Math.random() - .5) * .15 * dpr, a: Math.random() * .5 + .15,
    c: cols[(Math.random() * cols.length) | 0], t: Math.random() * 6,
  });
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = cv.width = innerWidth * dpr; h = cv.height = innerHeight * dpr;
    cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px';
    parts = Array.from({ length: Math.min(70, Math.round(innerWidth / 20)) }, () => spawn(true));
  };
  resize(); addEventListener('resize', resize);
  const frame = () => {
    ctx.clearRect(0, 0, w, h);
    for (const q of parts) {
      q.y -= q.v; q.t += .015; q.x += q.dx + Math.sin(q.t) * .2 * dpr;
      ctx.fillStyle = `rgba(${q.c},${q.a * (.65 + .35 * Math.sin(q.t * 2))})`;
      ctx.shadowColor = `rgba(${q.c},.8)`; ctx.shadowBlur = 8 * dpr;
      ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 6.283); ctx.fill();
      if (q.y < -12) Object.assign(q, spawn(false));
    }
    requestAnimationFrame(frame);
  };
  frame();
})();
