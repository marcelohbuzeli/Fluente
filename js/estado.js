// Estado salvo no aparelho (localStorage) + revisão espaçada.

import { TRILHA } from './curriculo.js';
import { gravarStatus } from './db.js';

const CHAVE = 'fluente:v1';

const PADRAO = () => ({
  versao: 1,
  inicio: null,          // data do primeiro dia
  nivel: null,           // resultado do teste (1 a 4)
  dia: 1,                // próximo dia da trilha
  feitos: {},            // 'AAAA-MM-DD' -> { dia, min, imersao }
  cards: {},             // id -> card
  cenasMinhas: [],       // cenas que ele adicionou
  minhasFrases: 0,
  config: { voz: '', velocidade: 0.9, apiKey: '', modelo: 'claude-opus-5-5' },
});

export const S = carregar();

function carregar() {
  try {
    const s = JSON.parse(localStorage.getItem(CHAVE));
    if (s && s.versao === 1) return { ...PADRAO(), ...s, config: { ...PADRAO().config, ...s.config } };
  } catch {}
  return PADRAO();
}

export function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify(S));
  // resumo para as notificações (o service worker não lê o localStorage)
  const ultimoDia = Object.entries(S.feitos).filter(([, f]) => f.dia > 0 || f.min > 0).map(([d]) => d).sort().pop() || null;
  const prox = TRILHA[S.dia - 1];
  gravarStatus({ ultimoDia, seq: sequencia(), proximo: prox ? { dia: prox.dia, titulo: prox.titulo } : null }).catch(() => {});
}

export function resetar() {
  localStorage.removeItem(CHAVE);
  Object.assign(S, PADRAO());
}

export function importar(json) {
  const s = JSON.parse(json);
  if (!s || s.versao !== 1) throw new Error('Arquivo não é um backup do Fluente');
  Object.assign(S, PADRAO(), s);
  salvar();
}

// ── datas ──────────────────────────────────────────
export const hoje = () => isoLocal(new Date());
export function isoLocal(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function somarDias(iso, n) {
  const [a, m, d] = iso.split('-').map(Number);
  return isoLocal(new Date(a, m - 1, d + n));
}

export function sequencia() {
  let n = 0, d = hoje();
  if (!S.feitos[d]) d = somarDias(d, -1); // hoje ainda não conta
  while (S.feitos[d]) { n++; d = somarDias(d, -1); }
  return n;
}

export function horas() {
  let min = 0, imersao = 0;
  for (const f of Object.values(S.feitos)) { min += f.min || 0; imersao += f.imersao || 0; }
  return { ativo: min / 60, imersao: imersao / 60, total: (min + imersao) / 60 };
}

// ── revisão espaçada ───────────────────────────────
// Cada frase vira dois cartões: "ouvir" (áudio → entender) e "falar" (português → dizer em inglês).
export function adicionarFrase(en, pt, nota = '', origem = '') {
  for (const tipo of ['ouvir', 'falar']) {
    const id = tipo + ':' + en;
    if (S.cards[id]) continue;
    S.cards[id] = { id, tipo, en, pt, nota, origem, ease: 2.5, int: 0, reps: 0, erros: 0, due: somarDias(hoje(), 1) };
  }
}

export function devidos(limite = 40) {
  const h = hoje();
  return Object.values(S.cards)
    .filter(c => c.due <= h)
    .sort((a, b) => a.due.localeCompare(b.due) || a.reps - b.reps)
    .slice(0, limite);
}

// nota: 0 errei · 1 difícil · 2 lembrei · 3 fácil
export function avaliar(card, nota) {
  if (nota === 0) {
    card.reps = 0; card.int = 0; card.erros++;
    card.ease = Math.max(1.3, card.ease - 0.2);
    card.due = hoje();
    return false; // volta para a fila da sessão
  }
  if (nota === 1) { card.int = Math.max(1, Math.round(card.int * 1.2)); card.ease = Math.max(1.3, card.ease - 0.15); }
  if (nota === 2) card.int = card.reps === 0 ? 1 : card.reps === 1 ? 3 : Math.round(card.int * card.ease);
  if (nota === 3) { card.int = card.reps === 0 ? 3 : Math.round(Math.max(1, card.int) * card.ease * 1.3); card.ease += 0.15; }
  card.reps++;
  card.due = somarDias(hoje(), card.int);
  return true;
}

export function frasesAprendidas() {
  return Object.values(S.cards).filter(c => c.tipo === 'falar' && c.int >= 7).length;
}
