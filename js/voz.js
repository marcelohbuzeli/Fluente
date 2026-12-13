// Voz: falar (síntese do aparelho), ouvir o que ele fala (reconhecimento) e gravar.
import { S } from './estado.js';
import { AUDIOS } from './audios.js';
import { abrirDB } from './db.js';

const synth = window.speechSynthesis;
let vozesEn = [];

function carregarVozes() {
  vozesEn = (synth?.getVoices() || []).filter(v => /^en[-_]/i.test(v.lang));
  // melhores vozes primeiro: Premium/Enhanced/Neural, depois en-US
  const peso = v => (/premium|enhanced|neural|natural/i.test(v.name) ? 0 : 2) + (/en[-_]US/i.test(v.lang) ? 0 : 1) + (/compact|eloquence|novelty|bad news|bells|bubbles|cellos|jester|organ|trinoids|whisper|zarvox|albert|bahh|boing|wobble|good news|superstar|junior|ralph|fred/i.test(v.name) ? 10 : 0);
  vozesEn.sort((a, b) => peso(a) - peso(b));
}
carregarVozes();
synth?.addEventListener?.('voiceschanged', carregarVozes);

export const listarVozes = () => vozesEn;

function vozPrincipal() {
  return vozesEn.find(v => v.name === S.config.voz) || vozesEn[0] || null;
}
function vozSecundaria() {
  const p = vozPrincipal();
  return vozesEn.find(v => v !== p && v.lang === p?.lang && !/compact/i.test(v.name)) || vozesEn.find(v => v !== p) || p;
}

// ── áudios naturais gerados (Kokoro) ───────────────
// Um único elemento <audio> reaproveitado: no iPhone, depois do primeiro toque ele fica liberado.
const player = new Audio();
player.preload = 'auto';
const porTexto = {};
for (const [chave, arq] of Object.entries(AUDIOS)) {
  const texto = chave.slice(chave.indexOf('|') + 1);
  if (!porTexto[texto] || chave.startsWith('f|')) porTexto[texto] = arq;
}
export const arquivoDe = (texto, quem) => (quem && AUDIOS[quem + '|' + texto]) || porTexto[texto] || null;
let resolverAtual = null;

function tocarArquivo(arq, lento) {
  return new Promise(resolve => {
    resolverAtual?.();
    resolverAtual = resolve;
    const fim = () => { if (resolverAtual === resolve) resolverAtual = null; resolve(); };
    player.onended = fim;
    player.onerror = fim;
    player.src = 'audio/' + arq;
    player.preservesPitch = true;
    player.playbackRate = Math.min(1.2, (S.config.velocidade || 1) * (lento ? 0.75 : 1));
    player.play().catch(fim);
  });
}

export function parar() {
  synth?.cancel();
  player.pause();
  resolverAtual?.(); resolverAtual = null;
}

// fala um texto: usa o áudio natural quando existe; senão, a voz do aparelho
// (personagem 'b' usa outra voz para os diálogos soarem como duas pessoas)
export function falar(texto, { lento = false, personagem = 'a', quem = '' } = {}) {
  const arq = arquivoDe(texto, quem);
  if (arq) { synth?.cancel(); return tocarArquivo(arq, lento); }
  return new Promise(resolve => {
    if (!synth) return resolve();
    player.pause();
    synth.cancel();
    const u = new SpeechSynthesisUtterance(texto);
    const v = personagem === 'b' ? vozSecundaria() : vozPrincipal();
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
    u.rate = (S.config.velocidade || 0.9) * (lento ? 0.72 : 1);
    if (personagem === 'b' && v === vozPrincipal()) u.pitch = 1.25;
    u.onend = u.onerror = () => resolve();
    synth.speak(u);
  });
}

// ── reconhecimento de fala ─────────────────────────
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
export const temReconhecimento = !!SR;

export function ouvirUsuario() {
  return new Promise((resolve, reject) => {
    if (!SR) return reject(new Error('sem-suporte'));
    parar();
    const r = new SR();
    r.lang = 'en-US';
    r.interimResults = false;
    r.maxAlternatives = 3;
    let ok = false;
    r.onresult = e => {
      ok = true;
      const alts = Array.from(e.results[0]).map(a => a.transcript);
      resolve(alts);
    };
    r.onerror = e => { if (!ok) reject(new Error(e.error || 'erro')); };
    r.onend = () => { if (!ok) resolve([]); };
    r.start();
    ouvirUsuario.atual = r;
  });
}
export function pararDeOuvir() { try { ouvirUsuario.atual?.stop(); } catch {} }

// compara o que ele disse com a frase certa, palavra por palavra
const norm = s => s.toLowerCase().replace(/[’']/g, "'").replace(/\bwifi\b/g, 'wi fi').replace(/[^a-z0-9' ]+/g, ' ')
  .replace(/\b(i'm)\b/g, 'i am').replace(/\b(it's)\b/g, 'it is').replace(/\b(that's)\b/g, 'that is')
  .replace(/\b(what's)\b/g, 'what is').replace(/\b(i'd)\b/g, 'i would').replace(/\b(i'll)\b/g, 'i will')
  .replace(/\b(isn't)\b/g, 'is not').replace(/\b(there's)\b/g, 'there is').replace(/\b(we're)\b/g, 'we are')
  .replace(/\b(let's)\b/g, 'let us').replace(/\b(where's)\b/g, 'where is').replace(/\b(how's)\b/g, 'how is')
  .replace(/\b(gotta)\b/g, 'got to').replace(/\b(gonna)\b/g, 'going to').replace(/\b(wanna)\b/g, 'want to')
  .replace(/\bok\b/g, 'okay').replace(/\s+/g, ' ').trim();

export function comparar(alvo, alternativas) {
  const palavrasAlvo = alvo.split(/\s+/);
  const chaves = palavrasAlvo.map(p => norm(p));
  let melhor = { nota: 0, marcas: palavrasAlvo.map(() => false), dito: alternativas[0] || '' };
  for (const alt of alternativas) {
    const ditas = norm(alt).split(' ');
    const alvoTokens = chaves.join(' ').split(' ');
    // LCS entre tokens
    const n = alvoTokens.length, m = ditas.length;
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
      dp[i][j] = alvoTokens[i] === ditas[j] ? 1 + dp[i + 1][j + 1] : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const acertou = new Set();
    let i = 0, j = 0;
    while (i < n && j < m) {
      if (alvoTokens[i] === ditas[j]) { acertou.add(i); i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
    }
    // remapeia tokens para as palavras originais (uma palavra pode ter virado 2 tokens: "I'm" → "i am")
    let t = 0;
    const marcas = chaves.map(c => {
      const qtd = c ? c.split(' ').length : 0;
      let ok = qtd > 0;
      for (let k = 0; k < qtd; k++) if (!acertou.has(t + k)) ok = false;
      t += qtd;
      return qtd === 0 ? true : ok;
    });
    const nota = n ? acertou.size / n : 0;
    if (nota > melhor.nota) melhor = { nota, marcas, dito: alt };
  }
  return { ...melhor, palavras: palavrasAlvo };
}

// ── gravação (plano B quando não há reconhecimento, e o diário de voz) ──
export async function gravar() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const tipos = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'];
  const mimeType = tipos.find(t => window.MediaRecorder?.isTypeSupported?.(t));
  const rec = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
  const partes = [];
  rec.ondataavailable = e => e.data.size && partes.push(e.data);
  rec.start();
  return {
    parar: () => new Promise(res => {
      rec.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        res(new Blob(partes, { type: rec.mimeType || 'audio/mp4' }));
      };
      rec.stop();
    }),
  };
}

// diário de voz guardado no IndexedDB (áudio é grande demais para o localStorage)
const db = abrirDB;
export async function salvarDiario(data, blob, titulo) {
  const d = await db();
  return new Promise((res, rej) => {
    const tx = d.transaction('diario', 'readwrite');
    tx.objectStore('diario').put({ data, blob, titulo });
    tx.oncomplete = res; tx.onerror = () => rej(tx.error);
  });
}
export async function listarDiario() {
  const d = await db();
  return new Promise((res, rej) => {
    const r = d.transaction('diario').objectStore('diario').getAll();
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
