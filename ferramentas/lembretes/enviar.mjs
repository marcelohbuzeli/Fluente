// Envia o lembrete do turno para todos os celulares inscritos.
// Roda no GitHub Actions (.github/workflows/lembretes.yml). Segredos: VAPID_PRIVATE, PUSH_SUBSCRIPTIONS.
import webpush from 'web-push';

const PUBLICA = process.env.VAPID_PUBLIC;
const PRIVADA = process.env.VAPID_PRIVATE;
const codigos = (process.env.PUSH_SUBSCRIPTIONS || '').split(/[\s,]+/).filter(Boolean);
if (!PRIVADA || !codigos.length) { console.log('Sem chave ou sem celular inscrito: nada a enviar.'); process.exit(0); }

// turno pelo horário de Brasília (UTC-3), a não ser que venha escolhido à mão
const horaBR = (new Date().getUTCHours() + 21) % 24;
const turno = process.env.TURNO || (horaBR < 10 ? 'manha' : horaBR < 16 ? 'meio' : 'noite');

webpush.setVapidDetails('https://github.com/marcelohbuzeli/Fluente', PUBLICA, PRIVADA);
let falhas = 0;
for (const c of codigos) {
  const sub = JSON.parse(Buffer.from(c.replace(/^FLUENTE-/, ''), 'base64').toString());
  try {
    await webpush.sendNotification(sub, JSON.stringify({ turno }), { TTL: 4 * 3600, urgency: 'high' });
    console.log(`Lembrete "${turno}" enviado.`);
  } catch (e) {
    falhas++;
    console.log(`Falhou (${e.statusCode}): ${e.statusCode === 410 || e.statusCode === 404 ? 'esse celular não está mais inscrito; ative os lembretes de novo no app.' : e.body || e.message}`);
  }
}
if (falhas === codigos.length) process.exit(1);
