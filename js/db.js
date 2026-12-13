// Banco local (IndexedDB): diário de voz e um resumo do dia que as notificações leem.
// O service worker (sw.js) abre este mesmo banco: mantenha a versão e as lojas iguais lá.
export const DB_VERSAO = 2;
export function abrirDB() {
  return new Promise((res, rej) => {
    const r = indexedDB.open('fluente', DB_VERSAO);
    r.onupgradeneeded = () => {
      for (const [loja, chave] of [['diario', 'data'], ['status', 'id']])
        if (!r.result.objectStoreNames.contains(loja)) r.result.createObjectStore(loja, { keyPath: chave });
    };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
export async function gravarStatus(status) {
  const d = await abrirDB();
  return new Promise((res, rej) => {
    const tx = d.transaction('status', 'readwrite');
    tx.objectStore('status').put({ id: 'hoje', ...status });
    tx.oncomplete = res; tx.onerror = () => rej(tx.error);
  });
}
