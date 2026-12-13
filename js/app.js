import { S, salvar, resetar, importar, hoje, somarDias, sequencia, horas, adicionarFrase, devidos, avaliar, frasesAprendidas } from './estado.js';
import { TRILHA, ANO, CENARIOS, TESTE, META_HORAS } from './curriculo.js';
import { CENAS } from './cenas.js';
import { falar, parar, listarVozes, temReconhecimento, ouvirUsuario, pararDeOuvir, comparar, gravar, salvarDiario, listarDiario } from './voz.js';
import { responder, separar, mensagemDeErro, roteiroParaApp } from './conversa.js';
import { situacao, inscricaoAtual, ativar, codigo } from './lembretes.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtH = h => h < 1 ? Math.round(h * 60) + 'min' : h.toFixed(1) + 'h';
const embaralhar = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const tela = $('#tela');
const nav = $('#nav');
let limpar = () => {}; // desmonta o que a tela atual deixou rodando

function mostrar(html, { semNav = false } = {}) {
  limpar(); limpar = () => {};
  parar(); pararDeOuvir();
  tela.innerHTML = html;
  nav.hidden = semNav;
  document.body.classList.toggle('sem-nav', semNav);
  window.scrollTo(0, 0);
}

const ICON = {
  som: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" fill="none"/></svg>',
  lento: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none"/><path d="M12 8v4l3 2" fill="none"/></svg>',
  mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4" fill="none"/></svg>',
  fechar: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" fill="none"/></svg>',
  voltar: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none"/></svg>',
};

// ══════════════════════════════════════════════════
// Abas
// ══════════════════════════════════════════════════
function aba(nome) {
  $$('#nav button').forEach(b => b.classList.toggle('ativo', b.dataset.aba === nome));
  ({ hoje: telaHoje, conversar: telaConversar, cenas: telaCenas, progresso: telaProgresso })[nome]();
}
nav.addEventListener('click', e => { const b = e.target.closest('button'); if (b) aba(b.dataset.aba); });

// ══════════════════════════════════════════════════
// Hoje
// ══════════════════════════════════════════════════
const NOME_TIPO = { licao: 'Lição', cinema: 'Cinema', revisao: 'Revisão + conversa', diario: 'Fechamento' };
const MIN_TIPO = { licao: '15–20 min', cinema: '15 min', revisao: '15 min', diario: '10 min' };

function diasAteViagem() {
  const alvo = new Date(2028, 0, 15), agora = new Date();
  return Math.max(0, Math.ceil((alvo - agora) / 864e5));
}

function telaHoje() {
  const feitoHoje = S.feitos[hoje()];
  const dia = TRILHA[S.dia - 1];
  const h = horas();
  const pend = devidos(999).length;
  const seq = sequencia();
  const pct = Math.min(100, (h.total / META_HORAS) * 100);

  let cartao;
  if (!dia) {
    cartao = `<div class="cartao destaque">
      <p class="rotulo">Janeiro completo</p>
      <h2>Você terminou o primeiro mês!</h2>
      <p>O conteúdo de fevereiro chega em breve. Enquanto isso, mantenha a revisão diária e a conversa: é isso que segura o que você aprendeu.</p>
      <button class="btn primario" data-acao="revisar">Revisar agora</button></div>`;
  } else if (feitoHoje?.dia > 0 && !feitoHoje.extra) {
    cartao = `<div class="cartao feito">
      <p class="rotulo">Hoje</p>
      <h2>Sessão feita ✓</h2>
      <p>Disciplina é isso: um dia de cada vez. Amanhã: <b>${esc(dia.titulo)}</b>.</p>
      <button class="btn secundario" data-acao="adiantar">Quero fazer a próxima agora</button></div>`;
  } else {
    cartao = `<div class="cartao destaque">
      <p class="rotulo">Dia ${dia.dia} · ${NOME_TIPO[dia.tipo]} · ${MIN_TIPO[dia.tipo]}</p>
      <h2>${esc(dia.titulo)}</h2>
      ${dia.tipo === 'licao' ? `<p class="previa">${dia.frases.slice(0, 2).map(f => `“${esc(f[0])}”`).join(' · ')}…</p>` : ''}
      <button class="btn primario grande" data-acao="comecar">Começar sessão</button></div>`;
  }

  mostrar(`
    <header class="topo">
      <div>
        <p class="data">${(d => d[0].toUpperCase() + d.slice(1))(new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }))}</p>
        <h1>Fluente</h1>
      </div>
      <div class="chama ${seq ? '' : 'apagada'}" title="Dias seguidos"><span>${seq}</span><small>${seq === 1 ? 'dia<br>seguido' : 'dias<br>seguidos'}</small></div>
    </header>
    ${cartao}
    ${pend && (!dia || feitoHoje?.dia > 0) ? `<button class="linha-acao" data-acao="revisar"><span class="t"><b>${pend}</b> ${pend === 1 ? 'cartão' : 'cartões'} para revisar</span><span>›</span></button>` : ''}
    <section class="cartao">
      <div class="meta-topo"><p class="rotulo">Meta do ano</p><p class="rotulo">${diasAteViagem()} dias até a viagem</p></div>
      <div class="barra"><i style="width:${pct.toFixed(1)}%"></i></div>
      <p class="meta-num"><b>${h.total.toFixed(1)}</b> de ${META_HORAS} horas de inglês</p>
      <div class="horas"><span><b>${fmtH(h.ativo)}</b> estudo</span><span><b>${fmtH(h.imersao)}</b> imersão</span></div>
      <p class="pequeno">Estudo é a sessão do app. Imersão é série, música e podcast em inglês: registre abaixo.</p>
    </section>
    <section class="cartao">
      <p class="rotulo">Imersão de hoje</p>
      <p>${esc(dia?.missao || 'Assista a algo em inglês hoje.')}</p>
      <div class="chips">${[15, 30, 45, 60].map(m => `<button class="chip" data-imersao="${m}">+${m} min</button>`).join('')}</div>
      <p class="pequeno" id="imersao-hoje">${(feitoHoje?.imersao || 0) ? `Hoje: ${feitoHoje.imersao} min de imersão` : 'Nada registrado hoje ainda.'}</p>
    </section>
  `);

  tela.onclick = e => {
    const a = e.target.closest('[data-acao]')?.dataset.acao;
    if (a === 'comecar' || a === 'adiantar') iniciarSessao(TRILHA[S.dia - 1], a === 'adiantar');
    if (a === 'revisar') sessaoSoRevisao();
    const im = e.target.closest('[data-imersao]');
    if (im) {
      const d = hoje();
      S.feitos[d] = S.feitos[d] || { dia: 0, min: 0, imersao: 0, soImersao: true };
      S.feitos[d].imersao = (S.feitos[d].imersao || 0) + Number(im.dataset.imersao);
      salvar();
      telaHoje();
    }
  };
}

// ══════════════════════════════════════════════════
// Sessão
// ══════════════════════════════════════════════════
function iniciarSessao(dia, extra = false) {
  const etapas = [];
  const temRevisao = devidos(1).length > 0;
  if (dia.tipo === 'licao') {
    if (temRevisao) etapas.push({ tipo: 'revisao', limite: 30 });
    etapas.push({ tipo: 'frases' }, { tipo: 'ouvir' }, { tipo: 'falar' });
  } else if (dia.tipo === 'cinema') {
    if (temRevisao) etapas.push({ tipo: 'revisao', limite: 25 });
    etapas.push({ tipo: 'cena' });
  } else if (dia.tipo === 'revisao') {
    etapas.push({ tipo: 'revisao', limite: 60 }, { tipo: 'conversa' });
  } else {
    if (temRevisao) etapas.push({ tipo: 'revisao', limite: 40 });
    etapas.push({ tipo: 'diario' });
  }
  etapas.push({ tipo: 'fim' });
  rodarSessao({ dia, etapas, i: 0, inicio: Date.now(), extra });
}

function sessaoSoRevisao() {
  rodarSessao({ dia: null, etapas: [{ tipo: 'revisao', limite: 60 }, { tipo: 'fim' }], i: 0, inicio: Date.now(), avulsa: true });
}

const NOME_ETAPA = { revisao: 'Revisão', frases: 'Frases novas', ouvir: 'Ouvir', falar: 'Falar', cena: 'Cena', conversa: 'Conversa', diario: 'Diário de voz', fim: 'Pronto' };

function rodarSessao(sess) {
  const et = sess.etapas[sess.i];
  const proxima = () => { sess.i++; rodarSessao(sess); };
  mostrar(`
    <div class="sessao">
      <div class="sessao-topo">
        <button class="icone" data-sair aria-label="Sair">${ICON.fechar}</button>
        <div class="passos">${sess.etapas.map((e, k) => `<i class="${k < sess.i ? 'ok' : k === sess.i ? 'agora' : ''}"></i>`).join('')}</div>
        <span class="etapa-nome">${NOME_ETAPA[et.tipo]}</span>
      </div>
      <div id="etapa"></div>
    </div>`, { semNav: true });
  $('[data-sair]').onclick = () => {
    if (et.tipo === 'fim' || confirm('Sair da sessão? O que você revisou já ficou salvo.')) { salvar(); aba('hoje'); }
  };
  const alvo = $('#etapa');
  ({ revisao: etapaRevisao, frases: etapaFrases, ouvir: etapaOuvir, falar: etapaFalar, cena: etapaCena, conversa: etapaConversa, diario: etapaDiario, fim: etapaFim })[et.tipo](alvo, sess, et, proxima);
}

// ── Revisão espaçada ───────────────────────────────
function etapaRevisao(el, sess, et, proxima) {
  const fila = devidos(et.limite);
  if (!fila.length) return proxima();
  const errados = new Set();
  let feitos = 0;
  const total = fila.length;

  function cartao() {
    const c = fila.shift();
    if (!c) { salvar(); return proxima(); }
    const ouvir = c.tipo === 'ouvir';
    el.innerHTML = `
      <p class="contador">${feitos + 1} de ${total}${errados.size ? ` · ${errados.size} para repetir` : ''}</p>
      <div class="flash">
        <p class="rotulo">${ouvir ? 'Ouça e entenda' : 'Como se diz em inglês?'}</p>
        ${ouvir
          ? `<div class="botoes-som"><button class="btn-som" data-som>${ICON.som}</button><button class="btn-som pequeno" data-lento aria-label="Mais devagar" title="Mais devagar">${ICON.lento}</button></div>`
          : `<p class="frase-pt">${esc(c.pt)}</p>`}
        <div class="resposta" hidden>
          <p class="frase-en">${esc(c.en)}</p>
          ${ouvir ? `<p class="frase-pt-menor">${esc(c.pt)}</p>` : ''}
          ${c.nota ? `<p class="nota">${esc(c.nota)}</p>` : ''}
          ${!ouvir ? `<div class="botoes-som"><button class="btn-som pequeno" data-som>${ICON.som}</button><button class="btn-som pequeno" data-lento aria-label="Mais devagar" title="Mais devagar">${ICON.lento}</button></div>` : ''}
        </div>
        <div id="resultado-fala"></div>
      </div>
      <div class="acoes" id="acoes">
        ${!ouvir && temReconhecimento ? `<button class="btn secundario" data-falar>${ICON.mic} Falar</button>` : ''}
        <button class="btn primario" data-mostrar>Mostrar resposta</button>
      </div>`;
    const tocar = lento => falar(c.en, { lento });
    if (ouvir) tocar();
    el.onclick = async e => {
      if (e.target.closest('[data-som]')) tocar();
      if (e.target.closest('[data-lento]')) tocar(true);
      if (e.target.closest('[data-falar]')) {
        const r = await tentarFalar(c.en, $('#resultado-fala', el), e.target.closest('[data-falar]'));
        if (r) revelar();
      }
      if (e.target.closest('[data-mostrar]')) revelar();
      const n = e.target.closest('[data-nota]');
      if (n) {
        const nota = Number(n.dataset.nota);
        const ok = avaliar(c, nota);
        if (!ok) { errados.add(c.id); fila.push(c); } else { feitos++; errados.delete(c.id); }
        salvar();
        cartao();
      }
    };
    function revelar() {
      $('.resposta', el).hidden = false;
      if (!ouvir) tocar();
      $('#acoes', el).innerHTML = `
        <div class="notas">
          <button data-nota="0" class="n0">Errei</button>
          <button data-nota="1" class="n1">Difícil</button>
          <button data-nota="2" class="n2">Lembrei</button>
          <button data-nota="3" class="n3">Fácil</button>
        </div>`;
    }
  }
  cartao();
}

// microfone: ele fala, o app compara e pinta as palavras
async function tentarFalar(alvo, saida, botao) {
  const textoOriginal = botao?.innerHTML;
  if (botao) { botao.classList.add('gravando'); botao.innerHTML = `${ICON.mic} Ouvindo…`; }
  try {
    const alts = await ouvirUsuario();
    if (!alts.length) { saida.innerHTML = `<p class="aviso">Não ouvi nada. Toque e fale depois do sinal.</p>`; return null; }
    const r = comparar(alvo, alts);
    const pct = Math.round(r.nota * 100);
    const msg = pct >= 90 ? 'Perfeito!' : pct >= 70 ? 'Muito bom!' : pct >= 45 ? 'Quase lá' : 'Tente de novo, mais devagar';
    saida.innerHTML = `<div class="fala-res ${pct >= 70 ? 'bom' : 'meh'}">
      <p class="fala-palavras">${r.palavras.map((p, i) => `<span class="${r.marcas[i] ? 'ok' : 'erro'}">${esc(p)}</span>`).join(' ')}</p>
      <p class="fala-nota"><b>${msg}</b> · ${pct}%</p>
      <p class="pequeno">Entendi: “${esc(r.dito)}”</p></div>`;
    return r;
  } catch (err) {
    const m = err.message;
    saida.innerHTML = `<p class="aviso">${m === 'not-allowed' || m === 'service-not-allowed'
      ? 'O microfone foi bloqueado. Libere o microfone e o reconhecimento de fala (Ditado) nos Ajustes do iPhone para este site.'
      : m === 'sem-suporte' ? 'Este navegador não reconhece fala. Use o botão de gravar.' : 'Não consegui ouvir (' + esc(m) + '). Tente de novo.'}</p>`;
    return null;
  } finally {
    if (botao) { botao.classList.remove('gravando'); botao.innerHTML = textoOriginal; }
  }
}

// plano B sem reconhecimento: grava, toca a sua e a original
function gravadorComparar(alvo, container) {
  container.innerHTML = `<button class="btn secundario" data-gravar>${ICON.mic} Gravar minha voz</button><div class="gravacao"></div>`;
  let rec = null;
  container.onclick = async e => {
    const b = e.target.closest('[data-gravar]');
    if (!b) return;
    if (!rec) {
      try { rec = await gravar(); } catch { $('.gravacao', container).innerHTML = '<p class="aviso">Libere o microfone para gravar.</p>'; return; }
      b.classList.add('gravando'); b.innerHTML = `${ICON.mic} Parar`;
    } else {
      const blob = await rec.parar(); rec = null;
      b.classList.remove('gravando'); b.innerHTML = `${ICON.mic} Gravar de novo`;
      const url = URL.createObjectURL(blob);
      $('.gravacao', container).innerHTML = `<p class="pequeno">Ouça a original e depois a sua:</p>
        <div class="linha"><button class="chip" data-orig>Original</button><audio controls src="${url}"></audio></div>`;
      $('[data-orig]', container).onclick = ev => { ev.stopPropagation(); falar(alvo); };
    }
  };
}

function blocoFalar(alvo) {
  return temReconhecimento
    ? `<button class="btn secundario" data-repetir>${ICON.mic} Repetir em voz alta</button><div class="saida-fala"></div>`
    : `<div class="gravador"></div>`;
}
function ligarFalar(el, alvo) {
  if (!temReconhecimento) { const g = $('.gravador', el); if (g) gravadorComparar(alvo, g); return; }
  const b = $('[data-repetir]', el);
  if (b) b.onclick = () => tentarFalar(alvo, $('.saida-fala', el), b);
}

// ── Frases novas ───────────────────────────────────
function etapaFrases(el, sess, et, proxima) {
  const frases = sess.dia.frases;
  let i = 0;
  function mostrarFrase() {
    const [en, pt, nota] = frases[i];
    el.innerHTML = `
      <p class="contador">Frase ${i + 1} de ${frases.length}</p>
      <div class="flash">
        <p class="frase-en grande">${esc(en)}</p>
        <p class="frase-pt-menor">${esc(pt)}</p>
        ${nota ? `<p class="nota">${esc(nota)}</p>` : ''}
        <div class="botoes-som"><button class="btn-som" data-som>${ICON.som}</button><button class="btn-som pequeno" data-lento aria-label="Mais devagar" title="Mais devagar">${ICON.lento}</button></div>
        <p class="pequeno centro">Ouça, depois repita em voz alta copiando o ritmo.</p>
        ${blocoFalar(en)}
      </div>
      <div class="acoes"><button class="btn primario" data-prox>${i + 1 < frases.length ? 'Próxima' : 'Continuar'}</button></div>`;
    falar(en);
    ligarFalar(el, en);
    $('[data-som]', el).onclick = () => falar(en);
    $('[data-lento]', el).onclick = () => falar(en, { lento: true });
    $('[data-prox]', el).onclick = () => {
      if (++i < frases.length) mostrarFrase();
      else { frases.forEach(f => adicionarFrase(f[0], f[1], f[2] || '', 'Dia ' + sess.dia.dia)); salvar(); proxima(); }
    };
  }
  mostrarFrase();
}

// ── Ouvir o diálogo ────────────────────────────────
function vozDe(dialogo, quem) {
  const primeiro = dialogo.falas[0][0];
  return quem === primeiro ? 'a' : 'b';
}

async function tocarDialogo(dialogo, { lento = false, aoTrocar } = {}) {
  tocarDialogo.cancelado = false;
  for (let k = 0; k < dialogo.falas.length; k++) {
    if (tocarDialogo.cancelado) break;
    aoTrocar?.(k);
    const [quem, en] = dialogo.falas[k];
    await falar(en, { lento, personagem: vozDe(dialogo, quem), quem });
    await new Promise(r => setTimeout(r, 250));
  }
  aoTrocar?.(-1);
}

function etapaOuvir(el, sess, et, proxima) {
  const dlg = sess.dia.dialogo;
  const opcoes = embaralhar(dlg.opcoes.map((o, k) => ({ o, certa: k === dlg.certa })));
  limpar = () => { tocarDialogo.cancelado = true; };
  el.innerHTML = `
    <div class="flash">
      <p class="rotulo">${esc(dlg.titulo)}</p>
      <h3>Primeiro, só ouça. Sem ler.</h3>
      <p class="pequeno">Não se preocupe se não entender tudo. Tente pegar a ideia geral.</p>
      <div class="botoes-som"><button class="btn-som" data-tocar>${ICON.som}</button><button class="btn-som pequeno" data-lento aria-label="Mais devagar" title="Mais devagar">${ICON.lento}</button></div>
      <div class="pergunta" hidden>
        <p class="q">${esc(dlg.pergunta)}</p>
        <div class="opcoes">${opcoes.map((x, k) => `<button class="opcao" data-op="${k}">${esc(x.o)}</button>`).join('')}</div>
      </div>
    </div>`;
  let ouviu = false;
  const tocar = lento => tocarDialogo(dlg, { lento }).then(() => { if (!ouviu) { ouviu = true; $('.pergunta', el).hidden = false; } });
  $('[data-tocar]', el).onclick = () => tocar(false);
  $('[data-lento]', el).onclick = () => tocar(true);
  tocar(false);
  setTimeout(() => { $('.pergunta', el) && ($('.pergunta', el).hidden = false); }, 9000);
  $('.opcoes', el).onclick = e => {
    const b = e.target.closest('[data-op]');
    if (!b) return;
    const x = opcoes[Number(b.dataset.op)];
    $$('.opcao', el).forEach((o, k) => { o.disabled = true; if (opcoes[k].certa) o.classList.add('certa'); });
    if (!x.certa) b.classList.add('errada');
    tocarDialogo.cancelado = true; parar();
    setTimeout(() => transcricao(x.certa), 900);
  };

  function transcricao(acertou) {
    const mostrarPt = (S.nivel || 2) <= 2;
    el.innerHTML = `
      <p class="feedback ${acertou ? 'bom' : 'meh'}">${acertou ? 'Isso! Você entendeu.' : 'Não foi dessa vez. Leia e ouça de novo.'}</p>
      <div class="dialogo ${mostrarPt ? '' : 'sem-pt'}">
        ${dlg.falas.map(([quem, en, pt], k) => `
          <button class="fala ${quem === 'Marcelo' ? 'eu' : ''}" data-linha="${k}">
            <span class="quem">${esc(quem)}</span>
            <span class="en">${esc(en)}</span>
            <span class="pt">${esc(pt)}</span>
          </button>`).join('')}
      </div>
      <p class="pequeno centro">Toque numa fala para ouvir de novo.</p>
      <div class="dica"><p class="rotulo">Inglês de verdade</p><p>${esc(sess.dia.dica)}</p></div>
      <div class="acoes">
        <button class="btn secundario" data-pt>${mostrarPt ? 'Esconder' : 'Mostrar'} tradução</button>
        <button class="btn secundario" data-tudo>${ICON.som} Ouvir tudo</button>
        <button class="btn primario" data-prox>Continuar</button>
      </div>`;
    const marcar = k => $$('.fala', el).forEach((f, j) => f.classList.toggle('tocando', j === k));
    el.onclick = e => {
      const l = e.target.closest('[data-linha]');
      if (l) { const [quem, en] = dlg.falas[l.dataset.linha]; marcar(Number(l.dataset.linha)); falar(en, { personagem: vozDe(dlg, quem), quem }).then(() => marcar(-1)); }
      if (e.target.closest('[data-pt]')) { const d = $('.dialogo', el); d.classList.toggle('sem-pt'); e.target.closest('[data-pt]').textContent = d.classList.contains('sem-pt') ? 'Mostrar tradução' : 'Esconder tradução'; }
      if (e.target.closest('[data-tudo]')) tocarDialogo(dlg, { aoTrocar: marcar });
      if (e.target.closest('[data-prox]')) { tocarDialogo.cancelado = true; proxima(); }
    };
  }
}

// ── Falar: shadowing das falas do Marcelo ──────────
function etapaFalar(el, sess, et, proxima) {
  const dlg = sess.dia.dialogo;
  const linhas = dlg.falas.filter(f => f[0] === 'Marcelo').slice(-3);
  let i = 0;
  function mostrarLinha() {
    const [, en, pt] = linhas[i];
    el.innerHTML = `
      <p class="contador">Sua fala ${i + 1} de ${linhas.length}</p>
      <div class="flash">
        <p class="rotulo">Você é o Marcelo na cena. Ouça e fale junto.</p>
        <p class="frase-en grande">${esc(en)}</p>
        <p class="frase-pt-menor">${esc(pt)}</p>
        <div class="botoes-som"><button class="btn-som" data-som>${ICON.som}</button><button class="btn-som pequeno" data-lento aria-label="Mais devagar" title="Mais devagar">${ICON.lento}</button></div>
        ${blocoFalar(en)}
      </div>
      <div class="acoes"><button class="btn primario" data-prox>${i + 1 < linhas.length ? 'Próxima' : 'Continuar'}</button></div>`;
    falar(en, { personagem: vozDe(dlg, 'Marcelo'), quem: 'Marcelo' });
    ligarFalar(el, en);
    $('[data-som]', el).onclick = () => falar(en, { personagem: vozDe(dlg, 'Marcelo'), quem: 'Marcelo' });
    $('[data-lento]', el).onclick = () => falar(en, { lento: true, personagem: vozDe(dlg, 'Marcelo'), quem: 'Marcelo' });
    $('[data-prox]', el).onclick = () => (++i < linhas.length ? mostrarLinha() : proxima());
  }
  if (!linhas.length) return proxima();
  mostrarLinha();
}

// ── Cena (YouTube) ─────────────────────────────────
let ytPronto = null;
function carregarYT() {
  if (ytPronto) return ytPronto;
  ytPronto = new Promise(res => {
    if (window.YT?.Player) return res();
    window.onYouTubeIframeAPIReady = () => res();
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(s);
  });
  return ytPronto;
}

function playerCena(el, cena, { aoTerminar } = {}) {
  el.innerHTML = `
    <div class="cena">
      <p class="rotulo">${esc(cena.serie || 'Minha cena')}${cena.canal ? ' · canal oficial ' + esc(cena.canal) : ''}</p>
      <h3>${esc(cena.titulo)}</h3>
      ${cena.contexto ? `<p>${esc(cena.contexto)}</p>` : ''}
      <div class="video"><div id="yt"></div></div>
      <div class="controles">
        <button class="chip" data-v="-5">⟲ 5s</button>
        <button class="chip" data-vel>Velocidade 1x</button>
        <button class="chip" data-cc>Legenda: desligada</button>
      </div>
      <a class="pequeno link" href="https://www.youtube.com/watch?v=${esc(cena.id)}" target="_blank" rel="noopener">Não carregou? Abrir no YouTube</a>
      <ol class="passos-cena">
        <li><b>Assista sem legenda.</b> Só pegue a ideia.</li>
        <li><b>Ligue a legenda em inglês</b> e assista de novo.</li>
        <li><b>Volte 5s</b> nas falas que você não pegou e repita junto (shadowing).</li>
        <li><b>Anote</b> abaixo as expressões que quer aprender. Elas entram na sua revisão.</li>
      </ol>
      ${cena.foco ? `<div class="dica"><p class="rotulo">Preste atenção em</p><ul>${cena.foco.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>` : ''}
      <div class="anotar">
        <p class="rotulo">Minhas expressões desta cena</p>
        <input id="exp-en" placeholder="Em inglês (ex.: That's a shame)" autocapitalize="sentences">
        <input id="exp-pt" placeholder="O que significa (opcional)">
        <button class="btn secundario" data-add>Adicionar à revisão</button>
        <div id="exp-lista"></div>
      </div>
    </div>`;
  let player, vel = 1, cc = false;
  const criar = () => carregarYT().then(() => {
    player?.destroy?.();
    player = new YT.Player($('#yt', el), {
      videoId: cena.id,
      playerVars: { playsinline: 1, rel: 0, modestbranding: 1, start: cena.inicio || 0, ...(cena.fim ? { end: cena.fim } : {}), cc_load_policy: cc ? 1 : 0, cc_lang_pref: 'en', hl: 'en' },
      events: { onStateChange: e => { if (e.data === 0) aoTerminar?.(); } },
    });
  });
  criar();
  limpar = () => { try { player?.destroy(); } catch {} };
  const adicionadas = [];
  el.onclick = e => {
    const v = e.target.closest('[data-v]');
    if (v && player?.getCurrentTime) player.seekTo(Math.max(0, player.getCurrentTime() - 5), true);
    const b = e.target.closest('[data-vel]');
    if (b && player?.setPlaybackRate) { vel = vel === 1 ? 0.75 : vel === 0.75 ? 0.5 : 1; player.setPlaybackRate(vel); b.textContent = `Velocidade ${vel}x`; }
    const c = e.target.closest('[data-cc]');
    if (c) {
      cc = !cc; c.textContent = `Legenda: ${cc ? 'inglês' : 'desligada'}`;
      const t = player?.getCurrentTime?.() || 0;
      cena = { ...cena, inicio: Math.floor(t) };
      criar();
    }
    if (e.target.closest('[data-add]')) {
      const en = $('#exp-en', el).value.trim(), pt = $('#exp-pt', el).value.trim();
      if (!en) return;
      adicionarFrase(en, pt || '(da cena: ' + cena.titulo + ')', '', 'Cena');
      S.minhasFrases = (S.minhasFrases || 0) + 1;
      salvar();
      adicionadas.push(en);
      $('#exp-en', el).value = ''; $('#exp-pt', el).value = '';
      $('#exp-lista', el).innerHTML = adicionadas.map(a => `<p class="pequeno">✓ ${esc(a)}</p>`).join('');
    }
  };
}

function etapaCena(el, sess, et, proxima) {
  const cena = CENAS[sess.dia.cena] || CENAS[0];
  const alvo = document.createElement('div');
  el.append(alvo);
  playerCena(alvo, cena);
  const acoes = document.createElement('div');
  acoes.className = 'acoes';
  acoes.innerHTML = `<button class="btn primario">Terminei a cena</button>`;
  acoes.onclick = proxima;
  el.append(acoes);
}

// ── Conversa (dentro da sessão) ────────────────────
function etapaConversa(el, sess, et, proxima) {
  const semana = sess.dia.semana;
  const cen = CENARIOS.find(c => c.semana === semana) || CENARIOS.find(c => c.id === 'livre');
  chat(el, cen, { aoConcluir: proxima, naSessao: true });
}

// ── Diário de voz ──────────────────────────────────
function etapaDiario(el, sess, et, proxima) {
  gravadorDiario(el, 'Fale por 1 minuto em inglês: quem você é, o que faz, do que gosta e por que está aprendendo inglês. Depois compare com a gravação do começo.', proxima);
}

function gravadorDiario(el, instrucao, aoFim, { botaoPular = 'Pular' } = {}) {
  el.innerHTML = `
    <div class="flash">
      <p class="rotulo">Diário de voz</p>
      <h3>Grave você falando inglês</h3>
      <p>${esc(instrucao)}</p>
      <p class="pequeno">Fica guardado só neste aparelho. No fim do ano você compara e ouve o quanto evoluiu.</p>
      <div class="centro"><button class="btn-gravar" data-gravar>${ICON.mic}</button><p class="tempo" id="tempo">Toque para gravar</p></div>
      <div id="previa"></div>
    </div>
    <div class="acoes"><button class="btn secundario" data-pular>${esc(botaoPular)}</button></div>`;
  let rec = null, t0 = 0, timer = null;
  limpar = () => { clearInterval(timer); rec?.parar(); };
  $('[data-pular]', el).onclick = aoFim;
  $('[data-gravar]', el).onclick = async () => {
    const b = $('[data-gravar]', el);
    if (!rec) {
      try { rec = await gravar(); } catch { $('#tempo', el).textContent = 'Libere o microfone para gravar.'; return; }
      t0 = Date.now(); b.classList.add('gravando');
      timer = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); $('#tempo', el).textContent = `Gravando… ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; if (s >= 120) b.click(); }, 250);
    } else {
      clearInterval(timer);
      const blob = await rec.parar(); rec = null;
      b.classList.remove('gravando');
      $('#tempo', el).textContent = 'Gravado!';
      await salvarDiario(hoje(), blob, instrucao.slice(0, 60));
      $('#previa', el).innerHTML = `<audio controls src="${URL.createObjectURL(blob)}"></audio>`;
      $('.acoes', el).innerHTML = `<button class="btn primario">Salvar e continuar</button>`;
      $('.acoes button', el).onclick = aoFim;
    }
  };
}

// ── Fim ────────────────────────────────────────────
function etapaFim(el, sess) {
  const min = Math.max(1, Math.min(45, Math.round((Date.now() - sess.inicio) / 60000)));
  const d = hoje();
  const reg = S.feitos[d] || { dia: 0, min: 0, imersao: 0 };
  reg.min = (reg.min || 0) + min;
  delete reg.soImersao;
  if (sess.dia) {
    reg.dia = Math.max(reg.dia || 0, sess.dia.dia);
    if (sess.extra) reg.extra = true;
    S.dia = Math.max(S.dia, sess.dia.dia + 1);
  }
  S.feitos[d] = reg;
  if (!S.inicio) S.inicio = d;
  salvar();
  const seq = sequencia();
  const prox = TRILHA[S.dia - 1];
  el.innerHTML = `
    <div class="fim">
      <div class="selo">✓</div>
      <h2>${sess.avulsa ? 'Revisão feita!' : 'Sessão concluída!'}</h2>
      <p class="grande-num">${seq} ${seq === 1 ? 'dia seguido' : 'dias seguidos'}</p>
      <p>${min} min de estudo registrados hoje.</p>
      ${sess.dia ? `<div class="cartao"><p class="rotulo">Missão de imersão</p><p>${esc(sess.dia.missao)}</p><p class="pequeno">Quando fizer, registre os minutos na tela inicial.</p></div>` : ''}
      ${prox && !sess.avulsa ? `<p class="pequeno">Amanhã: <b>${esc(prox.titulo)}</b></p>` : ''}
      <button class="btn primario grande" data-fim>Voltar ao início</button>
    </div>`;
  $('[data-fim]', el).onclick = () => aba('hoje');
}

// ══════════════════════════════════════════════════
// Conversar
// ══════════════════════════════════════════════════
function semanaAtual() {
  const d = Math.min(S.dia, TRILHA.length);
  return Math.min(3, Math.floor((d - 1) / 7));
}

function telaConversar() {
  const sem = semanaAtual();
  mostrar(`
    <header class="topo"><div><p class="data">Treino de conversa</p><h1>Conversar</h1></div></header>
    <p class="intro">Uma conversa de verdade, por voz ou digitando. O parceiro corrige você em português quando algo soa estranho.</p>
    ${CENARIOS.map(c => {
      const liberado = c.semana <= sem;
      return `<button class="linha-cenario ${liberado ? '' : 'bloq'}" data-c="${c.id}" ${liberado ? '' : 'disabled'}>
        <span><b>${esc(c.titulo)}</b><small>${liberado ? esc(c.abertura) : 'Libera na semana ' + (c.semana + 1)}</small></span><span>›</span></button>`;
    }).join('')}
    ${!S.config.apiKey ? `<div class="cartao"><p class="rotulo">Para conversar aqui dentro</p><p>Coloque sua chave da API do Claude em <b>Progresso → Ajustes</b>. Sem chave, você ainda pode copiar o roteiro e conversar por voz no app do Claude.</p></div>` : ''}
  `);
  tela.onclick = e => {
    const b = e.target.closest('[data-c]');
    if (!b) return;
    const cen = CENARIOS.find(c => c.id === b.dataset.c);
    mostrar(`<div class="sessao"><div class="sessao-topo"><button class="icone" data-voltar>${ICON.voltar}</button><span class="etapa-nome">${esc(cen.titulo)}</span></div><div id="chat-area"></div></div>`, { semNav: true });
    $('[data-voltar]').onclick = () => aba('conversar');
    chat($('#chat-area'), cen, {});
  };
}

function chat(el, cen, { aoConcluir, naSessao }) {
  const historico = [{ role: 'user', content: '(Start the role-play.)' }, { role: 'assistant', content: cen.abertura }];
  let lerEmVoz = true, ocupado = false;
  el.innerHTML = `
    <div class="chat">
      <div class="cartao chat-cab">
        <p class="rotulo">Cenário</p><p><b>${esc(cen.titulo)}</b></p>
        <p class="pequeno">${naSessao ? 'Troque pelo menos 5 mensagens. ' : ''}Fale com o microfone ou digite. Se travar, escreva em português que ele te ajuda.</p>
        ${!S.config.apiKey ? `<div class="sem-chave">
          <p>Você ainda não colocou a chave da API. Dá pra fazer essa conversa por voz no app do Claude:</p>
          <button class="btn secundario" data-copiar>Copiar roteiro da conversa</button>
          <p class="pequeno">Abra o app do Claude, cole o roteiro, toque no ícone de voz e converse. Volte aqui quando terminar.</p>
        </div>` : ''}
      </div>
      <div class="mensagens" id="msgs"></div>
      ${S.config.apiKey ? `<div class="entrada">
        ${temReconhecimento ? `<button class="icone mic" data-mic aria-label="Falar">${ICON.mic}</button>` : ''}
        <textarea id="txt" rows="1" placeholder="Escreva em inglês…"></textarea>
        <button class="btn primario enviar" data-enviar>Enviar</button>
      </div>
      <label class="pequeno ler"><input type="checkbox" id="ler" checked> Ler as respostas em voz alta</label>` : ''}
      ${aoConcluir ? `<div class="acoes"><button class="btn primario" data-concluir>${S.config.apiKey ? 'Terminar conversa' : 'Já conversei, concluir'}</button></div>` : ''}
    </div>`;
  const msgs = $('#msgs', el);
  const bolha = (quem, texto, dica) => {
    const d = document.createElement('div');
    d.className = 'msg ' + quem;
    d.innerHTML = `<p>${esc(texto)}</p>${dica ? `<div class="msg-dica">💡 ${esc(dica)}</div>` : ''}${quem === 'ia' ? `<button class="mini" data-ouvir>${ICON.som}</button>` : ''}`;
    d.dataset.texto = texto;
    msgs.append(d);
    d.scrollIntoView({ block: 'end', behavior: 'smooth' });
    return d;
  };
  bolha('ia', cen.abertura);
  if (S.config.apiKey && lerEmVoz) falar(cen.abertura, { personagem: 'b' });

  async function enviar(texto) {
    texto = texto.trim();
    if (!texto || ocupado) return;
    ocupado = true;
    bolha('eu', texto);
    historico.push({ role: 'user', content: texto });
    const b = bolha('ia', '…');
    b.classList.add('pensando');
    try {
      const resp = await responder(cen, historico, parcial => { $('p', b).textContent = separar(parcial).ingles || '…'; });
      historico.push({ role: 'assistant', content: resp });
      const { ingles, dica } = separar(resp);
      b.remove();
      bolha('ia', ingles, dica);
      if ($('#ler', el)?.checked) falar(ingles, { personagem: 'b' });
    } catch (err) {
      historico.pop();
      b.classList.remove('pensando');
      b.classList.add('erro');
      $('p', b).textContent = mensagemDeErro(err);
    } finally { ocupado = false; }
  }

  el.onclick = async e => {
    if (e.target.closest('[data-ouvir]')) falar(e.target.closest('.msg').dataset.texto, { personagem: 'b' });
    if (e.target.closest('[data-enviar]')) { const t = $('#txt', el); enviar(t.value); t.value = ''; }
    if (e.target.closest('[data-copiar]')) {
      try { await navigator.clipboard.writeText(roteiroParaApp(cen)); e.target.closest('[data-copiar]').textContent = 'Copiado! Agora cole no app do Claude'; }
      catch { prompt('Copie o roteiro:', roteiroParaApp(cen)); }
    }
    if (e.target.closest('[data-concluir]')) aoConcluir?.();
    const mic = e.target.closest('[data-mic]');
    if (mic) {
      mic.classList.add('gravando');
      try { const alts = await ouvirUsuario(); if (alts[0]) enviar(alts[0]); }
      catch (err) { bolha('ia', err.message === 'not-allowed' ? 'Libere o microfone e o Ditado nos Ajustes do iPhone.' : 'Não consegui ouvir. Tente de novo ou digite.'); }
      finally { mic.classList.remove('gravando'); }
    }
  };
  $('#txt', el)?.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); enviar(e.target.value); e.target.value = ''; } });
  limpar = () => {};
}

// ══════════════════════════════════════════════════
// Cenas
// ══════════════════════════════════════════════════
function idDoYoutube(url) {
  const m = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  const t = url.match(/[?&]t=(\d+)/);
  return m ? { id: m[1], inicio: t ? Number(t[1]) : 0 } : null;
}

function telaCenas() {
  const todas = [...CENAS, ...S.cenasMinhas];
  mostrar(`
    <header class="topo"><div><p class="data">Ouvido treinado com série de verdade</p><h1>Cenas</h1></div></header>
    <p class="intro">Cenas oficiais de séries, publicadas pelos próprios canais no YouTube. Assista, ligue a legenda em inglês, volte, repita.</p>
    <div class="grade-cenas">
      ${todas.map((c, k) => `<button class="cena-item" data-k="${k}">
        <img src="https://i.ytimg.com/vi/${esc(c.id)}/mqdefault.jpg" alt="" loading="lazy">
        <span><small>${esc(c.serie || 'Minha cena')}</small><b>${esc(c.titulo)}</b></span></button>`).join('')}
    </div>
    <section class="cartao">
      <p class="rotulo">Adicionar uma cena</p>
      <p class="pequeno">Achou uma cena boa no YouTube (de preferência do canal oficial da série)? Cole o link aqui. Se o link tiver o tempo (&t=), a cena começa ali.</p>
      <input id="url-cena" placeholder="https://youtube.com/watch?v=…" inputmode="url">
      <input id="titulo-cena" placeholder="Nome da cena (ex.: Friends – pedindo café)">
      <button class="btn secundario" data-nova>Adicionar</button>
      <p class="aviso" id="erro-cena" hidden></p>
    </section>`);
  tela.onclick = e => {
    const b = e.target.closest('[data-k]');
    if (b) {
      const cena = todas[Number(b.dataset.k)];
      mostrar(`<div class="sessao"><div class="sessao-topo"><button class="icone" data-voltar>${ICON.voltar}</button><span class="etapa-nome">Cena</span></div><div id="cena-area"></div></div>`, { semNav: true });
      $('[data-voltar]').onclick = () => aba('cenas');
      playerCena($('#cena-area'), cena);
    }
    if (e.target.closest('[data-nova]')) {
      const r = idDoYoutube($('#url-cena').value);
      if (!r) { const er = $('#erro-cena'); er.hidden = false; er.textContent = 'Não reconheci esse link do YouTube.'; return; }
      S.cenasMinhas.push({ ...r, titulo: $('#titulo-cena').value.trim() || 'Minha cena' });
      salvar(); telaCenas();
    }
  };
}

// ══════════════════════════════════════════════════
// Progresso
// ══════════════════════════════════════════════════
async function telaProgresso() {
  const h = horas();
  const seq = sequencia();
  const diasFeitos = Object.values(S.feitos).filter(f => f.min).length;
  // mapa das últimas 15 semanas
  const celulas = [];
  const fim = hoje();
  const dow = (new Date().getDay() + 6) % 7;
  const inicio = somarDias(fim, -(14 * 7 + dow));
  for (let k = 0; k <= 14 * 7 + dow; k++) {
    const d = somarDias(inicio, k);
    const f = S.feitos[d];
    const nivel = !f ? 0 : f.min && f.imersao ? 3 : f.min ? 2 : 1;
    celulas.push(`<i class="h${nivel}" title="${d}"></i>`);
  }
  const vozes = listarVozes();
  mostrar(`
    <header class="topo"><div><p class="data">Seu ano de inglês</p><h1>Progresso</h1></div></header>
    <div class="stats">
      <div><b>${seq}</b><span>dias seguidos</span></div>
      <div><b>${diasFeitos}</b><span>dias estudados</span></div>
      <div><b>${fmtH(h.total)}</b><span>de inglês</span></div>
      <div><b>${frasesAprendidas()}</b><span>frases firmes</span></div>
    </div>
    <section class="cartao"><p class="rotulo">Últimas 15 semanas</p><div class="mapa">${celulas.join('')}</div>
      <p class="pequeno legenda"><i class="h1"></i>imersão <i class="h2"></i>estudo <i class="h3"></i>os dois</p></section>

    <section class="cartao">
      <p class="rotulo">A trilha de 2027</p>
      <ol class="ano">${ANO.map(m => `<li class="${m.pronto ? 'pronto' : ''}"><b>${m.nome}</b><span>${esc(m.tema)}</span></li>`).join('')}</ol>
      <p class="pequeno">Cada mês novo é montado com você ao longo do ano, de acordo com o seu ritmo. Jan–fev de 2028: polimento antes da viagem.</p>
    </section>

    <section class="cartao">
      <p class="rotulo">Janeiro, dia a dia</p>
      <div class="dias">${TRILHA.map(d => `<button class="dia ${d.dia < S.dia ? 'ok' : d.dia === S.dia ? 'agora' : ''} t-${d.tipo}" data-dia="${d.dia}" ${d.dia <= S.dia && d.tipo === 'licao' ? '' : 'disabled'} title="${esc(d.titulo)}">${d.dia}</button>`).join('')}</div>
      <p class="pequeno">Toque num dia já feito para rever a lição. Quadrados escuros: cinema e revisão.</p>
    </section>

    <section class="cartao" id="lembretes"><p class="rotulo">Lembretes diários</p><p class="pequeno">Carregando…</p></section>

    <section class="cartao" id="diario"><p class="rotulo">Diário de voz</p><p class="pequeno">Carregando…</p></section>

    <section class="cartao ajustes">
      <p class="rotulo">Ajustes</p>
      <p class="pequeno">As lições, diálogos e testes usam vozes naturais gravadas, com sotaque americano e britânico.</p>
      <label>Voz do aparelho (usada só nas respostas da conversa)
        <select id="voz">${vozes.map(v => `<option ${v.name === S.config.voz ? 'selected' : ''}>${esc(v.name)}</option>`).join('') || '<option>Padrão do aparelho</option>'}</select></label>
      <p class="pequeno">Para a conversa soar menos robótica, no iPhone vá em Ajustes → Acessibilidade → Conteúdo Falado → Vozes → Inglês e baixe uma voz "Premium" (Ava ou Zoe). Depois escolha ela aqui.</p>
      <label>Velocidade da voz: <b id="vel-num">${S.config.velocidade}</b>
        <input type="range" id="vel" min="0.6" max="1.2" step="0.05" value="${S.config.velocidade}"></label>
      <button class="btn secundario" data-testar>${ICON.som} Testar voz</button>
      <hr>
      <label>Chave da API do Claude (para a conversa)
        <input id="chave" type="password" placeholder="sk-ant-…" value="${esc(S.config.apiKey)}" autocomplete="off"></label>
      <label>Modelo
        <select id="modelo">
          <option value="claude-opus-5-5" ${S.config.modelo === 'claude-opus-5-5' ? 'selected' : ''}>Claude Opus 5.5 (melhor conversa)</option>
          <option value="claude-sonnet-5-5" ${S.config.modelo === 'claude-sonnet-5-5' ? 'selected' : ''}>Claude Sonnet 5.5 (equilíbrio)</option>
          <option value="claude-haiku-5-5" ${S.config.modelo === 'claude-haiku-5-5' ? 'selected' : ''}>Claude Haiku 5.5 (mais barato)</option>
        </select></label>
      <p class="pequeno">Crie a chave em platform.claude.com → API Keys. Ela fica guardada só neste aparelho. O uso é cobrado na sua conta da API, por mensagem.</p>
      <hr>
      <div class="linha-btn">
        <button class="btn secundario" data-exportar>Baixar backup</button>
        <label class="btn secundario">Restaurar backup<input type="file" id="importar" accept=".json" hidden></label>
      </div>
      <p class="pequeno">Faça backup de vez em quando: o progresso fica salvo só neste aparelho.</p>
      <div class="linha-btn">
        <button class="btn secundario" data-teste>Refazer teste de nível</button>
        <button class="btn perigo" data-reset>Zerar tudo</button>
      </div>
      <p class="pequeno">Use "Zerar tudo" no dia 1º de janeiro se você testou o app antes.</p>
    </section>
  `);

  montarLembretes();

  listarDiario().then(itens => {
    const box = $('#diario');
    if (!box) return;
    box.innerHTML = `<p class="rotulo">Diário de voz</p>` + (itens.length
      ? itens.sort((a, b) => a.data.localeCompare(b.data)).map(it => `<div class="diario-item"><p><b>${new Date(it.data + 'T12:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}</b></p><audio controls src="${URL.createObjectURL(it.blob)}"></audio></div>`).join('')
      : '<p class="pequeno">Nenhuma gravação ainda. A primeira é no início, a próxima no dia 31.</p>')
      + `<button class="btn secundario" data-gravar-diario>Gravar agora</button>`;
  }).catch(() => {});

  tela.onclick = e => {
    if (e.target.closest('[data-testar]')) falar("Hi! I'm your English voice. How does this sound?");
    if (e.target.closest('[data-exportar]')) {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' }));
      a.download = `fluente-backup-${hoje()}.json`;
      a.click();
    }
    if (e.target.closest('[data-teste]')) telaTeste(() => aba('progresso'));
    if (e.target.closest('[data-reset]') && confirm('Apagar todo o progresso deste aparelho? Isso não tem volta (a não ser que você tenha um backup).')) { resetar(); boasVindas(); }
    const d = e.target.closest('[data-dia]');
    if (d) { const dia = TRILHA[Number(d.dataset.dia) - 1]; rodarSessao({ dia, etapas: [{ tipo: 'frases' }, { tipo: 'ouvir' }, { tipo: 'falar' }, { tipo: 'fim' }], i: 0, inicio: Date.now(), extra: true }); }
    if (e.target.closest('[data-gravar-diario]')) {
      mostrar(`<div class="sessao"><div class="sessao-topo"><button class="icone" data-voltar>${ICON.voltar}</button><span class="etapa-nome">Diário de voz</span></div><div id="g"></div></div>`, { semNav: true });
      $('[data-voltar]').onclick = () => aba('progresso');
      gravadorDiario($('#g'), 'Fale em inglês por 1 minuto sobre o seu dia, seu trabalho ou seus planos de viagem.', () => aba('progresso'), { botaoPular: 'Voltar' });
    }
  };
  $('#voz').onchange = e => { S.config.voz = e.target.value; salvar(); falar('This is the voice for our conversations.'); };
  $('#vel').oninput = e => { S.config.velocidade = Number(e.target.value); $('#vel-num').textContent = e.target.value; salvar(); };
  $('#chave').onchange = e => { S.config.apiKey = e.target.value.trim(); salvar(); };
  $('#modelo').onchange = e => { S.config.modelo = e.target.value; salvar(); };
  $('#importar').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try { importar(await f.text()); alert('Backup restaurado!'); aba('hoje'); } catch (err) { alert(err.message); }
  };
}

async function montarLembretes() {
  const box = $('#lembretes');
  if (!box) return;
  const topo = `<p class="rotulo">Lembretes diários</p><p>Avisos às <b>7h30</b>, <b>12h</b> e <b>20h</b>. Se você já estudou, o aviso vira uma sugestão de imersão em vez de cobrança.</p>`;
  const sit = situacao();
  if (sit === 'instalar') {
    box.innerHTML = topo + `<div class="dica"><p><b>Primeiro instale o app no iPhone:</b> no Safari, toque em Compartilhar (o quadrado com a seta) → <b>Adicionar à Tela de Início</b>. Depois abra o Fluente pelo ícone e volte aqui.</p></div>`;
    return;
  }
  if (sit === 'sem-suporte') { box.innerHTML = topo + `<p class="aviso">Este navegador não recebe notificações. No iPhone, use o app instalado na tela inicial (iOS 16.4 ou mais novo).</p>`; return; }
  if (sit === 'bloqueado') { box.innerHTML = topo + `<p class="aviso">As notificações estão bloqueadas. Ative em Ajustes do iPhone → Notificações → Fluente, depois volte aqui.</p>`; return; }
  const sub = await inscricaoAtual().catch(() => null);
  const mostrarCodigo = cod => {
    box.innerHTML = topo + `<p class="feito-msg">✓ Notificações liberadas neste aparelho.</p>
      <p class="pequeno">Último passo, só uma vez: copie o código abaixo e mande para o Claude no Mac. Ele liga os envios nos três horários.</p>
      <textarea class="codigo" readonly rows="3">${esc(cod)}</textarea>
      <button class="btn primario" data-copiar-cod>Copiar código</button>`;
    $('[data-copiar-cod]', box).onclick = async e => {
      try { await navigator.clipboard.writeText(cod); e.target.textContent = 'Copiado!'; } catch { $('.codigo', box).select(); }
    };
  };
  if (sub) return mostrarCodigo(codigo(sub));
  box.innerHTML = topo + `<button class="btn primario" data-ativar>Ativar lembretes</button><p class="aviso" id="erro-lembrete" hidden></p>`;
  $('[data-ativar]', box).onclick = async () => {
    try { mostrarCodigo(await ativar()); }
    catch (err) {
      const e = $('#erro-lembrete', box); e.hidden = false;
      e.textContent = err.message === 'permissao' ? 'Você não permitiu as notificações. Ative em Ajustes do iPhone → Notificações → Fluente.' : 'Não deu certo: ' + err.message;
    }
  };
}

// ══════════════════════════════════════════════════
// Primeira vez: boas-vindas e teste de nível
// ══════════════════════════════════════════════════
function boasVindas() {
  mostrar(`
    <div class="boas-vindas">
      <h1 class="logo">Fluente</h1>
      <p class="sub">Inglês para viver a viagem de 2028, não só sobreviver a ela.</p>
      <div class="cartao">
        <p class="rotulo">Como funciona</p>
        <ol class="metodo">
          <li><b>15 a 20 minutos por dia</b> no app: frases que nativos usam de verdade, diálogos para treinar o ouvido e você falando em voz alta.</li>
          <li><b>A revisão espaçada</b> traz cada frase de volta no dia certo, antes de você esquecer.</li>
          <li><b>Imersão sem esforço:</b> séries, músicas e podcasts em inglês que você já veria. É isso que leva às ~450 horas que a fluência pede.</li>
        </ol>
      </div>
      <button class="btn primario grande" data-teste>Fazer o teste de nível (3 min)</button>
      <button class="btn secundario" data-pular>Pular e começar do básico</button>
    </div>`, { semNav: true });
  $('[data-teste]').onclick = () => telaTeste(() => telaDiarioInicial());
  $('[data-pular]').onclick = () => { S.nivel = 1; S.config.velocidade = 0.8; salvar(); telaDiarioInicial(); };
}

function telaTeste(aoFim) {
  const perguntas = TESTE.map(q => ({ ...q, ops: embaralhar(q.opcoes.map((o, k) => ({ o, certa: k === q.certa }))) }));
  const acertos = { 1: 0, 2: 0, 3: 0, 4: 0 };
  let i = 0;
  function pergunta() {
    const q = perguntas[i];
    if (!q) return resultado();
    mostrar(`
      <div class="sessao">
        <div class="sessao-topo"><span></span><div class="passos">${perguntas.map((_, k) => `<i class="${k < i ? 'ok' : k === i ? 'agora' : ''}"></i>`).join('')}</div><span class="etapa-nome">Teste</span></div>
        <div class="flash">
          ${q.ouvir ? `<p class="rotulo">Ouça</p><div class="botoes-som"><button class="btn-som" data-som>${ICON.som}</button></div>` : '<p class="rotulo">Leia</p>'}
          <p class="q">${esc(q.q)}</p>
          <div class="opcoes">${q.ops.map((x, k) => `<button class="opcao" data-op="${k}">${esc(x.o)}</button>`).join('')}
          <button class="opcao nao-sei" data-op="-1">Não sei</button></div>
        </div>
      </div>`, { semNav: true });
    if (q.ouvir) { falar(q.ouvir, { lento: false }); $('[data-som]').onclick = () => falar(q.ouvir); }
    $('.opcoes').onclick = e => {
      const b = e.target.closest('[data-op]'); if (!b) return;
      const k = Number(b.dataset.op);
      if (k >= 0 && q.ops[k].certa) acertos[q.nivel]++;
      i++; pergunta();
    };
  }
  function resultado() {
    let nivel = 1;
    for (const n of [1, 2, 3, 4]) { if (acertos[n] >= 2) nivel = n; else break; }
    S.nivel = nivel;
    S.config.velocidade = [0, 0.8, 0.9, 1, 1][nivel];
    salvar();
    const nome = ['', 'Iniciante (A1)', 'Básico (A2)', 'Intermediário (B1)', 'Intermediário avançado (B2)'][nivel];
    const texto = [
      '',
      'Você está começando, e tudo bem: janeiro foi feito exatamente para construir a base. As vozes vão mais devagar no começo.',
      'Você já entende bastante coisa solta. O foco agora é juntar as peças e destravar o ouvido para a fala rápida.',
      'Você já tem uma boa base. Janeiro vai ser uma revisão ágil com foco em soar natural e entender nativos.',
      'Você já se vira bem! O app vai te puxar para a fala rápida, gírias e conversas longas. Janeiro vai ser rápido para você.',
    ][nivel];
    mostrar(`
      <div class="boas-vindas">
        <p class="rotulo">Seu ponto de partida</p>
        <h1>${nome}</h1>
        <p>${texto}</p>
        <div class="cartao"><p class="pequeno">Acertos: básico ${acertos[1]}/3 · elementar ${acertos[2]}/3 · intermediário ${acertos[3]}/3 · avançado ${acertos[4]}/3</p></div>
        <button class="btn primario grande" data-ok>Continuar</button>
      </div>`, { semNav: true });
    $('[data-ok]').onclick = aoFim;
  }
  pergunta();
}

function telaDiarioInicial() {
  mostrar(`<div class="sessao"><div id="g"></div></div>`, { semNav: true });
  gravadorDiario($('#g'), 'Antes de começar: grave 1 minuto se apresentando em inglês, do jeito que conseguir. Pode travar, pode misturar português. Em dezembro você vai ouvir isso de novo.', () => aba('hoje'), { botaoPular: 'Pular por agora' });
}

// ══════════════════════════════════════════════════
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {});
if (S.nivel == null) boasVindas(); else aba('hoje');
