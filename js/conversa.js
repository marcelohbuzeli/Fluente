// Parceiro de conversa com o Claude, chamado direto do navegador com a chave dele.
import { S } from './estado.js';

const NIVEIS = { 1: 'A1 (beginner)', 2: 'A2 (elementary)', 3: 'B1 (intermediate)', 4: 'B2 (upper intermediate)' };

export function sistema(cenario) {
  const nivel = NIVEIS[S.nivel || 2];
  return `You are an English conversation partner for Marcelo, a Brazilian (native Portuguese speaker) who runs a marketing agency and is learning English to travel abroad in early 2028. His level is about ${nivel}.

Role-play: you are ${cenario.papel}
Stay in character and keep the conversation going naturally: answer, then ask him something back.

How to talk to him:
- Reply in 1 to 3 short sentences, the way a real person talks out loud (contractions, everyday words). Your reply will be read aloud by a voice, so no emojis, lists or stage directions in the English part.
- Match his level: simple vocabulary and clear sentences, a little above what he uses, so he is challenged but understands.
- If he writes in Portuguese or seems lost, help him say it in English, then continue.

Corrections: after your English reply, if his last message had a mistake or sounded unnatural, add one new line that starts with "💡" and, in Brazilian Portuguese, show the natural way to say it and why, in one or two short sentences. Only correct the most important thing. If his message was fine, do not add that line.`;
}

let SDK = null;
async function cliente() {
  if (!S.config.apiKey) throw new Error('sem-chave');
  if (!SDK) SDK = (await import('https://esm.sh/@anthropic-ai/sdk')).default;
  return new SDK({ apiKey: S.config.apiKey, dangerouslyAllowBrowser: true });
}

// Envia a conversa e vai devolvendo o texto em pedaços (onTexto). Retorna o texto final.
export async function responder(cenario, mensagens, onTexto) {
  const client = await cliente();
  const modelo = S.config.modelo || 'claude-opus-5-5';
  const pedido = {
    model: modelo,
    max_tokens: 1024,
    system: sistema(cenario),
    messages: mensagens,
    output_config: { effort: 'low' },
  };
  const rodar = comFallback => {
    // Opus e Sonnet: se o modelo recusar, o próprio servidor tenta outro modelo
    const s = comFallback
      ? client.beta.messages.stream({ ...pedido, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' })
      : client.messages.stream(pedido);
    s.on('text', (_, total) => onTexto?.(total));
    return s.finalMessage();
  };
  let final;
  const usarFallback = /opus|sonnet/.test(modelo);
  try {
    final = await rodar(usarFallback);
  } catch (e) {
    // se a conta não aceitar o recurso de fallback, tenta o pedido simples
    if (usarFallback && e?.status === 400 && /fallback|beta/i.test(String(e.message))) final = await rodar(false);
    else throw e;
  }
  if (final.stop_reason === 'refusal') throw new Error('recusa');
  return final.content.filter(b => b.type === 'text').map(b => b.text).join('');
}

// separa a fala em inglês da dica em português
export function separar(texto) {
  const i = texto.indexOf('💡');
  if (i < 0) return { ingles: texto.trim(), dica: '' };
  return { ingles: texto.slice(0, i).trim(), dica: texto.slice(i + 2).trim() };
}

export function mensagemDeErro(e) {
  const m = String(e?.message || e);
  if (m === 'sem-chave') return 'Coloque sua chave da API do Claude em Progresso → Ajustes para conversar aqui. Ou use "Conversar no app do Claude".';
  if (e?.status === 401 || /authentication|invalid x-api-key/i.test(m)) return 'A chave da API não foi aceita. Confira em Ajustes.';
  if (e?.status === 429) return 'Muitas mensagens seguidas. Espere alguns segundos e tente de novo.';
  if (e?.status === 529 || e?.status === 503) return 'O Claude está sobrecarregado agora. Tente de novo em instantes.';
  if (m === 'recusa') return 'O Claude não quis responder essa mensagem. Tente dizer de outro jeito.';
  if (/Failed to fetch|NetworkError|Load failed/i.test(m)) return 'Sem internet ou a conexão caiu. Tente de novo.';
  return 'Deu um erro: ' + m;
}

// roteiro para colar no app do Claude (modo de voz), sem precisar de chave
export function roteiroParaApp(cenario) {
  return `${sistema(cenario)}

Start the role-play now with this line: "${cenario.abertura}"`;
}
