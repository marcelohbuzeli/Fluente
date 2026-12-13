// Lembretes diários (7h30, 12h, 20h) por notificação do próprio app (Web Push).
// Quem envia é um agendador no GitHub (.github/workflows/lembretes.yml).
export const CHAVE_PUBLICA = 'BH9FiTevw_K_I4c1l53yFXU2xSWW5A_DjT_GOzr7OoQcVt7WYff6FZisxVQTPtI4YsI3KnN3fwRIil6rOz8cIIY';

const ehIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
const instalado = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

export function situacao() {
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
    return ehIOS && !instalado ? 'instalar' : 'sem-suporte';
  }
  if (Notification.permission === 'denied') return 'bloqueado';
  return 'pode';
}

export async function inscricaoAtual() {
  const reg = await navigator.serviceWorker.getRegistration();
  return reg ? reg.pushManager.getSubscription() : null;
}

function chaveBytes(b64) {
  const pad = '='.repeat((4 - (b64.length % 4)) % 4);
  const bin = atob((b64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(bin, c => c.charCodeAt(0));
}

// precisa ser chamado a partir de um toque do usuário (exigência do iPhone)
export async function ativar() {
  const perm = await Notification.requestPermission();
  if (perm !== 'granted') throw new Error('permissao');
  const reg = await navigator.serviceWorker.ready;
  const sub = (await reg.pushManager.getSubscription())
    || (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: chaveBytes(CHAVE_PUBLICA) }));
  return codigo(sub);
}

// código que vai para o segredo do GitHub (é o "endereço" do seu celular para receber avisos)
export const codigo = sub => 'FLUENTE-' + btoa(JSON.stringify(sub.toJSON()));
