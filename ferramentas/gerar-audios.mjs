// Gera os áudios naturais (Kokoro, voz neural aberta) de todo o conteúdo fixo do app.
// Uso: node ferramentas/gerar-audios.mjs   (roda de novo a cada mês novo; só gera o que falta)
import { KokoroTTS } from 'kokoro-js';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, writeFileSync, unlinkSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { LICOES, TESTE, CENARIOS } from '../js/curriculo.js';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const PASTA = join(RAIZ, 'audio');
mkdirSync(PASTA, { recursive: true });

// Cada personagem tem uma voz e um sotaque (am/af = americano, bm/bf = britânico)
export const VOZES = {
  Marcelo: 'am_michael', Emma: 'af_heart', Jake: 'am_fenrir', Sarah: 'af_bella', Liam: 'bm_george',
  Mia: 'bf_emma', Agent: 'af_nicole', Officer: 'am_puck', Clerk: 'af_sarah', Woman: 'af_kore',
  Driver: 'am_fenrir', Receptionist: 'bf_emma', Staff: 'af_aoede', 'Old man': 'bm_fable',
  Barista: 'af_bella', Host: 'af_nicole', Waiter: 'am_puck', Alex: 'bf_isabella',
};
const VOZ_CENARIO = { intro: 'af_heart', aeroporto: 'am_puck', hotel: 'bf_emma', restaurante: 'am_fenrir', livre: 'af_bella' };

const itens = []; // [chave, texto, voz]
LICOES.forEach((l, li) => {
  l.frases.forEach(([en], k) => itens.push(['f|' + en, en, (li + k) % 2 ? 'af_heart' : 'am_michael']));
  l.dialogo.falas.forEach(([quem, en]) => {
    if (!VOZES[quem]) throw new Error('Personagem sem voz: ' + quem);
    itens.push([quem + '|' + en, en, VOZES[quem]]);
  });
});
TESTE.filter(q => q.ouvir).forEach((q, k) => itens.push(['t|' + q.ouvir, q.ouvir, k % 2 ? 'am_fenrir' : 'af_heart']));
CENARIOS.forEach(c => itens.push(['c|' + c.abertura, c.abertura, VOZ_CENARIO[c.id]]));
itens.push(['x|' + "Hi! I'm your English voice. How does this sound?", "Hi! I'm your English voice. How does this sound?", 'af_heart']);

const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype: 'fp32', device: 'cpu' });
const indice = {};
let novos = 0;
for (const [chave, texto, voz] of itens) {
  const nome = createHash('sha1').update(voz + '|' + texto).digest('hex').slice(0, 12) + '.m4a';
  const destino = join(PASTA, nome);
  indice[chave] = nome;
  if (existsSync(destino)) continue;
  const wav = destino.replace('.m4a', '.wav');
  const a = await tts.generate(texto, { voice: voz });
  await a.save(wav);
  execFileSync('afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '48000', wav, destino]);
  unlinkSync(wav);
  novos++;
  process.stdout.write(`\r${novos} gerados`);
}
writeFileSync(join(RAIZ, 'js', 'audios.js'),
  '// Gerado por ferramentas/gerar-audios.mjs. Não edite à mão.\nexport const AUDIOS = ' + JSON.stringify(indice, null, 0).replace(/","/g, '",\n"') + ';\n');
console.log(`\n${Object.keys(indice).length} áudios no índice (${novos} novos).`);
