// Fluente: guarda o app no aparelho (abre rápido e funciona sem internet, menos conversa e cenas)
// e mostra os lembretes diários.
const CACHE = 'fluente-v2';
const ARQUIVOS = ['./', 'index.html', 'app.css', 'manifest.webmanifest', 'js/app.js', 'js/estado.js', 'js/curriculo.js',
  'js/cenas.js', 'js/voz.js', 'js/conversa.js', 'js/audios.js', 'js/db.js', 'js/lembretes.js',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

// rede primeiro (pega atualizações), cache se estiver sem internet; os áudios vão sendo guardados conforme tocam
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || e.request.headers.has('range')) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(CACHE).then(cc => cc.put(e.request, c)); }
    return r;
  }).catch(() => caches.match(e.request)));
});

// ── Lembretes ──────────────────────────────────────
// Mesmo banco de js/db.js (versão 2).
function lerStatus() {
  return new Promise(res => {
    const r = indexedDB.open('fluente', 2);
    r.onupgradeneeded = () => {
      for (const [loja, chave] of [['diario', 'data'], ['status', 'id']])
        if (!r.result.objectStoreNames.contains(loja)) r.result.createObjectStore(loja, { keyPath: chave });
    };
    r.onerror = () => res(null);
    r.onsuccess = () => {
      try {
        const q = r.result.transaction('status').objectStore('status').get('hoje');
        q.onsuccess = () => res(q.result || null);
        q.onerror = () => res(null);
      } catch { res(null); }
    };
  });
}

const hojeLocal = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

function mensagem(turno, st) {
  const feito = st?.ultimoDia === hojeLocal();
  const seq = st?.seq || 0;
  const licao = st?.proximo ? `Dia ${st.proximo.dia}: ${st.proximo.titulo}` : 'Sua revisão de hoje';
  if (turno === 'manha') return feito
    ? { t: 'Já fez hoje ✓', c: 'Mandou bem! Que tal uma música em inglês no caminho?' }
    : { t: 'Hora do inglês', c: `${licao}. São só 15 minutos.` };
  if (turno === 'meio') return feito
    ? { t: 'Imersão no almoço', c: 'A lição já foi. Que tal 15 minutos de podcast ou série em inglês?' }
    : { t: 'Ainda dá tempo hoje', c: `${licao}. Encaixa 15 minutos no almoço?` };
  return feito
    ? { t: 'Dia completo ✓', c: `${seq} ${seq === 1 ? 'dia seguido' : 'dias seguidos'}. Fecha a noite com um episódio em inglês?` }
    : { t: 'Não deixa o dia passar', c: seq ? `Sua sequência de ${seq} ${seq === 1 ? 'dia' : 'dias'} está em jogo. 15 minutos antes de dormir.` : '15 minutos antes de dormir. Amanhã você agradece.' };
}

self.addEventListener('push', e => {
  let dados = {};
  try { dados = e.data?.json() || {}; } catch {}
  e.waitUntil(lerStatus().then(st => {
    const m = mensagem(dados.turno || 'manha', st);
    return self.registration.showNotification(m.t, {
      body: m.c, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'fluente', data: { url: './' },
    });
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    const aberto = cs.find(c => 'focus' in c);
    return aberto ? aberto.focus() : self.clients.openWindow('./');
  }));
});
