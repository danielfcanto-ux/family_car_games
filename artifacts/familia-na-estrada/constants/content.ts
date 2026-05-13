export type AgeGroup = 'pequeninos' | 'criancas' | 'aventureiros';

export interface TriviaQuestion {
  question: string;
  options: string[];
  answer: number;
}

export interface Riddle {
  question: string;
  answer: string;
}

export interface WouldYouRather {
  optionA: string;
  optionB: string;
}

export interface StoryPrompt {
  opening: string;
  turns: string[];
}

export interface ScavengerItem {
  item: string;
}

export interface SingAlongChallenge {
  challenge: string;
  hint: string;
}

export interface WordChainRound {
  startWord: string;
  category: string;
}

export const GAME_LABELS: Record<string, string> = {
  trivia: 'Perguntas e Respostas',
  riddles: 'Charadas',
  story: 'Construção de História',
  wordchain: 'Cadeia de Palavras',
  wouldyourather: 'Prefiro ou Prefiro',
  scavenger: 'Caça ao Tesouro',
  singalong: 'Desafio Musical',
};

export const GAME_DESCRIPTIONS: Record<string, string> = {
  trivia: 'Responda perguntas por faixa de idade',
  riddles: 'Adivinhe as charadas divertidas',
  story: 'Cada um inventa um pedaço da história',
  wordchain: 'A última letra vira a primeira da próxima',
  wouldyourather: 'Escolha entre duas situações malucas',
  scavenger: 'Encontre coisas pela janela do carro',
  singalong: 'Desafios musicais para toda a família',
};

export const AGE_GROUP_LABELS: Record<AgeGroup, string> = {
  pequeninos: 'Pequeninos',
  criancas: 'Crianças',
  aventureiros: 'Aventureiros',
};

export const AGE_GROUP_RANGE: Record<AgeGroup, string> = {
  pequeninos: '4–6 anos',
  criancas: '7–10 anos',
  aventureiros: '11–14 anos',
};

// ──────────────────────────────────────────────
// TRIVIA
// ──────────────────────────────────────────────
export const TRIVIA: Record<AgeGroup, TriviaQuestion[]> = {
  pequeninos: [
    { question: 'Qual animal faz "au au"?', options: ['Gato', 'Cachorro', 'Vaca', 'Pato'], answer: 1 },
    { question: 'De que cor é o sol?', options: ['Azul', 'Verde', 'Amarelo', 'Roxo'], answer: 2 },
    { question: 'Quantos dedos tem uma mão?', options: ['Três', 'Quatro', 'Cinco', 'Seis'], answer: 2 },
    { question: 'Qual animal tem uma tromba?', options: ['Leão', 'Girafa', 'Elefante', 'Hipopótamo'], answer: 2 },
    { question: 'Que fruta é amarela e curva?', options: ['Maçã', 'Laranja', 'Uva', 'Banana'], answer: 3 },
    { question: 'Onde moram os peixes?', options: ['Na terra', 'No ar', 'Na água', 'No fogo'], answer: 2 },
    { question: 'Qual desses animais voa?', options: ['Peixe', 'Cachorro', 'Passarinho', 'Tartaruga'], answer: 2 },
    { question: 'Quantos olhos tem uma pessoa?', options: ['Um', 'Dois', 'Três', 'Quatro'], answer: 1 },
    { question: 'Qual animal dorme em casulo antes de virar borboleta?', options: ['Abelha', 'Joaninha', 'Lagarta', 'Grilo'], answer: 2 },
    { question: 'O que sai quando chove?', options: ['Estrelas', 'Água', 'Fogo', 'Areia'], answer: 1 },
  ],
  criancas: [
    { question: 'Qual é a capital do Brasil?', options: ['São Paulo', 'Rio de Janeiro', 'Brasília', 'Belo Horizonte'], answer: 2 },
    { question: 'Quanto é 7 vezes 8?', options: ['54', '56', '58', '63'], answer: 1 },
    { question: 'Qual é o maior planeta do sistema solar?', options: ['Saturno', 'Netuno', 'Júpiter', 'Marte'], answer: 2 },
    { question: 'Quem escreveu "O Sítio do Pica-Pau Amarelo"?', options: ['Clarice Lispector', 'Monteiro Lobato', 'Machado de Assis', 'Jorge Amado'], answer: 1 },
    { question: 'Qual é o maior país do mundo em área?', options: ['Estados Unidos', 'China', 'Rússia', 'Brasil'], answer: 2 },
    { question: 'De quantas cores é composto o arco-íris?', options: ['Cinco', 'Seis', 'Sete', 'Oito'], answer: 2 },
    { question: 'Qual é o maior oceano do mundo?', options: ['Atlântico', 'Índico', 'Ártico', 'Pacífico'], answer: 3 },
    { question: 'Qual animal é o mais rápido na terra?', options: ['Leão', 'Guepardo', 'Cavalo', 'Leopardo'], answer: 1 },
    { question: 'Quantos lados tem um hexágono?', options: ['Quatro', 'Cinco', 'Seis', 'Sete'], answer: 2 },
    { question: 'Qual instrumento tem teclas brancas e pretas?', options: ['Violino', 'Piano', 'Flauta', 'Guitarra'], answer: 1 },
  ],
  aventureiros: [
    { question: 'Em que ano o Brasil foi descoberto pelos portugueses?', options: ['1492', '1500', '1520', '1530'], answer: 1 },
    { question: 'Qual é o elemento químico com símbolo "Fe"?', options: ['Fósforo', 'Flúor', 'Ferro', 'Frânco'], answer: 2 },
    { question: 'Quantos estados tem o Brasil?', options: ['24', '25', '26', '27'], answer: 2 },
    { question: 'Qual é a montanha mais alta do mundo?', options: ['Monte Fuji', 'Kilimanjaro', 'Aconcágua', 'Monte Everest'], answer: 3 },
    { question: 'Quem pintou a Mona Lisa?', options: ['Michelangelo', 'Rafael', 'Leonardo da Vinci', 'Van Gogh'], answer: 2 },
    { question: 'Qual é a fórmula química da água?', options: ['CO2', 'H2O', 'O2', 'NaCl'], answer: 1 },
    { question: 'Em que continente fica o Egito?', options: ['Ásia', 'Europa', 'América', 'África'], answer: 3 },
    { question: 'Qual foi o primeiro astronauta a pisar na Lua?', options: ['Yuri Gagarin', 'Neil Armstrong', 'Buzz Aldrin', 'John Glenn'], answer: 1 },
    { question: 'Qual é o rio mais longo do mundo?', options: ['Rio Nilo', 'Rio Amazonas', 'Rio Mississipi', 'Rio Yangtzé'], answer: 0 },
    { question: 'Em que país nasceu Albert Einstein?', options: ['Áustria', 'Suíça', 'Alemanha', 'Estados Unidos'], answer: 2 },
  ],
};

// ──────────────────────────────────────────────
// CHARADAS
// ──────────────────────────────────────────────
export const RIDDLES: Record<AgeGroup, Riddle[]> = {
  pequeninos: [
    { question: 'Tem dentes mas não morde. O que é?', answer: 'Pente!' },
    { question: 'Tenho pescoço mas não tenho cabeça. O que sou?', answer: 'Garrafa!' },
    { question: 'O que é, o que é: quanto mais seco, mais molhado fica?', answer: 'A toalha!' },
    { question: 'Sobe a serra e não tem pé. O que é?', answer: 'Fumaça!' },
    { question: 'Tenho asas mas não sou pássaro, levo pessoas mas não tenho pernas. O que sou?', answer: 'Avião!' },
    { question: 'Quando está dentro é vermelho, quando está fora é verde. O que é?', answer: 'Melancia!' },
    { question: 'O que cai em pé e corre deitado?', answer: 'A chuva!' },
    { question: 'Tenho olhos mas não vejo, tenho nariz mas não cheiro. O que sou?', answer: 'Rosto de boneco!' },
  ],
  criancas: [
    { question: 'Quanto mais paredes construo, mais portas aparecem. O que sou?', answer: 'Labirinto!' },
    { question: 'Nasço grande e morro pequeno. O que sou?', answer: 'Vela!' },
    { question: 'Falo todas as línguas mas nunca aprendi nenhuma. O que sou?', answer: 'Eco!' },
    { question: 'Quanto mais você me tira, maior fico. O que sou?', answer: 'Buraco!' },
    { question: 'Tenho cidades mas não tenho casas, montanhas mas não tenho árvores, água mas não tenho peixes. O que sou?', answer: 'Mapa!' },
    { question: 'O que tem quatro pernas de manhã, duas ao meio-dia e três à noite?', answer: 'O ser humano!' },
    { question: 'Quanto mais me encho, mais leve fico. O que sou?', answer: 'Balão!' },
    { question: 'Corro mas não tenho pernas, tenho boca mas não falo. O que sou?', answer: 'Rio!' },
  ],
  aventureiros: [
    { question: 'Sou sempre igual mas nunca me repito. O que sou?', answer: 'Uma data do calendário!' },
    { question: 'Ando sem pernas, corro sem braços. O que sou?', answer: 'O tempo!' },
    { question: 'Tenho um olho mas não enxergo. O que sou?', answer: 'Agulha!' },
    { question: 'Sou da terra e voo pelos ares, mas não sou pássaro nem inseto. O que sou?', answer: 'Poeira no vento!' },
    { question: 'Ando de cabeça para baixo e nunca me canso. O que sou?', answer: 'Pregos na sola do sapato... ou morcego!' },
    { question: 'Posso ser quebrado sem ser tocado e perdido sem ser achado. O que sou?', answer: 'Silêncio!' },
    { question: 'Quanto mais tiro, mais deixo. O que sou?', answer: 'Rastro!' },
    { question: 'Sou mais fácil de entrar do que de sair. O que sou?', answer: 'Problema!' },
  ],
};

// ──────────────────────────────────────────────
// CONSTRUÇÃO DE HISTÓRIA
// ──────────────────────────────────────────────
export const STORIES: Record<AgeGroup, StoryPrompt[]> = {
  pequeninos: [
    {
      opening: 'Era uma vez um dragãozinho bebê que não conseguia soltar fogo. Um dia, ele decidiu...',
      turns: ['O jogador 1 continua a história!', 'O jogador 2 adiciona algo incrível!', 'O jogador 3 cria uma surpresa!', 'O jogador 4 inventa o final!'],
    },
    {
      opening: 'A formiguinha Lili encontrou uma porta mágica no jardim. Quando ela abriu, viu...',
      turns: ['O jogador 1 descreve o que Lili viu!', 'O jogador 2 faz algo acontecer!', 'O jogador 3 traz um novo personagem!', 'O jogador 4 termina a aventura!'],
    },
    {
      opening: 'O cachorrinho Bolinha descobriu que podia falar com os animais. O primeiro animal que ele encontrou foi...',
      turns: ['O jogador 1 continua!', 'O jogador 2 adiciona um problema!', 'O jogador 3 resolve o problema!', 'O jogador 4 cria o final feliz!'],
    },
  ],
  criancas: [
    {
      opening: 'A professora entrou na sala e anunciou: "Hoje faremos uma viagem especial!" Todos ficaram surpresos quando...',
      turns: ['O jogador 1 continua a história!', 'O jogador 2 cria um obstáculo!', 'O jogador 3 ajuda os personagens!', 'O jogador 4 cria o final!'],
    },
    {
      opening: 'No fundo do oceano havia uma cidade escondida. Ninguém sabia disso até que um menino curioso chamado Pedro...',
      turns: ['O jogador 1 conta o que Pedro descobriu!', 'O jogador 2 apresenta um personagem novo!', 'O jogador 3 cria o desafio maior!', 'O jogador 4 resolve tudo!'],
    },
    {
      opening: 'O astronauta acordou na estação espacial e percebeu que estava completamente sozinho. Então ele viu algo impossível pela janela...',
      turns: ['O jogador 1 descreve o que ele viu!', 'O jogador 2 adiciona tensão!', 'O jogador 3 cria uma reviravolta!', 'O jogador 4 termina a aventura!'],
    },
  ],
  aventureiros: [
    {
      opening: 'A jovem cientista descobriu uma fórmula que poderia mudar o mundo, mas havia um problema: ela só funcionava se...',
      turns: ['O jogador 1 explica a condição!', 'O jogador 2 apresenta o vilão!', 'O jogador 3 revela um segredo!', 'O jogador 4 cria o clímax e o final!'],
    },
    {
      opening: 'A última mensagem do explorador dizia: "Encontrei algo impossível no coração da floresta. Se alguém ler isso..." Depois, silêncio.',
      turns: ['O jogador 1 conta quem encontrou a mensagem!', 'O jogador 2 descreve a floresta!', 'O jogador 3 revela o segredo do explorador!', 'O jogador 4 decide o destino de todos!'],
    },
    {
      opening: 'O músico chegou à cidade onde ninguém tinha memórias além de 24 horas. Para sobreviver, ele precisava...',
      turns: ['O jogador 1 conta o plano do músico!', 'O jogador 2 cria uma complicação!', 'O jogador 3 apresenta um aliado inesperado!', 'O jogador 4 termina a história!'],
    },
  ],
};

// ──────────────────────────────────────────────
// CADEIA DE PALAVRAS
// ──────────────────────────────────────────────
export const WORD_CHAINS: Record<AgeGroup, WordChainRound[]> = {
  pequeninos: [
    { startWord: 'ELEFANTE', category: 'Animais' },
    { startWord: 'BOLO', category: 'Comidas' },
    { startWord: 'ONÇA', category: 'Animais' },
    { startWord: 'ARVORE', category: 'Natureza' },
    { startWord: 'ESTRELA', category: 'Espaço' },
    { startWord: 'ABACAXI', category: 'Frutas' },
    { startWord: 'IGLU', category: 'Lugares' },
    { startWord: 'UVA', category: 'Frutas' },
    { startWord: 'AMIGO', category: 'Pessoas' },
    { startWord: 'ORCA', category: 'Animais' },
  ],
  criancas: [
    { startWord: 'BRASIL', category: 'Países' },
    { startWord: 'LEAO', category: 'Animais selvagens' },
    { startWord: 'OCEANO', category: 'Natureza' },
    { startWord: 'ONDA', category: 'Natureza' },
    { startWord: 'AVIAO', category: 'Transportes' },
    { startWord: 'ORQUESTRA', category: 'Música' },
    { startWord: 'ASTRONOMIA', category: 'Ciência' },
    { startWord: 'AMSTERDAM', category: 'Cidades' },
    { startWord: 'MOSAICO', category: 'Arte' },
    { startWord: 'ORIGAMI', category: 'Arte' },
  ],
  aventureiros: [
    { startWord: 'FILOSOFIA', category: 'Sabedoria' },
    { startWord: 'ARQUEOLOGIA', category: 'Ciência' },
    { startWord: 'ANATOMIA', category: 'Ciência' },
    { startWord: 'ALGORITMO', category: 'Tecnologia' },
    { startWord: 'ORCHESTRA', category: 'Música' },
    { startWord: 'ASTROLOGIA', category: 'Mistério' },
    { startWord: 'ABISMO', category: 'Natureza' },
    { startWord: 'OPTICA', category: 'Ciência' },
    { startWord: 'ASTROFISICA', category: 'Ciência' },
    { startWord: 'ALQUIMIA', category: 'História' },
  ],
};

// ──────────────────────────────────────────────
// PREFIRO OU PREFIRO
// ──────────────────────────────────────────────
export const WOULD_YOU_RATHER: Record<AgeGroup, WouldYouRather[]> = {
  pequeninos: [
    { optionA: 'Comer pizza', optionB: 'Comer sorvete' },
    { optionA: 'Ser um super-herói', optionB: 'Ser uma princesa ou príncipe' },
    { optionA: 'Ter um cachorro', optionB: 'Ter um gato' },
    { optionA: 'Ir à praia', optionB: 'Ir ao parque de diversões' },
    { optionA: 'Comer brócolis por um mês', optionB: 'Nunca mais comer doce' },
    { optionA: 'Ter superpoder de voar', optionB: 'Ter superpoder de invisibilidade' },
    { optionA: 'Ser um dinossauro', optionB: 'Ser um unicórnio' },
    { optionA: 'Morar embaixo do mar', optionB: 'Morar nas nuvens' },
    { optionA: 'Comer macarrão com chocolate', optionB: 'Beber suco de espinafre' },
    { optionA: 'Ter 10 irmãos', optionB: 'Ser filho único para sempre' },
  ],
  criancas: [
    { optionA: 'Voar como um pássaro', optionB: 'Respirar embaixo d\'água como peixe' },
    { optionA: 'Ser invisível', optionB: 'Conseguir ler mentes' },
    { optionA: 'Comer pizza de chocolate', optionB: 'Tomar banho de sorvete de baunilha' },
    { optionA: 'Morar na Lua', optionB: 'Morar no fundo do mar' },
    { optionA: 'Não usar celular por um mês', optionB: 'Comer a mesma comida todo dia por um mês' },
    { optionA: 'Saber falar todos os idiomas', optionB: 'Saber tocar todos os instrumentos' },
    { optionA: 'Voltar ao passado', optionB: 'Ir ao futuro' },
    { optionA: 'Ter um dragão de estimação', optionB: 'Ter um robô assistente' },
    { optionA: 'Nunca precisar dormir', optionB: 'Nunca sentir fome' },
    { optionA: 'Ser o jogador mais habilidoso do Brasil', optionB: 'Ser o artista mais famoso do país' },
  ],
  aventureiros: [
    { optionA: 'Ser famoso mas sem dinheiro', optionB: 'Ser rico mas completamente desconhecido' },
    { optionA: 'Viver no passado sem tecnologia', optionB: 'Viver no futuro sem nostalgia' },
    { optionA: 'Não ter internet por um ano', optionB: 'Não sair de casa por seis meses' },
    { optionA: 'Descobrir a cura de uma doença grave', optionB: 'Inventar uma fonte de energia limpa infinita' },
    { optionA: 'Saber o momento exato da própria morte', optionB: 'Nunca saber quando vai morrer mas morrer mais cedo' },
    { optionA: 'Ter toda a sabedoria do mundo', optionB: 'Ter toda a felicidade do mundo' },
    { optionA: 'Ser o presidente do país por um dia', optionB: 'Ser um astronauta em uma missão espacial real' },
    { optionA: 'Esquecer completamente sua infância', optionB: 'Nunca poder fazer novos amigos' },
    { optionA: 'Morar sozinho em uma ilha paradisíaca', optionB: 'Morar em uma cidade movimentada com seus amigos' },
    { optionA: 'Ter o dom de cura para as pessoas', optionB: 'Ter o dom de falar com os animais' },
  ],
};

// ──────────────────────────────────────────────
// CAÇA AO TESOURO
// ──────────────────────────────────────────────
export const SCAVENGER: Record<AgeGroup, ScavengerItem[]> = {
  pequeninos: [
    { item: 'Um carro vermelho' },
    { item: 'Uma vaca' },
    { item: 'Uma árvore muito grande' },
    { item: 'Um caminhão' },
    { item: 'Uma casa azul' },
    { item: 'Um cachorro' },
    { item: 'Uma placa de trânsito' },
    { item: 'Uma ponte' },
    { item: 'Um rio ou lago' },
    { item: 'Uma bicicleta' },
    { item: 'Um ônibus' },
    { item: 'Uma nuvem em forma de animal' },
  ],
  criancas: [
    { item: 'Um trator ou máquina agrícola' },
    { item: 'Um posto de gasolina' },
    { item: 'Uma torre de água' },
    { item: 'Uma ambulância' },
    { item: 'Um campo de futebol' },
    { item: 'Uma antena de celular' },
    { item: 'Um caminhão de lixo' },
    { item: 'Uma moto de entrega' },
    { item: 'Uma escola ou colégio' },
    { item: 'Um supermercado' },
    { item: 'Uma banca de jornal' },
    { item: 'Um semáforo piscando' },
  ],
  aventureiros: [
    { item: 'Um viaduto ou passarela' },
    { item: 'Uma usina ou fábrica' },
    { item: 'Uma chaminé de fábrica' },
    { item: 'Um silo de grãos' },
    { item: 'Uma antena de rádio ou TV' },
    { item: 'Um carro importado raro' },
    { item: 'Um ponto turístico histórico' },
    { item: 'Um rio poluído (triste mas verdadeiro)' },
    { item: 'Um veículo elétrico' },
    { item: 'Uma câmera de segurança' },
    { item: 'Uma placa com nome de cidade nova' },
    { item: 'Um grafite ou arte urbana bonita' },
  ],
};

// ──────────────────────────────────────────────
// DESAFIO MUSICAL
// ──────────────────────────────────────────────
export const SING_ALONG: Record<AgeGroup, SingAlongChallenge[]> = {
  pequeninos: [
    { challenge: 'Cante "Parabéns pra Você" mais rápido que conseguir!', hint: 'Todo mundo junto!' },
    { challenge: 'Cante "Borboletinha" com voz de gigante!', hint: 'Bor-bo-le-ti-nha...' },
    { challenge: 'Cante "Sapo Não Lava o Pé" mas substitua "sapo" por "jacaré"!', hint: 'Jacaré não lava o pé...' },
    { challenge: 'Cante qualquer música só usando a vogal "A"!', hint: 'Aaaa aa aaa...' },
    { challenge: 'Invente uma música sobre o carro em que vocês estão!', hint: 'O carro nosso tem...' },
    { challenge: 'Cante "Atirei o Pau no Gato" mas troque "gato" por "robô"!', hint: 'Atirei o pau no robô...' },
    { challenge: 'Cante uma música de novela que você conhece!', hint: 'Qualquer uma vale!' },
    { challenge: 'Todo mundo cante "Ciranda Cirandinha" juntos!', hint: 'Ciranda, cirandinha...' },
  ],
  criancas: [
    { challenge: 'Invente uma música sobre a viagem de hoje com pelo menos 4 versos!', hint: 'Mostre criatividade!' },
    { challenge: 'Cante uma música de desenho animado com voz de ópera!', hint: 'Bem dramático!' },
    { challenge: 'Cante "O Leãozinho" do Caetano Veloso!', hint: 'Hoje eu quis falar de amor...' },
    { challenge: 'Faça um rap de 20 segundos sobre o que você viu na estrada hoje!', hint: 'Vai com ritmo!' },
    { challenge: 'Cante qualquer música mas troque todas as palavras por nomes de comida!', hint: 'Exemplo: amor vira pizza' },
    { challenge: 'Cante "Aquarela" do Toquinho com a voz mais bonita que tiver!', hint: 'Numa folha qualquer...' },
    { challenge: 'Invente uma jingle para um produto imaginário!', hint: 'Como um comercial!' },
    { challenge: 'Cante "Pais e Filhos" do Legião Urbana (pelo menos o refrão)!', hint: 'Que mundo louco...' },
  ],
  aventureiros: [
    { challenge: 'Improvise uma música inteira sobre essa viagem — com verso, refrão e ponte!', hint: 'Mostre seu talento!' },
    { challenge: 'Cante uma música popular mas mude a letra para falar sobre carros!', hint: 'Adapte a melodia!' },
    { challenge: 'Faça um battle de rap de 30 segundos contra outra pessoa no carro!', hint: 'Sem ofensas pesadas!' },
    { challenge: 'Cante "Garota de Ipanema" mas sobre alguém que vocês conhecem!', hint: 'Olha que coisa mais linda...' },
    { challenge: 'Misture duas músicas completamente diferentes em uma só!', hint: 'Funk com MPB vale!' },
    { challenge: 'Invente uma canção triste sobre um pneu furado, ao estilo brega!', hint: 'Drama total!' },
    { challenge: 'Cante a intro de pelo menos 5 músicas diferentes em sequência!', hint: 'Quem reconhece mais?' },
    { challenge: 'Improvise uma balada sobre o lugar para onde estão indo!', hint: 'Poético e bonito!' },
  ],
};
