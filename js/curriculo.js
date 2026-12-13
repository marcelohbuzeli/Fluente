// Fluente: trilha de 12 meses (2027) e o conteúdo completo de janeiro.
// Frases: [inglês, português, nota opcional]. Diálogos: [quem fala, inglês, português].

export const ANO = [
  { mes: 1, nome: 'Janeiro', tema: 'Base: se apresentar, viajar, comer fora', pronto: true },
  { mes: 2, nome: 'Fevereiro', tema: 'Contar o que aconteceu (passado) e histórias do dia a dia' },
  { mes: 3, nome: 'Março', tema: 'Treinar o ouvido: fala rápida e sitcoms' },
  { mes: 4, nome: 'Abril', tema: 'Planos e futuro: organizar a viagem em inglês' },
  { mes: 5, nome: 'Maio', tema: 'Opinião: concordar, discordar, argumentar' },
  { mes: 6, nome: 'Junho', tema: 'Phrasal verbs que aparecem em toda série' },
  { mes: 7, nome: 'Julho', tema: 'Gírias, humor e expressões de filmes' },
  { mes: 8, nome: 'Agosto', tema: 'Imprevistos: perder voo, médico, reclamar' },
  { mes: 9, nome: 'Setembro', tema: 'Cultura: museus, guias, história, arte' },
  { mes: 10, nome: 'Outubro', tema: 'Conversas longas e contar histórias' },
  { mes: 11, nome: 'Novembro', tema: 'Sotaques e filmes sem legenda' },
  { mes: 12, nome: 'Dezembro', tema: 'Simulação completa da viagem e revisão do ano' },
];

export const META_HORAS = 450;

const L = (titulo, frases, dialogo, dica, missao) => ({ tipo: 'licao', titulo, frases, dialogo, dica, missao });
const D = (titulo, falas, pergunta, opcoes, certa = 0) => ({ titulo, falas, pergunta, opcoes, certa });

const licoes = [
  // ── Semana 1: quem sou eu ─────────────────────────────────────────
  L('Prazer, eu sou o Marcelo', [
    ["Hi, I'm Marcelo. Nice to meet you.", 'Oi, eu sou o Marcelo. Prazer em te conhecer.'],
    ["I'm from Brazil.", 'Sou do Brasil.'],
    ['Where are you from?', 'De onde você é?'],
    ['What do you do?', 'O que você faz? (de trabalho)', 'Pergunta sobre profissão. Não é "o que você está fazendo".'],
    ['I work in marketing.', 'Trabalho com marketing.'],
    ['How long have you been here?', 'Há quanto tempo você está aqui?'],
  ], D('Num hostel', [
    ['Emma', "Hi! I'm Emma.", 'Oi! Eu sou a Emma.'],
    ['Marcelo', "Hi, I'm Marcelo. Nice to meet you.", 'Oi, eu sou o Marcelo. Prazer.'],
    ['Emma', 'Nice to meet you too. Where are you from?', 'Prazer também. De onde você é?'],
    ['Marcelo', "I'm from Brazil. And you?", 'Sou do Brasil. E você?'],
    ['Emma', "I'm from Canada, from Toronto. What do you do, Marcelo?", 'Sou do Canadá, de Toronto. O que você faz, Marcelo?'],
    ['Marcelo', 'I work in marketing. I have my own agency.', 'Trabalho com marketing. Tenho minha própria agência.'],
    ['Emma', 'Oh, cool! How long have you been here?', 'Ah, legal! Há quanto tempo você está aqui?'],
    ['Marcelo', "Just two days. It's my first time here.", 'Só dois dias. É minha primeira vez aqui.'],
  ], 'De onde a Emma é?', ['Do Canadá', 'Do Brasil', 'Da Inglaterra']),
  '"Nice to meet you" soa como "naice tu MIT-tchu". O "t" encosta no "you" e vira "tchu". Isso acontece o tempo todo: "Did you" vira "didju", "What you" vira "watchu".',
  'Assista a 1 episódio de uma série que você goste com áudio em inglês (legenda em português, por enquanto). Repare em quando alguém se apresenta.'),

  L('Trabalho e rotina', [
    ['I run a marketing agency.', 'Tenho (administro) uma agência de marketing.', '"Run" aqui é administrar um negócio, não correr.'],
    ['I work from home most days.', 'Trabalho de casa na maioria dos dias.'],
    ['I usually wake up at seven.', 'Normalmente acordo às sete.'],
    ['It depends on the day.', 'Depende do dia.'],
    ["I'm pretty busy these days.", 'Ando bem ocupado ultimamente.', '"Pretty" antes de adjetivo = "bem, bastante".'],
    ['What about you?', 'E você?'],
  ], D('Conversa no bar', [
    ['Jake', 'So, what do you do for a living?', 'Então, o que você faz da vida?'],
    ['Marcelo', 'I run a marketing agency. We make content for social media.', 'Tenho uma agência de marketing. A gente faz conteúdo pra redes sociais.'],
    ['Jake', 'That sounds fun. Do you work in an office?', 'Parece divertido. Você trabalha num escritório?'],
    ['Marcelo', 'Not really. I work from home most days.', 'Na verdade não. Trabalho de casa na maioria dos dias.'],
    ['Jake', "Nice. What's a normal day like for you?", 'Legal. Como é um dia normal pra você?'],
    ['Marcelo', "It depends on the day. I'm pretty busy these days. What about you?", 'Depende do dia. Ando bem ocupado. E você?'],
    ['Jake', "I'm a nurse, so I work long shifts. Sometimes twelve hours.", 'Sou enfermeiro, então faço plantões longos. Às vezes doze horas.'],
  ], 'O que o Jake faz?', ['É enfermeiro', 'É professor', 'Trabalha com marketing']),
  'Na fala rápida, "What do you do?" vira "wadaya DU?". Quase não se ouve o "do you". Ouça o diálogo de novo prestando atenção nisso.',
  'Ouça 10 minutos de um vídeo em inglês sobre um assunto que você já domina, como marketing ou redes sociais. Não precisa entender tudo.'),

  L('Do que eu gosto', [
    ['I really like traveling.', 'Gosto muito de viajar.'],
    ["I'm into photography.", 'Curto fotografia.', '"Be into" = curtir, estar interessado. Aparece muito em séries.'],
    ["I'm not a big fan of cold weather.", 'Não sou muito fã de frio.'],
    ['What do you do for fun?', 'O que você faz pra se divertir?'],
    ['Me too.', 'Eu também.'],
    ['Me neither.', 'Eu também não.', 'Use para concordar com uma frase negativa.'],
  ], D('No passeio', [
    ['Sarah', 'What do you do for fun, Marcelo?', 'O que você faz pra se divertir, Marcelo?'],
    ['Marcelo', "I really like traveling. And I'm into photography.", 'Gosto muito de viajar. E curto fotografia.'],
    ['Sarah', 'Oh, me too! I love taking pictures when I travel.', 'Ah, eu também! Adoro tirar fotos quando viajo.'],
    ['Marcelo', 'Where do you like to go?', 'Pra onde você gosta de ir?'],
    ['Sarah', "Anywhere warm. I'm not a big fan of cold weather.", 'Qualquer lugar quente. Não sou muito fã de frio.'],
    ['Marcelo', "Me neither. I'm Brazilian, cold is not for me!", 'Nem eu. Sou brasileiro, frio não é pra mim!'],
    ['Sarah', 'Ha! Fair enough.', 'Ha! Justo.'],
  ], 'O que a Sarah acha do frio?', ['Não gosta', 'Adora', 'Não fala sobre isso']),
  '"Fair enough" quer dizer "justo, faz sentido". É uma das expressões mais comuns em séries. Quando ouvir, você vai reconhecer.',
  'Coloque 3 músicas em inglês que você gosta e leia a letra enquanto ouve (no Spotify ou no YouTube).'),

  L('Família e de onde eu venho', [
    ['Do you have any brothers or sisters?', 'Você tem irmãos?'],
    ['I have an older brother.', 'Tenho um irmão mais velho.'],
    ["We're very close.", 'Somos muito próximos.'],
    ['I grew up in a small town.', 'Cresci numa cidade pequena.'],
    ["It's about two hours from the coast.", 'Fica a umas duas horas do litoral.'],
    ['Do you live alone?', 'Você mora sozinho?'],
  ], D('Jantar com amigos', [
    ['Liam', 'Do you have any brothers or sisters?', 'Você tem irmãos?'],
    ['Marcelo', "Yes, I have an older brother. We're very close.", 'Tenho, um irmão mais velho. Somos muito próximos.'],
    ['Liam', "That's nice. Did you grow up in a big city?", 'Que legal. Você cresceu numa cidade grande?'],
    ['Marcelo', "No, I grew up in a small town. It's about two hours from the coast.", 'Não, cresci numa cidade pequena. Fica a umas duas horas do litoral.'],
    ['Liam', 'Sounds lovely. Do you live alone now?', 'Parece ótimo. Você mora sozinho agora?'],
    ['Marcelo', 'Yeah, but my family lives nearby.', 'Moro, mas minha família mora perto.'],
  ], 'A cidade do Marcelo fica a quanto tempo do litoral?', ['Umas duas horas', 'Dez minutos', 'Um dia de viagem']),
  'Em "Did you grow up", o "Did you" soa "didju". Você não ouve palavras separadas: ouve blocos. Treinar blocos é o segredo para entender filmes.',
  'Assista a um vídeo curto no YouTube de um gringo falando sobre a própria família ou cidade (busque "my hometown vlog").'),

  L('Papo rápido (small talk)', [
    ["How's it going?", 'E aí, como vai?'],
    ['Not bad, thanks.', 'Nada mal, obrigado.'],
    ['Long time no see!', 'Quanto tempo!'],
    ['What have you been up to?', 'O que você tem feito?'],
    ['Same old, same old.', 'A mesma coisa de sempre.'],
    ['Anyway, I gotta go.', 'Bom, tenho que ir.', '"Gotta" = "got to" (tenho que). Só na fala, não escreva assim num e-mail.'],
  ], D('Encontro na rua', [
    ['Mia', 'Marcelo! Long time no see!', 'Marcelo! Quanto tempo!'],
    ['Marcelo', "Hey, Mia! How's it going?", 'Ei, Mia! Como vai?'],
    ['Mia', 'Not bad, thanks. What have you been up to?', 'Nada mal, obrigada. O que você tem feito?'],
    ['Marcelo', 'Same old, same old. Work, work, work. And you?', 'A mesma coisa de sempre. Trabalho, trabalho, trabalho. E você?'],
    ['Mia', "I just got back from Italy. It was amazing!", 'Acabei de voltar da Itália. Foi incrível!'],
    ['Marcelo', "Wow, I'm jealous! Anyway, I gotta go. Let's grab a coffee soon!", 'Nossa, que inveja! Bom, tenho que ir. Vamos tomar um café em breve!'],
  ], 'De onde a Mia acabou de voltar?', ['Da Itália', 'Do trabalho', 'Do Brasil']),
  'Três reduções que você vai ouvir em TODA série: gonna (going to), wanna (want to), gotta (got to). "I\'m gonna call you" = "I\'m going to call you".',
  'Hoje, troque o idioma do seu celular para inglês e deixe assim pelo resto do mês. É imersão de graça.'),

  // ── Semana 2: viagem ──────────────────────────────────────────────
  L('Check-in no aeroporto', [
    ['Can I see your passport, please?', 'Posso ver seu passaporte, por favor?'],
    ["I'd like a window seat, please.", 'Eu gostaria de um assento na janela, por favor.', '"I\'d like" (I would like) é o jeito educado de pedir qualquer coisa.'],
    ['How many bags are you checking?', 'Quantas malas você vai despachar?'],
    ['Just one.', 'Só uma.'],
    ['Is this carry-on okay?', 'Essa mala de mão está ok?'],
    ['What time does boarding start?', 'Que horas começa o embarque?'],
  ], D('No balcão da companhia aérea', [
    ['Agent', 'Good morning. Can I see your passport, please?', 'Bom dia. Posso ver seu passaporte, por favor?'],
    ['Marcelo', 'Sure, here you go.', 'Claro, aqui está.'],
    ['Agent', 'Thank you. How many bags are you checking today?', 'Obrigada. Quantas malas vai despachar hoje?'],
    ['Marcelo', "Just one. Is this carry-on okay?", 'Só uma. Essa mala de mão está ok?'],
    ['Agent', "Yes, that's fine. Window or aisle?", 'Sim, tudo bem. Janela ou corredor?'],
    ['Marcelo', "I'd like a window seat, please. What time does boarding start?", 'Gostaria de janela, por favor. Que horas começa o embarque?'],
    ['Agent', 'Boarding starts at 9:40, gate 23. Have a nice flight!', 'O embarque começa às 9h40, portão 23. Boa viagem!'],
  ], 'Qual é o portão de embarque?', ['23', '40', '9']),
  '"Here you go" = "aqui está", quando você entrega algo. Também se ouve "There you go". Você vai usar isso dezenas de vezes numa viagem.',
  'Procure no YouTube "airport english conversation" e assista a um vídeo de até 10 minutos.'),

  L('Imigração', [
    ["What's the purpose of your visit?", 'Qual o motivo da sua visita?'],
    ["I'm here on vacation.", 'Estou aqui de férias.'],
    ['How long are you staying?', 'Quanto tempo vai ficar?'],
    ['About two weeks.', 'Cerca de duas semanas.'],
    ['Where are you staying?', 'Onde vai se hospedar?'],
    ['At a hotel downtown.', 'Num hotel no centro.', '"Downtown" = centro da cidade (inglês americano).'],
  ], D('No controle de passaportes', [
    ['Officer', 'Next, please. Passport.', 'Próximo, por favor. Passaporte.'],
    ['Marcelo', 'Good afternoon.', 'Boa tarde.'],
    ['Officer', "What's the purpose of your visit?", 'Qual o motivo da sua visita?'],
    ['Marcelo', "I'm here on vacation.", 'Estou aqui de férias.'],
    ['Officer', 'How long you staying?', 'Quanto tempo vai ficar?'],
    ['Marcelo', 'About two weeks.', 'Cerca de duas semanas.'],
    ['Officer', 'Where are you staying?', 'Onde vai se hospedar?'],
    ['Marcelo', 'At a hotel downtown. I have the reservation here.', 'Num hotel no centro. Tenho a reserva aqui.'],
    ['Officer', 'Alright. Enjoy your stay.', 'Certo. Aproveite a estadia.'],
  ], 'Quanto tempo o Marcelo vai ficar?', ['Cerca de duas semanas', 'Dois meses', 'Dois dias']),
  'Repare: o oficial disse "How long you staying?", sem o "are". Na vida real as pessoas cortam palavras. Se você só conhece a frase "completa", trava. Por isso treinamos com fala real.',
  'Assista a um episódio de série com legenda EM INGLÊS (não em português). Se ficar muito difícil, volte para português e tente de novo amanhã.'),

  L('Metrô, trem e ônibus', [
    ['How do I get to the city center?', 'Como chego ao centro?'],
    ['Which train goes downtown?', 'Qual trem vai pro centro?'],
    ['How much is a ticket?', 'Quanto custa uma passagem?'],
    ['A one-way ticket, please.', 'Uma passagem só de ida, por favor.', 'Ida e volta = "round trip" (EUA) ou "return" (Reino Unido).'],
    ['Is this the right platform?', 'Essa é a plataforma certa?'],
    ['Could you tell me when to get off?', 'Pode me avisar quando eu devo descer?', '"Get off" = descer (do ônibus/trem). "Get on" = subir/embarcar.'],
  ], D('Na estação', [
    ['Marcelo', 'Excuse me, how do I get to the city center?', 'Com licença, como chego ao centro?'],
    ['Clerk', 'Take the blue line. It leaves from platform 4.', 'Pegue a linha azul. Sai da plataforma 4.'],
    ['Marcelo', 'Great. How much is a ticket?', 'Ótimo. Quanto custa a passagem?'],
    ['Clerk', 'Three fifty one way, or six dollars round trip.', 'Três e cinquenta só ida, ou seis dólares ida e volta.'],
    ['Marcelo', 'A one-way ticket, please.', 'Só ida, por favor.'],
    ['Clerk', "Here you go. It's about fifteen minutes.", 'Aqui está. São uns quinze minutos.'],
    ['Marcelo', "Thanks. Could you tell me when to get off? It's my first time.", 'Obrigado. Pode me avisar quando descer? É minha primeira vez.'],
    ['Clerk', 'Get off at Central Station. You can\'t miss it.', 'Desça na Estação Central. Não tem como errar.'],
  ], 'De qual plataforma sai a linha azul?', ['4', '15', '6']),
  'Preços em inglês: "three fifty" = 3,50. Ninguém diz "three dollars and fifty cents" na correria. Treine ouvir números assim.',
  'Abra o Google Maps em inglês e "passeie" pelo centro de uma cidade que você quer visitar, lendo os nomes das estações.'),

  L('Pedir e entender direções', [
    ['Excuse me, is there a pharmacy near here?', 'Com licença, tem uma farmácia aqui perto?'],
    ['Go straight ahead.', 'Siga em frente.'],
    ['Turn left at the corner.', 'Vire à esquerda na esquina.'],
    ["It's on your right.", 'Fica à sua direita.'],
    ['Is it within walking distance?', 'Dá pra ir a pé?'],
    ['Sorry, could you say that again?', 'Desculpe, pode repetir?'],
    ['Could you speak a little slower?', 'Pode falar um pouco mais devagar?'],
  ], D('Na rua', [
    ['Marcelo', 'Excuse me, is there a pharmacy near here?', 'Com licença, tem uma farmácia aqui perto?'],
    ['Woman', "Yeah, there's one on Main Street. Go straight ahead two blocks, then turn left at the corner.", 'Tem, uma na Main Street. Siga reto duas quadras e vire à esquerda na esquina.'],
    ['Marcelo', 'Sorry, could you speak a little slower?', 'Desculpe, pode falar mais devagar?'],
    ['Woman', 'Sure. Straight ahead. Two blocks. Then left.', 'Claro. Reto. Duas quadras. Depois esquerda.'],
    ['Marcelo', 'Got it. Is it within walking distance?', 'Entendi. Dá pra ir a pé?'],
    ['Woman', "Oh, yeah, five minutes. It's on your right, next to a bank.", 'Ah, dá, cinco minutos. Fica à sua direita, do lado de um banco.'],
    ['Marcelo', 'Thank you so much!', 'Muito obrigado!'],
  ], 'A farmácia fica ao lado de quê?', ['De um banco', 'De um hotel', 'De uma estação']),
  'Pedir para repetir NÃO é vergonha. "Sorry?", "Come again?" e "Could you say that again?" são normais até entre nativos. Use sem medo.',
  'Hoje: 15 minutos de série com legenda em inglês. Pause quando ouvir uma frase da lição.'),

  L('Táxi, Uber e pagar', [
    ['Can you take me to this address?', 'Pode me levar a este endereço?'],
    ['How long does it take to get there?', 'Quanto tempo leva pra chegar lá?'],
    ['Do you take cards?', 'Aceita cartão?'],
    ['Keep the change.', 'Pode ficar com o troco.'],
    ['Can I get a receipt?', 'Pode me dar um recibo?'],
    ['Could you drop me off here?', 'Pode me deixar aqui?', '"Drop off" = deixar alguém num lugar. "Pick up" = buscar.'],
  ], D('No táxi', [
    ['Driver', 'Hi there. Where to?', 'Oi. Pra onde?'],
    ['Marcelo', 'Hi. Can you take me to this address?', 'Oi. Pode me levar a este endereço?'],
    ['Driver', 'Sure thing.', 'Claro.'],
    ['Marcelo', 'How long does it take to get there?', 'Quanto tempo leva pra chegar?'],
    ['Driver', 'With this traffic? Maybe twenty minutes.', 'Com esse trânsito? Uns vinte minutos.'],
    ['Marcelo', 'Okay. Do you take cards?', 'Ok. Aceita cartão?'],
    ['Driver', 'Yep, card or cash. Whatever works for you.', 'Aceito, cartão ou dinheiro. O que for melhor pra você.'],
  ], 'Quanto tempo vai levar a corrida?', ['Uns vinte minutos', 'Duas horas', 'Cinco minutos']),
  '"Where to?" é o jeito curto de "Where do you want to go?". Taxistas, garçons e atendentes falam em versões curtas. Aprenda as duas formas.',
  'Assista a um vlog de viagem em inglês (busque "travel vlog New York" ou a cidade que você sonha conhecer).'),

  // ── Semana 3: hotel e cidade ──────────────────────────────────────
  L('Check-in no hotel', [
    ['I have a reservation under Marcelo.', 'Tenho uma reserva no nome de Marcelo.'],
    ['What time is check-out?', 'Que horas é o check-out?'],
    ['Is breakfast included?', 'O café da manhã está incluso?'],
    ["What's the Wi-Fi password?", 'Qual é a senha do Wi-Fi?'],
    ['Could I leave my bags here?', 'Posso deixar minhas malas aqui?'],
    ["Where's the elevator?", 'Onde fica o elevador?', 'No Reino Unido elevador é "lift".'],
  ], D('Na recepção', [
    ['Receptionist', 'Hi, welcome! Checking in?', 'Oi, bem-vindo! Vai fazer check-in?'],
    ['Marcelo', 'Yes, I have a reservation under Marcelo.', 'Sim, tenho uma reserva no nome de Marcelo.'],
    ['Receptionist', "Let me see... Yes, five nights. You're in room 512.", 'Deixa eu ver... Sim, cinco noites. Você está no quarto 512.'],
    ['Marcelo', 'Great. Is breakfast included?', 'Ótimo. O café está incluso?'],
    ['Receptionist', "It is. Breakfast is from seven to ten-thirty.", 'Está. O café é das sete às dez e meia.'],
    ['Marcelo', 'And what time is check-out?', 'E que horas é o check-out?'],
    ['Receptionist', "Eleven a.m. Here's your key, and the Wi-Fi password is on the card.", 'Onze da manhã. Aqui está sua chave, e a senha do Wi-Fi está no cartão.'],
  ], 'Até que horas vai o café da manhã?', ['Dez e meia', 'Sete', 'Onze']),
  '"Ten-thirty" = 10h30. "A quarter past eight" = 8h15. "Half past" (britânico) = e meia. Horário aparece em todo diálogo de viagem.',
  'Assista a um episódio com legenda em inglês. Anote no celular 3 palavras novas que ouviu.'),

  L('Resolver problemas no quarto', [
    ["There's a problem with my room.", 'Tem um problema no meu quarto.'],
    ["The air conditioning isn't working.", 'O ar-condicionado não está funcionando.'],
    ["There's no hot water.", 'Não tem água quente.'],
    ['Could you send someone to take a look?', 'Pode mandar alguém dar uma olhada?'],
    ['Could I change rooms?', 'Posso trocar de quarto?'],
    ["I'd appreciate it.", 'Eu agradeceria.'],
  ], D('Ligando para a recepção', [
    ['Receptionist', 'Front desk, how can I help you?', 'Recepção, como posso ajudar?'],
    ['Marcelo', "Hi, this is room 512. There's a problem with my room.", 'Oi, aqui é do quarto 512. Tem um problema no meu quarto.'],
    ['Receptionist', "I'm sorry to hear that. What's wrong?", 'Sinto muito. O que houve?'],
    ['Marcelo', "The air conditioning isn't working, and there's no hot water.", 'O ar-condicionado não funciona e não tem água quente.'],
    ['Receptionist', "Oh no. I'll send someone up to take a look right away.", 'Ah, não. Vou mandar alguém subir pra dar uma olhada agora.'],
    ['Marcelo', "Thanks. If it can't be fixed, could I change rooms?", 'Obrigado. Se não der pra consertar, posso trocar de quarto?'],
    ['Receptionist', 'Of course. We have another room available.', 'Claro. Temos outro quarto disponível.'],
    ['Marcelo', "I'd appreciate it. Thank you.", 'Eu agradeceria. Obrigado.'],
  ], 'Quais são os dois problemas do quarto?', ['Ar-condicionado e água quente', 'Wi-Fi e TV', 'Chave e cama']),
  '"I\'m sorry to hear that" é a reação educada a qualquer notícia ruim. Você vai ouvir isso sempre que reclamar de algo.',
  'Ouça um podcast fácil em inglês por 15 minutos (sugestão: busque "English Learning for Curious Minds" ou "Easy English podcast").'),

  L('Pedir recomendações', [
    ['What do you recommend around here?', 'O que você recomenda por aqui?'],
    ['Is it worth it?', 'Vale a pena?'],
    ["It's a must-see.", 'É imperdível.'],
    ['Is it safe to walk around at night?', 'É seguro andar por aí à noite?'],
    ['Where do the locals go?', 'Aonde os moradores locais vão?'],
    ['That sounds great, thanks!', 'Parece ótimo, obrigado!'],
  ], D('Conversando com o recepcionista', [
    ['Marcelo', "It's my first day here. What do you recommend around here?", 'É meu primeiro dia aqui. O que você recomenda por aqui?'],
    ['Receptionist', "The old market is a must-see. It's a ten-minute walk.", 'O mercado antigo é imperdível. Fica a dez minutos a pé.'],
    ['Marcelo', 'What about the tower? Is it worth it?', 'E a torre? Vale a pena?'],
    ['Receptionist', "Honestly? It's expensive and always crowded. I'd skip it.", 'Sinceramente? É cara e sempre lotada. Eu pularia.'],
    ['Marcelo', 'Good to know. Where do the locals go?', 'Bom saber. Aonde os moradores vão?'],
    ['Receptionist', "There's a little park by the river. Great food trucks, live music.", 'Tem um parquinho na beira do rio. Food trucks ótimos, música ao vivo.'],
    ['Marcelo', 'That sounds great, thanks!', 'Parece ótimo, obrigado!'],
  ], 'O que o recepcionista acha da torre?', ['Cara e lotada, ele pularia', 'Imperdível', 'Fica fechada à noite']),
  '"I\'d skip it" = "eu pularia". "Skip" (pular, deixar de lado) é muito usado: "skip breakfast", "skip the ads".',
  'Escolha um vídeo de "things to do in [cidade dos seus sonhos]" e assista com legenda em inglês.'),

  L('Horários, ingressos e planos', [
    ['What time does the museum open?', 'Que horas o museu abre?'],
    ['Is it open on Sundays?', 'Abre aos domingos?'],
    ["I'm going to visit the old town tomorrow.", 'Amanhã vou visitar a cidade antiga.', 'Na fala, "going to" vira "gonna".'],
    ['Do I need to book in advance?', 'Preciso reservar com antecedência?'],
    ['Two tickets, please.', 'Dois ingressos, por favor.'],
    ['Are there guided tours in English?', 'Tem visitas guiadas em inglês?'],
  ], D('Na bilheteria do museu', [
    ['Marcelo', 'Hi. What time does the museum close today?', 'Oi. Que horas o museu fecha hoje?'],
    ['Staff', 'We close at six, but last entry is at five.', 'Fechamos às seis, mas a última entrada é às cinco.'],
    ['Marcelo', 'Okay. Are there guided tours in English?', 'Ok. Tem visitas guiadas em inglês?'],
    ['Staff', 'Yes, every hour. The next one starts at two.', 'Tem, a cada hora. A próxima começa às duas.'],
    ['Marcelo', 'Perfect. Two tickets, please.', 'Perfeito. Dois ingressos, por favor.'],
    ['Staff', "That's forty dollars. For the weekend you'll need to book in advance.", 'São quarenta dólares. Para o fim de semana precisa reservar antes.'],
  ], 'Até que horas é a última entrada?', ['Cinco', 'Seis', 'Duas']),
  '"Last entry" = última entrada. Em atrações turísticas, o horário de fechar não é o horário limite pra entrar. Fique atento!',
  'Assista a 20 minutos de série com legenda em inglês. Tente não pausar: deixe o cérebro se acostumar com o ritmo.'),

  L('O tempo e papo casual', [
    ["It's freezing today!", 'Está um frio de congelar hoje!'],
    ["It's supposed to rain later.", 'Dizem que vai chover mais tarde.', '"Be supposed to" = "era pra / dizem que". Muito comum.'],
    ['What a beautiful day!', 'Que dia lindo!'],
    ['Is it always this hot?', 'É sempre calor assim?'],
    ["I'm not used to this weather.", 'Não estou acostumado com esse clima.'],
    ['I should have brought a jacket.', 'Eu devia ter trazido uma jaqueta.', '"Should have" soa "shoulda" na fala rápida.'],
  ], D('No ponto de ônibus', [
    ['Old man', "Brr! It's freezing today, isn't it?", 'Brr! Está congelando hoje, né?'],
    ['Marcelo', "Yeah! I'm not used to this weather. I'm from Brazil.", 'Pois é! Não estou acostumado com esse clima. Sou do Brasil.'],
    ['Old man', "Brazil! Well, welcome. It's supposed to rain later, too.", 'Brasil! Bem, bem-vindo. E dizem que vai chover mais tarde.'],
    ['Marcelo', 'Oh no. I should have brought a jacket.', 'Ah, não. Eu devia ter trazido uma jaqueta.'],
    ['Old man', "There's a shop right there. They sell cheap ones.", 'Tem uma loja bem ali. Vendem umas baratas.'],
    ['Marcelo', 'Thanks for the tip!', 'Valeu pela dica!'],
  ], 'O que o senhor sugere?', ['Comprar uma jaqueta na loja ali', 'Voltar pro hotel', 'Pegar um táxi']),
  'Perguntas com "isn\'t it?", "right?", "don\'t you?" no final são pedidos de concordância, como o nosso "né?". Responda com "Yeah!".',
  'Ouça 15 minutos de podcast ou vídeo em inglês enquanto faz outra coisa (lavar louça, dirigir). Vale como imersão.'),

  // ── Semana 4: comida ──────────────────────────────────────────────
  L('Na cafeteria', [
    ['Can I get a coffee, please?', 'Me vê um café, por favor?', '"Can I get...?" é como os nativos pedem de verdade.'],
    ['For here or to go?', 'Pra consumir aqui ou pra viagem?'],
    ['To go, please.', 'Pra viagem, por favor.'],
    ['What size?', 'Qual tamanho?'],
    ['With milk, no sugar.', 'Com leite, sem açúcar.'],
    ["That's all, thanks.", 'É só isso, obrigado.'],
  ], D('No balcão', [
    ['Barista', "Hi! What can I get for you?", 'Oi! O que vai querer?'],
    ['Marcelo', 'Hi. Can I get a coffee, please?', 'Oi. Me vê um café, por favor?'],
    ['Barista', 'Sure. What size?', 'Claro. Qual tamanho?'],
    ['Marcelo', 'Medium. With milk, no sugar.', 'Médio. Com leite, sem açúcar.'],
    ['Barista', 'Anything else?', 'Mais alguma coisa?'],
    ['Marcelo', "That's all, thanks.", 'É só isso, obrigado.'],
    ['Barista', 'For here or to go?', 'Pra consumir aqui ou pra viagem?'],
    ['Marcelo', 'To go, please.', 'Pra viagem, por favor.'],
    ['Barista', "That'll be four seventy-five. Can I get a name for the order?", 'Fica quatro e setenta e cinco. Me diz um nome pro pedido?'],
  ], 'Quanto custou o café?', ['4,75', '7,45', '4,57']),
  '"That\'ll be..." = "fica...", o jeito como o caixa diz o total. Fique atento ao número que vem depois.',
  'Assista a um episódio com legenda em inglês. Quando aparecer alguém pedindo comida, volte e escute de novo.'),

  L('No restaurante: chegar e pedir', [
    ['A table for two, please.', 'Uma mesa para dois, por favor.'],
    ['Could we see the menu?', 'Podemos ver o cardápio?'],
    ['Are you ready to order?', 'Estão prontos para pedir?'],
    ["I'll have the chicken.", 'Vou querer o frango.', '"I\'ll have..." é o jeito natural de pedir prato.'],
    ['What comes with it?', 'O que acompanha?'],
    ['Could I get some water?', 'Pode me trazer água?'],
  ], D('Jantar', [
    ['Host', 'Good evening! How many?', 'Boa noite! Quantas pessoas?'],
    ['Marcelo', 'A table for two, please.', 'Mesa para dois, por favor.'],
    ['Waiter', "Here's your table. Can I get you something to drink?", 'Aqui está a mesa. Posso trazer algo para beber?'],
    ['Marcelo', 'Could I get some water? And could we see the menu?', 'Pode me trazer água? E podemos ver o cardápio?'],
    ['Waiter', 'Of course. ... Are you ready to order?', 'Claro. ... Estão prontos para pedir?'],
    ['Marcelo', "I'll have the chicken. What comes with it?", 'Vou querer o frango. O que acompanha?'],
    ['Waiter', 'It comes with fries or a side salad.', 'Vem com batata frita ou uma salada.'],
    ['Marcelo', 'Salad, please.', 'Salada, por favor.'],
  ], 'O que o frango acompanha?', ['Batata frita ou salada', 'Arroz e feijão', 'Só pão']),
  '"Side" ou "side dish" = acompanhamento. Você vai ver "sides" em todo cardápio americano.',
  'Abra o cardápio online de um restaurante dos EUA ou de Londres e leia tudo. Pesquise as palavras que não conhecer.'),

  L('Preferências e restrições', [
    ['Is this spicy?', 'Isso é apimentado?'],
    ["I'm allergic to peanuts.", 'Sou alérgico a amendoim.'],
    ['Could I have it without onions?', 'Pode ser sem cebola?'],
    ["What's the special today?", 'Qual é o prato do dia?'],
    ['Medium rare, please.', 'Ao ponto pra mal passado, por favor.', 'Bem passado = "well done". Ao ponto = "medium".'],
    ['It was delicious.', 'Estava delicioso.'],
  ], D('Escolhendo o prato', [
    ['Waiter', 'Hi, folks. Have you had a chance to look at the menu?', 'Oi, pessoal. Já deram uma olhada no cardápio?'],
    ['Marcelo', "Yes. What's the special today?", 'Sim. Qual é o prato do dia?'],
    ['Waiter', 'Grilled steak with a pepper sauce.', 'Bife grelhado com molho de pimenta.'],
    ['Marcelo', 'Is the sauce spicy?', 'O molho é apimentado?'],
    ['Waiter', 'Just a little. I can bring it on the side.', 'Só um pouco. Posso trazer à parte.'],
    ['Marcelo', 'Perfect. Medium rare, please. And could I have it without onions?', 'Perfeito. Ao ponto pra mal passado, por favor. E pode ser sem cebola?'],
    ['Waiter', 'No problem. Any allergies I should know about?', 'Sem problema. Alguma alergia que eu deva saber?'],
    ['Marcelo', 'No, nothing. Thanks.', 'Não, nenhuma. Obrigado.'],
  ], 'Como o garçom resolve o molho?', ['Traz à parte', 'Tira a pimenta', 'Troca o prato']),
  '"On the side" = à parte. Muito útil para pedir molho, salada ou qualquer coisa separada.',
  'Assista a um vídeo de culinária em inglês (ex.: um canal de receitas no YouTube) e repare nos verbos: cut, mix, add, bake.'),

  L('A conta e a gorjeta', [
    ['Could we get the check, please?', 'Pode trazer a conta, por favor?', 'EUA: "check". Reino Unido: "bill".'],
    ['Can we split the bill?', 'Podemos dividir a conta?'],
    ['Is service included?', 'O serviço está incluído?'],
    ["I think there's a mistake here.", 'Acho que tem um erro aqui.'],
    ['Can I pay by card?', 'Posso pagar no cartão?'],
    ['Thanks, have a good night!', 'Obrigado, boa noite!'],
  ], D('Pagando', [
    ['Marcelo', 'Excuse me, could we get the check, please?', 'Com licença, pode trazer a conta?'],
    ['Waiter', 'Sure! Here you go.', 'Claro! Aqui está.'],
    ['Marcelo', "Thanks. Hmm, I think there's a mistake here. We didn't order dessert.", 'Obrigado. Hmm, acho que tem um erro. Não pedimos sobremesa.'],
    ['Waiter', "Oh, I'm so sorry. That's the table next to you. Let me fix that.", 'Ah, me desculpe. É da mesa ao lado. Vou corrigir.'],
    ['Marcelo', 'No worries. Can we split the bill?', 'Sem problema. Podemos dividir a conta?'],
    ['Waiter', 'Of course. Cash or card?', 'Claro. Dinheiro ou cartão?'],
    ['Marcelo', 'Card, please. Is service included?', 'Cartão, por favor. O serviço está incluído?'],
    ['Waiter', "It's not, but it's totally up to you.", 'Não está, mas fica totalmente a seu critério.'],
  ], 'Qual era o erro na conta?', ['Uma sobremesa de outra mesa', 'O preço do frango', 'Cobraram duas águas']),
  '"No worries" = "sem problema, tranquilo". Super comum, especialmente na Austrália e no Reino Unido. Nos EUA também se ouve "No problem".',
  'Assista a um episódio inteiro com legenda em inglês. Você está há 4 semanas nisso: perceba como já entende mais.'),

  L('Fazer amizade', [
    ['Do you mind if I sit here?', 'Você se importa se eu sentar aqui?', 'Atenção: resposta "No" = "não me importo, pode sentar".'],
    ['Have you been here before?', 'Você já veio aqui antes?'],
    ['This place is amazing.', 'Esse lugar é incrível.'],
    ['What brings you here?', 'O que te traz aqui?'],
    ['We should hang out sometime.', 'A gente devia sair qualquer dia.', '"Hang out" = sair, passar tempo junto.'],
    ["Let's keep in touch.", 'Vamos manter contato.'],
  ], D('No balcão do bar', [
    ['Marcelo', 'Hi. Do you mind if I sit here?', 'Oi. Se importa se eu sentar aqui?'],
    ['Alex', 'No, go ahead!', 'Não, fique à vontade!'],
    ['Marcelo', 'Thanks. This place is amazing. Have you been here before?', 'Valeu. Esse lugar é incrível. Você já veio aqui antes?'],
    ['Alex', "A few times. I live nearby. What brings you here?", 'Algumas vezes. Moro aqui perto. O que te traz aqui?'],
    ['Marcelo', "I'm traveling. It's my last night, actually.", 'Estou viajando. Na verdade é minha última noite.'],
    ['Alex', "Oh, that's a shame! We should hang out sometime if you come back.", 'Ah, que pena! A gente devia sair qualquer dia, se você voltar.'],
    ['Marcelo', "Definitely. Let's keep in touch. What's your Instagram?", 'Com certeza. Vamos manter contato. Qual o seu Instagram?'],
  ], 'Por que a Alex conhece o lugar?', ['Mora perto', 'Trabalha lá', 'É turista também']),
  '"That\'s a shame" = "que pena". Não tem nada a ver com vergonha (que seria "shame" em outro contexto).',
  'Grave um áudio de 30 segundos no WhatsApp (pra você mesmo) se apresentando em inglês. Ouça e repare no que melhorou.'),
];

// Monta janeiro: 5 lições, 1 cinema, 1 revisão por semana; 29-31 são o desafio do mês.
function montarJaneiro() {
  const dias = [];
  let li = 0;
  for (let semana = 0; semana < 4; semana++) {
    for (let k = 0; k < 5; k++) dias.push({ ...licoes[li], idx: li++ });
    dias.push({ tipo: 'cinema', titulo: 'Sessão de cinema', cena: semana, missao: 'Veja um episódio inteiro da sua série com legenda em inglês. Hoje é dia de cinema!' });
    dias.push({ tipo: 'revisao', titulo: 'Revisão e conversa', semana, missao: 'Escute de novo os diálogos da semana na aba Progresso, sem olhar o texto.' });
  }
  dias.push({ tipo: 'revisao', titulo: 'Desafio do mês: revisão geral', semana: -1, missao: 'Assista a um episódio sem legenda nenhuma. Não se preocupe se entender pouco: é só pra medir.' });
  dias.push({ tipo: 'revisao', titulo: 'Desafio do mês: conversa livre', semana: -1, missao: 'Ouça 20 minutos de podcast ou vídeo em inglês.' });
  dias.push({ tipo: 'diario', titulo: 'Fechamento de janeiro', missao: 'Comemore: você completou o primeiro mês! Escolha a série que vai acompanhar em fevereiro.' });
  return dias.map((d, i) => ({ ...d, dia: i + 1 }));
}

export const TRILHA = montarJaneiro();
export const LICOES = licoes;

// Cenários de conversa com IA, um por semana + livre
export const CENARIOS = [
  { id: 'intro', titulo: 'Conhecendo alguém num hostel', semana: 0, papel: 'Emma, a friendly Canadian traveler staying at the same hostel as the learner. You just met in the common room.', abertura: "Hi! I'm Emma. Is this your first time here?" },
  { id: 'aeroporto', titulo: 'Imigração e aeroporto', semana: 1, papel: 'an immigration officer at a US airport, polite but brief and a bit fast, asking the usual entry questions (purpose of visit, length of stay, where staying, return ticket). After the interview, you become a friendly person at the information desk helping them get downtown.', abertura: 'Good afternoon. Passport, please. What brings you to the United States?' },
  { id: 'hotel', titulo: 'Hotel e dicas da cidade', semana: 2, papel: 'a hotel receptionist. The learner is checking in. Later they may report a problem with the room or ask for recommendations; improvise realistic details.', abertura: 'Hi, welcome to the Riverside Hotel! Are you checking in?' },
  { id: 'restaurante', titulo: 'Restaurante do começo ao fim', semana: 3, papel: 'a waiter at a casual American restaurant. Take the order, answer questions about dishes, and later bring the check. Include one small mistake on the check so the learner has to point it out.', abertura: "Hi there! Welcome in. Can I start you off with something to drink?" },
  { id: 'livre', titulo: 'Conversa livre', semana: -1, papel: 'a curious, friendly person the learner met while traveling. Chat about their life, work in marketing, travel plans, hobbies, Brazil.', abertura: "Hey! So where are you from? I love your accent." },
];

// Teste de nível: perguntas de leitura e de escuta (ouvir = texto falado pela voz)
export const TESTE = [
  { nivel: 1, q: 'Como se diz "Prazer em te conhecer"?', opcoes: ['Nice to meet you', 'Nice to see you again', 'Good to know you'], certa: 0 },
  { nivel: 1, ouvir: 'Where are you from?', q: 'O que a pessoa perguntou?', opcoes: ['De onde você é?', 'Onde você está?', 'Para onde você vai?'], certa: 0 },
  { nivel: 1, q: '"I have two brothers." significa:', opcoes: ['Tenho dois irmãos', 'Tenho duas irmãs', 'Somos dois irmãos'], certa: 0 },
  { nivel: 2, q: 'Complete: "Yesterday I ___ to the beach."', opcoes: ['went', 'go', 'gone'], certa: 0 },
  { nivel: 2, ouvir: "I'm gonna grab something to eat. Want anything?", q: 'O que a pessoa vai fazer?', opcoes: ['Pegar algo pra comer', 'Ir embora', 'Fazer uma ligação'], certa: 0 },
  { nivel: 2, q: '"Could you tell me when to get off?" significa:', opcoes: ['Pode me avisar quando descer?', 'Pode me dizer quando sair do trabalho?', 'Pode desligar?'], certa: 0 },
  { nivel: 3, q: 'Complete: "I\'ve lived here ___ 2019."', opcoes: ['since', 'for', 'during'], certa: 0 },
  { nivel: 3, ouvir: "Honestly, I'd skip the tower. It's overpriced and always packed.", q: 'O que a pessoa acha da torre?', opcoes: ['Cara e lotada, não vale a pena', 'Imperdível', 'Fechada hoje'], certa: 0 },
  { nivel: 3, q: '"We should hang out sometime." significa:', opcoes: ['A gente devia sair qualquer dia', 'A gente deveria pendurar isso', 'A gente precisa ir embora'], certa: 0 },
  { nivel: 4, q: '"If I had known, I ___ you."', opcoes: ["would have told", 'will tell', 'told'], certa: 0 },
  { nivel: 4, ouvir: "I was gonna call you, but my phone died, so I figured I'd just swing by.", q: 'Por que a pessoa apareceu sem ligar?', opcoes: ['O celular descarregou', 'Esqueceu o número', 'Estava sem tempo'], certa: 0 },
  { nivel: 4, q: '"She\'s been putting off the decision." significa:', opcoes: ['Ela está adiando a decisão', 'Ela tomou a decisão', 'Ela desistiu da decisão'], certa: 0 },
];
