# Fluente

App pessoal de inglês para 2027: de 15 a 20 minutos por dia, com o objetivo de falar e entender bem até a viagem do começo de 2028.

## O que tem

- **Teste de nível** no primeiro acesso. Ele ajusta a velocidade da voz e se a tradução aparece logo de cara.
- **Trilha de janeiro completa**, com 31 dias:
  - 20 lições, cada uma com 6 frases, um diálogo para ouvir, uma pergunta de compreensão, shadowing e uma dica de "inglês de verdade";
  - 4 dias de cinema;
  - 4 dias de revisão com conversa;
  - 3 dias de desafio do mês.
- **Revisão espaçada**: cada frase vira dois cartões, "ouvir" e "falar", que voltam no dia certo.
- **Fala**: o reconhecimento de voz pinta as palavras que você acertou. Quando o aparelho não reconhece fala, o plano B é gravar e comparar com o áudio original.
- **Conversar**: diálogos de faz de conta com o Claude, com correção em português. Para usar dentro do app, é preciso colocar a sua chave da API. Sem a chave, o app copia um roteiro para você usar no modo de voz do app do Claude.
- **Cenas**: trechos oficiais publicados pelos próprios canais das séries no YouTube (TBS, Hulu). O app só incorpora o player do YouTube, com legenda em inglês, botão de voltar 5 segundos e controle de velocidade. Você também pode adicionar as suas cenas.
- **Imersão**: você registra os minutos de série, podcast e música. Eles contam para a meta de 450 horas.
- **Diário de voz**: gravações guardadas só no aparelho, para comparar o começo com o fim do ano.
- **Backup**: exporta e importa o progresso em JSON.

- **Vozes naturais**: todos os áudios fixos (frases, diálogos, teste) são gerados com o [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M), uma voz neural aberta. Cada personagem tem a sua voz, com sotaque americano ou britânico. Para gerar os áudios de um mês novo, rode `cd ferramentas && npm install && node gerar-audios.mjs`.
- **Lembretes** às 7h30, 12h e 20h (Brasília), enviados por Web Push pelo GitHub Actions (`.github/workflows/lembretes.yml`). Se você já estudou no dia, o aviso vira uma sugestão de imersão. Para ligar:
  1. Instale o app na tela inicial do iPhone.
  2. Em Progresso → Lembretes, toque em "Ativar".
  3. Copie o código e coloque no segredo `PUSH_SUBSCRIPTIONS` do repositório.

  A chave privada fica no segredo `VAPID_PRIVATE` e a pública na variável `VAPID_PUBLIC`.

Tudo fica salvo no próprio aparelho, em `localStorage` e IndexedDB. Não tem servidor.

## Rodar no computador

```bash
python3 -m http.server 8784
```

Depois é só abrir http://localhost:8784.

## Próximos meses

O conteúdo fica em `js/curriculo.js`. Cada mês novo entra em `TRILHA`, seguindo o mesmo formato de janeiro.
