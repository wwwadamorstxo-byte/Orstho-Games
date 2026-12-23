<!DOCTYPE html>
<html lang="ru" data-theme="dark">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="theme-color" content="#00e5ff">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="ORSTHO GAMES">
<title>ORSTHO GAMES — Игры и гайды</title>
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='64' y2='64' gradientUnits='userSpaceOnUse'%3E%3Cstop offset='0%25' stop-color='%23ff00cc'/%3E%3Cstop offset='50%25' stop-color='%2300e5ff'/%3E%3Cstop offset='100%25' stop-color='%2300ff9d'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='64' height='64' rx='14' fill='%23050507'/%3E%3Cpath d='M16 24 H48 C54 24 58 29 58 36 C58 44 52 48 47 48 C43 48 41 45 38 43 H26 C23 45 21 48 17 48 C12 48 6 44 6 36 C6 29 10 24 16 24 Z' stroke='url(%23g)' stroke-width='3' fill='none'/%3E%3Crect x='18' y='31' width='10' height='3' rx='1.5' fill='url(%23g)'/%3E%3Crect x='21.5' y='27.5' width='3' height='10' rx='1.5' fill='url(%23g)'/%3E%3Ccircle cx='44' cy='30' r='2.5' fill='url(%23g)'/%3E%3Ccircle cx='48.5' cy='34.5' r='2.5' fill='url(%23g)'/%3E%3Ccircle cx='44' cy='39' r='2.5' fill='url(%23g)'/%3E%3Ccircle cx='39.5' cy='34.5' r='2.5' fill='url(%23g)'/%3E%3C/svg%3E">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@600;800;900&family=Inter:wght@400;600;700&display=swap');
  :root{--bg:#050507;--surface:rgba(255,255,255,.045);--surface-2:rgba(255,255,255,.08);--border:rgba(255,255,255,.09);--text:#e8e8f0;--muted:#9aa0b4;--a1:#ff00cc;--a2:#00e5ff;--a3:#00ff9d;--hdr:rgba(5,5,7,.6);--shadow:rgba(0,229,255,.35)}
  html[data-theme="light"]{--bg:#f4f5fb;--surface:rgba(255,255,255,.75);--surface-2:rgba(255,255,255,.95);--border:rgba(10,10,20,.1);--text:#14141c;--muted:#5b6075;--hdr:rgba(255,255,255,.75);--shadow:rgba(123,47,247,.25)}
  *{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}
  html,body{height:100%;scroll-behavior:smooth}
  body{font-family:'Inter',-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;background:var(--bg);color:var(--text);overflow-x:hidden;min-height:100vh;position:relative;transition:background .4s ease,color .4s ease}

  .bg-gradient{position:fixed;inset:-30%;z-index:-1;background:radial-gradient(circle at 20% 20%,var(--a1) 0%,transparent 42%),radial-gradient(circle at 80% 30%,var(--a2) 0%,transparent 42%),radial-gradient(circle at 50% 80%,#7b2ff7 0%,transparent 48%),radial-gradient(circle at 10% 90%,var(--a3) 0%,transparent 38%);filter:blur(90px) saturate(140%);opacity:.55;animation:moveGradient 18s ease-in-out infinite alternate}
  @keyframes moveGradient{0%{transform:translate(0,0) scale(1)}50%{transform:translate(-4%,3%) scale(1.08)}100%{transform:translate(4%,-3%) scale(1.03)}}

  header{position:sticky;top:0;z-index:50;backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);background:var(--hdr);border-bottom:1px solid var(--border);padding:12px 18px;display:flex;align-items:center;justify-content:space-between;padding-top:calc(12px + env(safe-area-inset-top))}
  .logo-wrap{display:flex;align-items:center;gap:10px;cursor:pointer}
  .logo-emblem{width:36px;height:36px;flex-shrink:0;filter:drop-shadow(0 0 8px var(--a2));animation:emblemPulse 2.6s ease-in-out infinite}
  @keyframes emblemPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
  .logo{font-family:'Orbitron',sans-serif;font-weight:900;font-size:19px;letter-spacing:2px;text-transform:uppercase;line-height:1;background:linear-gradient(90deg,var(--a1),var(--a2),var(--a3));background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:logoShine 5s linear infinite}
  @keyframes logoShine{0%{background-position:0% center}100%{background-position:200% center}}
  .logo small{display:block;font-family:'Inter',sans-serif;font-weight:600;font-size:7px;letter-spacing:4px;color:var(--muted);margin-top:3px;-webkit-text-fill-color:var(--muted)}
  .menu-btn{width:42px;height:42px;border-radius:12px;border:1px solid var(--border);background:var(--surface);color:var(--text);font-size:20px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:transform .25s ease,border-color .25s ease,box-shadow .25s ease}
  .menu-btn:hover{transform:scale(1.08);border-color:var(--a2);box-shadow:0 0 16px var(--shadow)}
  .menu-btn:active{transform:scale(.92)}

  main{padding:22px 18px 80px;max-width:1100px;margin:0 auto}
  h1{font-family:'Orbitron',sans-serif;font-weight:800;font-size:26px;line-height:1.15;margin-bottom:8px;letter-spacing:1px}
  h1 span{background:linear-gradient(90deg,var(--a1),var(--a2));-webkit-background-clip:text;background-clip:text;color:transparent}
  .subtitle{color:var(--muted);font-size:14px;margin-bottom:26px}
  h2{font-family:'Orbitron',sans-serif;font-weight:700;font-size:16px;margin:30px 0 14px;letter-spacing:1px;display:flex;align-items:center;gap:10px}
  h2::before{content:"";width:5px;height:20px;border-radius:3px;background:linear-gradient(180deg,var(--a1),var(--a2));box-shadow:0 0 12px var(--shadow)}

  .games-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:16px}
  .game-card{position:relative;border-radius:18px;overflow:hidden;background:var(--surface);border:1px solid var(--border);cursor:pointer;transition:transform .35s cubic-bezier(.2,.9,.3,1.2),border-color .35s ease,box-shadow .35s ease;display:flex;flex-direction:column;animation:cardIn .5s ease backwards}
  .game-card:hover{transform:translateY(-8px) scale(1.03);border-color:var(--a2);box-shadow:0 12px 40px rgba(0,229,255,.28),0 0 0 1px rgba(0,229,255,.4)}
  .game-card:active{transform:scale(.96)}
  @keyframes cardIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}

  .game-cover{position:relative;height:104px;display:flex;align-items:center;justify-content:center;overflow:hidden}
  .game-cover::before{content:"";position:absolute;inset:0;background:var(--cover-gradient,linear-gradient(135deg,#ff00cc,#00e5ff));opacity:.85;transition:transform .6s ease}
  .game-card:hover .game-cover::before{transform:scale(1.15)}
  .game-cover::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 30% 20%,rgba(255,255,255,.3),transparent 60%);pointer-events:none}
  .game-cover img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0;transition:transform .6s ease}
  .game-card:hover .game-cover img{transform:scale(1.12)}

  .game-body{padding:11px 13px 13px}
  .game-name{font-weight:700;font-size:14px;margin-bottom:3px}
  .game-tag{font-size:10px;color:var(--a2);text-transform:uppercase;letter-spacing:.6px}

  .footer{text-align:center;color:var(--muted);font-size:12px;margin-top:48px;padding-bottom:env(safe-area-inset-bottom)}

  .game-page{padding:20px 0}
  .back-btn{display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border-radius:12px;background:var(--surface);border:1px solid var(--border);color:var(--text);font-size:13px;font-weight:600;cursor:pointer;margin-bottom:18px;text-decoration:none;transition:all .25s ease}
  .back-btn:hover{border-color:var(--a2);box-shadow:0 0 14px var(--shadow)}

  .game-hero{height:200px;border-radius:20px;position:relative;overflow:hidden;margin-bottom:18px}
  .game-hero::before{content:"";position:absolute;inset:0;background:var(--cover-gradient);opacity:.85}
  .game-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0}
  .game-hero-title{position:relative;z-index:1;padding:20px;display:flex;flex-direction:column;justify-content:flex-end;height:100%;background:linear-gradient(transparent,rgba(0,0,0,.75))}
  .game-hero-title h2{font-family:'Orbitron',sans-serif;font-size:26px;margin:0;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.8)}
  .game-hero-title .tag{font-size:12px;color:var(--a2);text-transform:uppercase;letter-spacing:1px;margin-top:4px}

  .info-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-bottom:16px}
  .info-chip{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:10px 12px;font-size:12px}
  .info-chip .label{font-size:9px;text-transform:uppercase;letter-spacing:1px;color:var(--muted);margin-bottom:3px}
  .info-chip .value{font-weight:600;color:var(--text)}

  .info-box{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:14px 16px;margin-bottom:16px;font-size:13px;line-height:1.6;color:var(--muted)}
  .info-box strong{color:var(--text)}

  .guide-list-page{display:flex;flex-direction:column;gap:10px;margin-top:10px}
  .guide-page-item{padding:14px 16px;border-radius:14px;background:var(--surface);border:1px solid var(--border);cursor:pointer;transition:border-color .25s ease,transform .25s ease,box-shadow .25s ease}
  .guide-page-item:hover{border-color:var(--a2);transform:translateX(4px);box-shadow:0 4px 18px var(--shadow)}
  .guide-page-item .gt{font-weight:600;font-size:14px;margin-bottom:3px}
  .guide-page-item .gs{font-size:11px;color:var(--muted)}

  .modal-overlay{position:fixed;inset:0;z-index:120;background:rgba(0,0,0,.85);backdrop-filter:blur(8px);display:none;align-items:flex-end;justify-content:center}
  .modal-overlay.active{display:flex}
  .modal-sheet{width:100%;max-width:560px;max-height:88vh;overflow-y:auto;background:var(--bg);border:1px solid var(--border);border-bottom:none;border-radius:24px 24px 0 0;padding:18px 18px calc(24px + env(safe-area-inset-bottom));animation:sheetUp .3s ease}
  @keyframes sheetUp{from{transform:translateY(60px);opacity:0}to{transform:translateY(0);opacity:1}}
  .sheet-close{position:sticky;top:0;width:34px;height:34px;border-radius:50%;border:1px solid var(--border);background:var(--surface-2);color:var(--text);font-size:16px;display:flex;align-items:center;justify-content:center;cursor:pointer;margin-left:auto;margin-bottom:6px}
  .guide-article h3{font-family:'Orbitron',sans-serif;font-size:15px;margin:16px 0 8px;color:var(--a2)}
  .guide-article p,.guide-article li{font-size:13px;color:var(--text);line-height:1.65;margin-bottom:8px}
  .guide-article ul{padding-left:18px}

  .drawer-overlay{position:fixed;inset:0;z-index:90;background:rgba(0,0,0,.6);opacity:0;visibility:hidden;transition:opacity .3s}
  .drawer-overlay.open{opacity:1;visibility:visible}
  .drawer{position:fixed;top:0;right:0;bottom:0;z-index:100;width:min(86vw,340px);background:var(--bg);border-left:1px solid var(--border);transform:translateX(105%);transition:transform .35s ease;display:flex;flex-direction:column;padding-top:env(safe-area-inset-top)}
  .drawer.open{transform:translateX(0)}
  .drawer-head{display:flex;align-items:center;justify-content:space-between;padding:18px;border-bottom:1px solid var(--border)}
  .drawer-title{font-family:'Orbitron',sans-serif;font-weight:800;font-size:15px;letter-spacing:1px;background:linear-gradient(90deg,var(--a1),var(--a2));-webkit-background-clip:text;background-clip:text;color:transparent}
  .drawer-close{width:36px;height:36px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text);font-size:16px;cursor:pointer}
  .drawer-scroll{flex:1;overflow-y:auto;padding:14px 16px 26px}
  .drawer-section{margin-bottom:22px}
  .drawer-label{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1.4px;color:var(--muted);margin-bottom:10px}
  .segmented{display:flex;gap:6px;background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:4px}
  .segmented button{flex:1;padding:9px 6px;border-radius:10px;border:none;background:transparent;color:var(--muted);font-size:11px;font-weight:600;cursor:pointer;transition:all .25s ease}
  .segmented button.active{background:linear-gradient(135deg,var(--a1),var(--a2));color:#050507}
  .cat-list{display:flex;flex-direction:column;gap:8px}
  .cat-btn{padding:11px 14px;border-radius:12px;background:var(--surface);border:1px solid var(--border);color:var(--text);font-size:13px;font-weight:600;cursor:pointer;text-align:left;transition:all .25s ease}
  .cat-btn:hover{border-color:var(--a2)}
  .cat-btn.active{border-color:rgba(0,229,255,.5);background:var(--surface-2)}

  @media (max-width:360px){.games-grid{grid-template-columns:repeat(auto-fill,minmax(140px,1fr))}}
</style>
</head>
<body>
<div class="bg-gradient"></div>
<header>
  <div class="logo-wrap" onclick="location.hash='/'">
    <svg class="logo-emblem" viewBox="0 0 64 64" fill="none"><defs><linearGradient id="eg" x1="0" y1="0" x2="64" y2="64"><stop offset="0%" stop-color="#ff00cc"/><stop offset="50%" stop-color="#00e5ff"/><stop offset="100%" stop-color="#00ff9d"/></linearGradient></defs><path d="M16 24 H48 C54 24 58 29 58 36 C58 44 52 48 47 48 C43 48 41 45 38 43 H26 C23 45 21 48 17 48 C12 48 6 44 6 36 C6 29 10 24 16 24 Z" stroke="url(#eg)" stroke-width="3" fill="none"/><rect x="18" y="31" width="10" height="3" rx="1.5" fill="url(#eg)"/><rect x="21.5" y="27.5" width="3" height="10" rx="1.5" fill="url(#eg)"/><circle cx="44" cy="30" r="2.5" fill="url(#eg)"/><circle cx="48.5" cy="34.5" r="2.5" fill="url(#eg)"/><circle cx="44" cy="39" r="2.5" fill="url(#eg)"/><circle cx="39.5" cy="34.5" r="2.5" fill="url(#eg)"/></svg>
    <div class="logo">ORSTHO GAMES<small>NEON GAME HUB</small></div>
  </div>
  <button class="menu-btn" onclick="openDrawer()">☰</button>
</header>
<main id="app"></main>
<div class="drawer-overlay" id="overlay" onclick="closeDrawer()"></div>
<aside class="drawer" id="drawer">
  <div class="drawer-head"><div class="drawer-title">НАСТРОЙКИ</div><button class="drawer-close" onclick="closeDrawer()">✕</button></div>
  <div class="drawer-scroll">
    <div class="drawer-section"><div class="drawer-label">Тема</div><div class="segmented" id="themeSeg"><button data-theme="dark">🌙 Ночная</button><button data-theme="light">☀️ Дневная</button></div></div>
    <div class="drawer-section"><div class="drawer-label">Категория</div><div class="cat-list" id="catList"></div></div>
  </div>
</aside>
<div class="modal-overlay" id="guideModal"><div class="modal-sheet" id="guideSheet"></div></div>

<script src="data.js"></script>
<script src="news.js"></script>
<script>
const GAMES = window.GAMES_DATA || [];

function render() {
  const app = document.getElementById('app');
  const hash = location.hash.slice(1) || '/';
  const parts = hash.split('/').filter(Boolean);
  if (parts[0] === 'game' && parts[1]) {
    const game = GAMES.find(g => g.id === parts[1]);
    if (game) { renderGamePage(app, game); return; }
  }
  renderHome(app);
}

function renderHome(app) {
  app.innerHTML = `
    <h1>Популярные <span>игры</span> и гайды</h1>
    <p class="subtitle">Топ проектов 2025–2026, описания, факты и руководства.</p>
    <h2>Популярные игры</h2>
    <div class="games-grid" id="gamesGrid"></div>
    <div class="footer">© ORSTHO GAMES</div>
  `;
  const grid = document.getElementById('gamesGrid');
  grid.innerHTML = GAMES.map((g, i) => `
    <div class="game-card" onclick="location.hash='#/game/${g.id}'" style="animation-delay:${i * 0.03}s">
      <div class="game-cover" style="--cover-gradient:${g.gradient}">
        ${g.cover ? `<img src="${g.cover}" alt="${g.name}" onerror="this.style.display='none'">` : ''}
      </div>
      <div class="game-body"><div class="game-name">${g.name}</div><div class="game-tag">${g.tag}</div></div>
    </div>
  `).join('');

  if (window.GAME_NEWS) {
    const newsHtml = window.GAME_NEWS.map(n => `
      <div style="border:1px solid var(--border);border-radius:12px;background:var(--surface);padding:12px 14px;margin-bottom:8px;transition:all .25s ease;" onmouseover="this.style.borderColor='var(--a2)'" onmouseout="this.style.borderColor='var(--border)'">
        <div style="font-size:10px;color:var(--a2);text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;">${n.date}</div>
        <div style="font-weight:600;font-size:13px;margin-bottom:4px;">${n.title}</div>
        <div style="font-size:12px;color:var(--muted);line-height:1.5;">${n.text}</div>
      </div>
    `).join('');
    app.innerHTML += `<h2>Новости индустрии</h2><div>${newsHtml}</div>`;
  }
}

function renderGamePage(app, game) {
  app.innerHTML = `
    <a class="back-btn" href="#/">← Назад</a>
    <div class="game-page">
      <div class="game-hero" style="--cover-gradient:${game.gradient}">
        ${game.cover ? `<img src="${game.cover}" alt="${game.name}" onerror="this.style.display='none'">` : ''}
        <div class="game-hero-title"><h2>${game.name}</h2><div class="tag">${game.tag}</div></div>
      </div>
      ${game.meta ? `<div class="info-grid">${Object.entries(game.meta).map(([k,v]) => `<div class="info-chip"><div class="label">${k}</div><div class="value">${v}</div></div>`).join('')}</div>` : ''}
      <div class="info-box"><strong>Описание:</strong> ${game.desc}</div>
      <div class="info-box"><strong>Факты:</strong> ${game.facts}</div>
      <h2>Гайды и руководства</h2>
      <div class="guide-list-page">
        ${game.guides.map((gd, i) => `
          <div class="guide-page-item" onclick="openGuide('${game.id}', ${i})">
            <div class="gt">${gd.num}. ${gd.title}</div>
            <div class="gs">${gd.sub}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function openGuide(gameId, index) {
  const game = GAMES.find(g => g.id === gameId);
  const gd = game.guides[index];
  const sheet = document.getElementById('guideSheet');
  sheet.innerHTML = `
    <button class="sheet-close" onclick="closeGuide()">✕</button>
    <div style="font-family:'Orbitron',sans-serif;font-weight:800;font-size:18px;margin-bottom:6px;">${gd.title}</div>
    <div style="font-size:11px;color:var(--a2);text-transform:uppercase;letter-spacing:1px;margin-bottom:14px;">${gd.sub}</div>
    <div class="guide-article">${gd.content}</div>
  `;
  document.getElementById('guideModal').classList.add('active');
}
function closeGuide() { document.getElementById('guideModal').classList.remove('active'); }

function openDrawer() { document.getElementById('drawer').classList.add('open'); document.getElementById('overlay').classList.add('open'); }
function closeDrawer() { document.getElementById('drawer').classList.remove('open'); document.getElementById('overlay').classList.remove('open'); }

const cats = [{id:'all',name:'Все игры'},{id:'action',name:'Экшен'},{id:'rpg',name:'RPG'},{id:'shooter',name:'Шутеры'}];
document.getElementById('catList').innerHTML = cats.map(c => `<button class="cat-btn ${c.id==='all'?'active':''}" onclick="filterCat('${c.id}', this)">${c.name}</button>`).join('');
function filterCat(cat, btn) {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  closeDrawer();
  if (cat === 'all') { location.hash = '/'; return; }
  const filtered = GAMES.filter(g => g.cat === cat);
  const app = document.getElementById('app');
  app.innerHTML = `<h1>Категория: <span>${btn.textContent}</span></h1><div class="games-grid" id="gamesGrid"></div>`;
  document.getElementById('gamesGrid').innerHTML = filtered.map(g => `
    <div class="game-card" onclick="location.hash='#/game/${g.id}'">
      <div class="game-cover" style="--cover-gradient:${g.gradient}">${g.cover ? `<img src="${g.cover}" onerror="this.style.display='none'">` : ''}</div>
      <div class="game-body"><div class="game-name">${g.name}</div><div class="game-tag">${g.tag}</div></div>
    </div>
  `).join('');
}

document.getElementById('themeSeg').addEventListener('click', e => {
  if (e.target.dataset.theme) {
    document.documentElement.setAttribute('data-theme', e.target.dataset.theme);
    document.querySelectorAll('#themeSeg button').forEach(b => b.classList.toggle('active', b.dataset.theme === e.target.dataset.theme));
  }
});

window.addEventListener('hashchange', render);
render();
</script>
</body>
</html>
