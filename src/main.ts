import { CONCEPTS, FILMS, UI_TEXT, type Genre, type Lang } from './data/catalog';
import { drawBlenderStage } from './canvas/blenderStage';

const STORAGE_KEY = 'onest_watchlist_v1';
let lang: Lang = 'fa';
let introPaused = false;

function getWatchlist(): string[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function toggleWatchlist(id: string): void {
  const list = getWatchlist();
  const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  syncWatchlistUI();
  renderRoute();
}

function syncWatchlistUI(): void {
  const list = getWatchlist();
  const countEl = document.getElementById('watchlist-count');
  if (countEl) countEl.textContent = String(list.length);
  const itemsEl = document.getElementById('watchlist-items');
  if (!itemsEl) return;
  if (!list.length) {
    itemsEl.innerHTML = `<p class="muted">${lang === 'fa' ? 'فهرست شما خالی است.' : 'Your list is empty.'}</p>`;
    return;
  }
  itemsEl.innerHTML = list
    .map((id) => FILMS.find((f) => f.id === id))
    .filter(Boolean)
    .map(
      (film) => `
      <div class="drawer-item">
        <a href="#/film/${film!.id}">${lang === 'fa' ? film!.titleFa : film!.titleEn}</a>
        <button class="btn-chip" data-remove-watch="${film!.id}" type="button">✕</button>
      </div>`
    )
    .join('');
  itemsEl.querySelectorAll<HTMLButtonElement>('[data-remove-watch]').forEach((btn) => {
    btn.addEventListener('click', () => toggleWatchlist(btn.dataset.removeWatch!));
  });
}

function applyLang(): void {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  const toggleBtn = document.getElementById('lang-toggle');
  if (toggleBtn) toggleBtn.textContent = lang === 'fa' ? 'EN' : 'FA';
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n as keyof typeof UI_TEXT.fa;
    if (UI_TEXT[lang][key]) el.innerHTML = UI_TEXT[lang][key];
  });
  syncWatchlistUI();
  renderRoute();
}

function parseHash(): { path: string; query: URLSearchParams } {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  return { path: pathPart || '/', query: new URLSearchParams(queryPart || '') };
}

function renderHome(): string {
  const t = UI_TEXT[lang];
  const nore = CONCEPTS.nore;
  const vanta = CONCEPTS.vanta;
  return `
    <section class="container hero-grid">
      <div>
        <div class="status-badge">${t.statusBadge}</div>
        <h1 class="hero-title">${t.heroTitle}</h1>
        <p class="muted">${t.heroDesc}</p>
        <div class="cta-row">
          <a class="btn-primary" href="mailto:eyt5213@gmail.com">${t.ctaMail}</a>
          <a class="btn-ghost" href="#/#selected-work">${t.ctaWork}</a>
        </div>
        <div class="tag-row">
          <span>LOGO DESIGN</span><span>·</span><span>DESIGN</span><span>·</span><span>MOTION</span>
        </div>
      </div>
      <div class="browser-mockup">
        <div class="browser-top">
          <span>onest / cinema experience</span>
          <button id="toggle-stage-motion" class="btn-chip" type="button">${introPaused ? 'Play' : 'Pause'}</button>
        </div>
        <div class="browser-stage">
          <canvas id="hero-stage-canvas" width="960" height="540"></canvas>
        </div>
        <div class="mini-posters">
          ${FILMS.slice(0, 3).map((f) => `<a class="mini-poster" href="#/film/${f.id}"><img src="${f.posterUrl}" alt="${f.titleEn}" /></a>`).join('')}
        </div>
        <div class="float-card">
          <div class="gold small">IDENTITY IN MOTION</div>
          <div>${lang === 'fa' ? 'جزئیات، تفاوت را می‌سازند.' : 'Details make the difference.'}</div>
        </div>
      </div>
    </section>

    <div class="marquee"><div class="marquee-track">${t.marquee} · ${t.marquee}</div></div>

    <section id="selected-work" class="container section">
      <div class="section-kicker">01 / SELECTED WORK</div>
      <h2 class="section-title">${lang === 'fa' ? 'نمونه‌کارها و طرح‌های مفهومی' : 'Selected Work & Concepts'}</h2>
      <div class="card" style="margin-bottom:22px;">
        <div class="card-body">
          <div class="concept-pill">UI / UX · LOGO DESIGN · MOTION</div>
          <h3>01 — ONEst — ${lang === 'fa' ? 'تجربه سینمایی' : 'Cinema Experience'}</h3>
          <p class="muted">${lang === 'fa' ? 'نمایش تعاملی صحنه سه‌بعدی Blender و پخش فیلم‌های آزاد.' : 'Interactive Blender 3D stage and open-license film showcase.'}</p>
          <a class="btn-primary" href="#/cinema">${lang === 'fa' ? 'ورود به پروژه سینمایی' : 'Open Cinema'}</a>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:22px;">
        ${[nore, vanta].map((c) => `
          <a class="card" href="#/project/${c.id}">
            <div class="card-media"><img src="${c.imageUrl}" alt="${c.name}" /></div>
            <div class="card-body">
              <span class="concept-pill">${lang === 'fa' ? c.badgeFa : c.badgeEn}</span>
              <h3>${c.name}</h3>
              <p class="muted small">${lang === 'fa' ? c.summaryFa : c.summaryEn}</p>
              <div class="swatches">${c.palette.map((hex) => `<span class="swatch" style="background:${hex}" title="${hex}"></span>`).join('')}</div>
            </div>
          </a>
        `).join('')}
      </div>

      <div class="grid-2">
        <a class="card" href="#/about">
          <div class="card-body">
            <div class="section-kicker">02 / 3D IDENTITY</div>
            <h3>${lang === 'fa' ? 'برند، در بُعدی تازه.' : 'Brand, in a new dimension.'}</h3>
            <p class="muted small">${lang === 'fa' ? 'صحنه ۹۶ فریمی Blender و دانلود فایل واقعی.' : '96-frame Blender scene and downloadable .blend file.'}</p>
          </div>
        </a>
        <a class="card" href="#/browse">
          <div class="card-body">
            <div class="section-kicker">03 / VISUAL DIRECTION</div>
            <h3>${lang === 'fa' ? 'داستان‌گویی با تصویر.' : 'Storytelling with visuals.'}</h3>
            <p class="muted small">${lang === 'fa' ? 'مرور و جست‌وجوی ۶ فیلم آزاد بنیاد Blender.' : 'Browse and filter 6 Blender Foundation films.'}</p>
          </div>
        </a>
      </div>
      <p class="muted small" style="margin-top:16px;">${t.disclaimer}</p>
    </section>

    <section id="services" class="container section">
      <div class="section-kicker">02 / WHAT I DO</div>
      <div class="grid-3">
        <div class="card card-body"><div class="gold small">LOGO DESIGN · CONCEPT</div><h3>${lang === 'fa' ? 'طراحی لوگوی اختصاصی' : 'Custom Logo Design'}</h3></div>
        <div class="card card-body"><div class="gold small">COLOR · TYPE · IDENTITY</div><h3>${lang === 'fa' ? 'طراحی هویت بصری برند' : 'Brand Identity System'}</h3></div>
        <div class="card card-body"><div class="gold small">MOTION · BRANDING · 3D</div><h3>${lang === 'fa' ? 'ارائه‌ی متحرک و سینمایی' : 'Motion & 3D Presentation'}</h3></div>
      </div>
    </section>

    <section class="container section">
      <div class="section-kicker">03 / HOW WE WORK</div>
      <div class="grid-4">
        <div class="card card-body"><strong>01</strong><div>${lang === 'fa' ? 'گفت‌وگو و شناخت' : 'Discovery'}</div></div>
        <div class="card card-body"><strong>02</strong><div>${lang === 'fa' ? 'طراحی و هم‌فکری' : 'Concepts'}</div></div>
        <div class="card card-body"><strong>03</strong><div>${lang === 'fa' ? 'پرداخت و ارائه' : 'Refinement'}</div></div>
        <div class="card card-body"><strong>04</strong><div>${lang === 'fa' ? 'بررسی و تحویل' : 'Delivery'}</div></div>
      </div>
    </section>

    <section id="contact" class="container section">
      <div class="card card-body">
        <div class="section-kicker">CONTACT</div>
        <a href="mailto:eyt5213@gmail.com" style="font-size:clamp(1.4rem,3vw,2.3rem);font-weight:700;display:block;margin-bottom:10px;">eyt5213@gmail.com</a>
        <a class="btn-ghost" href="https://github.com/rezagmyhiro-lgtm/ONest" target="_blank" rel="noreferrer">GitHub Repository</a>
      </div>
    </section>
  `;
}

function renderProject(id: string): string {
  const c = id === 'vanta' ? CONCEPTS.vanta : CONCEPTS.nore;
  return `
    <section class="container section">
      <span class="concept-pill">${lang === 'fa' ? c.badgeFa : c.badgeEn}</span>
      <h1 class="section-title">${c.name}</h1>
      <div class="grid-2">
        <div class="card"><img src="${c.imageUrl}" alt="${c.name}" /></div>
        <div class="card card-body">
          <h3>${lang === 'fa' ? 'ایده و توضیح' : 'Concept & Notes'}</h3>
          <p>${lang === 'fa' ? c.ideaFa : c.ideaEn}</p>
          <div class="swatches">${c.palette.map((h) => `<span class="swatch" style="background:${h}"></span><code>${h}</code>`).join('')}</div>
          <div class="cta-row"><a class="btn-primary" href="#/">${UI_TEXT[lang].navHome}</a></div>
        </div>
      </div>
    </section>
  `;
}

function renderCinema(): string {
  const list = getWatchlist();
  return `
    <section class="container section">
      <div class="cinema-banner">
        <div class="section-kicker">ONEST CINEMA</div>
        <h1 class="section-title">${lang === 'fa' ? 'تجربه سینمایی و فیلم‌های آزاد Blender' : 'Cinema Showcase & Open Films'}</h1>
        <div class="cta-row">
          <a class="btn-primary" href="#/film/tears-of-steel">${lang === 'fa' ? 'پخش فیلم شاخص' : 'Watch Featured'}</a>
          <a class="btn-ghost" href="#/browse">${lang === 'fa' ? 'جست‌وجو و فیلتر' : 'Browse & Filter'}</a>
        </div>
      </div>
      <div class="grid-3">
        ${FILMS.map((f) => {
          const saved = list.includes(f.id);
          return `
            <div class="card">
              <a class="card-media" href="#/film/${f.id}"><img src="${f.posterUrl}" alt="${f.titleEn}" /></a>
              <div class="card-body">
                <h3>${lang === 'fa' ? f.titleFa : f.titleEn}</h3>
                <p class="muted small">${f.year} · ${lang === 'fa' ? f.durationFa : f.durationEn}</p>
                <div class="cta-row" style="margin-bottom:0;">
                  <a class="btn-chip" href="#/film/${f.id}">${lang === 'fa' ? 'پخش' : 'Play'}</a>
                  <button class="btn-chip" data-watch="${f.id}" type="button">${saved ? UI_TEXT[lang].inWatchlist : UI_TEXT[lang].addWatchlist}</button>
                </div>
              </div>
            </div>`;
        }).join('')}
      </div>
    </section>
  `;
}

function renderBrowse(query: URLSearchParams): string {
  const q = (query.get('q') || '').trim().toLowerCase();
  const genre = (query.get('genre') || 'all') as Genre;
  const filtered = FILMS.filter((f) => {
    const okGenre = genre === 'all' || f.genre === genre;
    const okQuery = !q || f.titleEn.toLowerCase().includes(q) || f.titleFa.includes(q) || f.genre.includes(q);
    return okGenre && okQuery;
  });
  const genres: { id: Genre; fa: string; en: string }[] = [
    { id: 'all', fa: 'همه', en: 'All' },
    { id: 'scifi', fa: 'علمی‌تخیلی', en: 'Sci-Fi' },
    { id: 'action', fa: 'اکشن', en: 'Action' },
    { id: 'fantasy', fa: 'فانتزی', en: 'Fantasy' },
    { id: 'animation', fa: 'انیمیشن', en: 'Animation' }
  ];
  return `
    <section class="container section">
      <h1 class="section-title">${lang === 'fa' ? 'جست‌وجو و مرور فیلم‌ها' : 'Browse & Search'}</h1>
      <div class="filters-bar">
        <input id="browse-q" class="search-input" value="${query.get('q') || ''}" placeholder="${lang === 'fa' ? 'جست‌وجوی فارسی یا انگلیسی...' : 'Search Persian or English...'}" />
        ${genres.map((g) => `<button class="btn-chip ${genre === g.id ? 'btn-primary' : ''}" data-genre="${g.id}" type="button">${lang === 'fa' ? g.fa : g.en}</button>`).join('')}
      </div>
      <div class="grid-3">
        ${filtered.map((f) => `
          <a class="card" href="#/film/${f.id}">
            <div class="card-media"><img src="${f.posterUrl}" alt="${f.titleEn}" /></div>
            <div class="card-body"><h3>${lang === 'fa' ? f.titleFa : f.titleEn}</h3><p class="muted small">${f.year} · ${f.genre}</p></div>
          </a>
        `).join('')}
      </div>
    </section>
  `;
}

function renderFilm(id: string): string {
  const film = FILMS.find((f) => f.id === id) || FILMS[0];
  const related = [
    ...FILMS.filter((f) => f.id !== film.id && f.genre === film.genre),
    ...FILMS.filter((f) => f.id !== film.id && f.genre !== film.genre).sort((a, b) => b.year - a.year)
  ].slice(0, 4);

  return `
    <section class="container section">
      <h1 class="section-title">${lang === 'fa' ? film.titleFa : film.titleEn} (${film.year})</h1>
      <div class="card" style="margin-bottom:20px;">
        <video id="film-player" controls preload="metadata" poster="${film.posterUrl}" style="width:100%;max-height:540px;background:#000;">
          <source src="${film.videoUrl}" type="video/mp4" />
        </video>
        <div class="card-body">
          <p class="muted small">${lang === 'fa' ? film.creditFa : film.creditEn}</p>
          <div class="cta-row" style="margin-bottom:0;">
            <a class="btn-chip" href="${film.licenseUrl}" target="_blank" rel="noreferrer">${lang === 'fa' ? 'مجوز رسمی' : 'Official License'}</a>
            <button id="retry-video" class="btn-chip" type="button">${UI_TEXT[lang].retry}</button>
          </div>
        </div>
      </div>
      <h2 class="section-title" style="font-size:1.35rem;">${lang === 'fa' ? 'فیلم‌های پیشنهادی مرتبط' : 'Related Films'}</h2>
      <div class="grid-4">
        ${related.map((r) => `
          <a class="card" href="#/film/${r.id}">
            <div class="card-media"><img src="${r.posterUrl}" alt="${r.titleEn}" /></div>
            <div class="card-body"><strong>${lang === 'fa' ? r.titleFa : r.titleEn}</strong><div class="muted small">${r.year}</div></div>
          </a>
        `).join('')}
      </div>
    </section>
  `;
}

function renderAbout(): string {
  return `
    <section class="container section">
      <div class="section-kicker">ABOUT ONEST</div>
      <h1 class="section-title">${lang === 'fa' ? 'درباره ONEst و صحنه سه‌بعدی Blender' : 'About ONEst & Blender 3D Scene'}</h1>
      <div class="grid-2">
        <div class="card card-body">
          <p>${lang === 'fa' ? 'تخصص اصلی ONEst طراحی لوگو و هویت بصری برند است. صحنه ۹۶ فریمی Blender برای نمایش کیفیت ارائه و حرکت طراحی شده است.' : 'ONEst specializes in logo and brand identity design. The 96-frame Blender scene demonstrates craft and motion.'}</p>
          <div class="cta-row">
            <a class="btn-primary" href="./downloads/ONEst-cinematic.blend" download>ONEst-cinematic.blend</a>
            <a class="btn-ghost" href="./blender/create_scene.py" download>create_scene.py</a>
          </div>
        </div>
        <div class="card"><img src="https://raw.githubusercontent.com/rezagmyhiro-lgtm/ONest/main/public/assets/onest-3d.jpg" alt="ONEst 3D" /></div>
      </div>
    </section>
  `;
}

function renderRoute(): void {
  const app = document.getElementById('app');
  if (!app) return;
  const { path, query } = parseHash();

  if (path.startsWith('/project/')) app.innerHTML = renderProject(path.replace('/project/', ''));
  else if (path === '/cinema') app.innerHTML = renderCinema();
  else if (path === '/browse') app.innerHTML = renderBrowse(query);
  else if (path.startsWith('/film/')) app.innerHTML = renderFilm(path.replace('/film/', ''));
  else if (path === '/about') app.innerHTML = renderAbout();
  else app.innerHTML = renderHome();

  app.querySelectorAll<HTMLButtonElement>('[data-watch]').forEach((btn) => {
    btn.addEventListener('click', () => toggleWatchlist(btn.dataset.watch!));
  });

  const qInput = document.getElementById('browse-q') as HTMLInputElement | null;
  if (qInput) {
    qInput.addEventListener('change', () => {
      const next = new URLSearchParams(parseHash().query);
      if (qInput.value) next.set('q', qInput.value); else next.delete('q');
      location.hash = `#/browse?${next.toString()}`;
    });
  }
  app.querySelectorAll<HTMLButtonElement>('[data-genre]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = new URLSearchParams(parseHash().query);
      const g = btn.dataset.genre || 'all';
      if (g === 'all') next.delete('genre'); else next.set('genre', g);
      location.hash = `#/browse?${next.toString()}`;
    });
  });

  const retryBtn = document.getElementById('retry-video');
  const videoEl = document.getElementById('film-player') as HTMLVideoElement | null;
  if (retryBtn && videoEl) {
    retryBtn.addEventListener('click', () => {
      videoEl.load();
      videoEl.play().catch(() => {});
    });
  }

  const toggleStageBtn = document.getElementById('toggle-stage-motion');
  if (toggleStageBtn) {
    toggleStageBtn.addEventListener('click', () => {
      introPaused = !introPaused;
      toggleStageBtn.textContent = introPaused ? 'Play' : 'Pause';
    });
  }
}

function initIntro(): void {
  const overlay = document.getElementById('intro-overlay');
  const skipBtn = document.getElementById('skip-intro');
  const canvas = document.getElementById('intro-canvas') as HTMLCanvasElement | null;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const hide = () => overlay?.classList.add('hidden');
  skipBtn?.addEventListener('click', hide);
  if (reduced) {
    hide();
    return;
  }

  const start = performance.now();
  const tick = (now: number) => {
    const elapsed = (now - start) / 1000;
    if (canvas) {
      const camZ = 11 - Math.min(elapsed / 4, 1) * 0.5;
      drawBlenderStage(canvas, elapsed, camZ);
    }
    if (elapsed < 4.2) requestAnimationFrame(tick);
    else hide();
  };
  requestAnimationFrame(tick);
}

function startStageLoop(): void {
  const loop = (now: number) => {
    const canvas = document.getElementById('hero-stage-canvas') as HTMLCanvasElement | null;
    if (canvas && !introPaused) {
      drawBlenderStage(canvas, now / 1000, 10.75);
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

document.getElementById('lang-toggle')?.addEventListener('click', () => {
  lang = lang === 'fa' ? 'en' : 'fa';
  applyLang();
});

const drawer = document.getElementById('watchlist-drawer');
document.getElementById('watchlist-btn')?.addEventListener('click', () => {
  drawer?.classList.add('open');
  drawer?.setAttribute('aria-hidden', 'false');
});
document.getElementById('close-drawer')?.addEventListener('click', () => {
  drawer?.classList.remove('open');
  drawer?.setAttribute('aria-hidden', 'true');
});
document.getElementById('drawer-backdrop')?.addEventListener('click', () => {
  drawer?.classList.remove('open');
  drawer?.setAttribute('aria-hidden', 'true');
});

window.addEventListener('hashchange', renderRoute);
initIntro();
applyLang();
startStageLoop();
