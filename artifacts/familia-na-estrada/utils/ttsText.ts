/**
 * Text utilities to make TTS sound more natural in pt-BR.
 * Techniques:
 *  - Strategic ellipses force the engine to pause
 *  - Short sentences get better prosody than one long blob
 *  - Lively intros give each game a distinct "narrator voice"
 */

// ── Sentence splitter ────────────────────────────────────────────────────
export function splitSentences(text: string): string[] {
  // Keep punctuation attached to its sentence so TTS gets proper intonation.
  const results: string[] = [];
  let buf = '';
  for (let i = 0; i < text.length; i++) {
    buf += text[i];
    const ch = text[i];
    if (ch === '.' || ch === '!' || ch === '?') {
      const trimmed = buf.trim();
      if (trimmed.length > 0) results.push(trimmed);
      buf = '';
    }
  }
  if (buf.trim().length > 0) results.push(buf.trim());
  return results;
}

// ── Punctuation helpers ──────────────────────────────────────────────────
/** Add a dramatic pause after a colon / list separator */
export function withPause(text: string): string {
  return text
    .replace(/:\s+/g, '... ')
    .replace(/;\s+/g, ', ')
    .replace(/\s*\.\s*([A-Z])/g, '. $1');
}

// ─── Per-game narration templates ─────────────────────────────────────────
const TRIVIA_INTROS = [
  'Olá, pessoal! Vamos brincar de perguntas?',
  'Quem aí sabe a resposta dessa?',
  'Hora de testar o conhecimento! Lá vem!',
  'Todo mundo pronto? Essa é divertida!',
  'Vamos lá! Quem acerta essa?',
  'Prestem atenção, a pergunta é...',
  'Essa é boa! Quem sabe?',
];

const RIDDLE_INTROS = [
  'Hum... aqui vai uma charadinha divertida!',
  'Será que vocês conseguem adivinhar?',
  'Pensem bem, tá? Aqui vai!',
  'Essa é interessante! Ouçam com atenção!',
  'Vamos ver quem é esperto!',
  'Atenção, atenção! Charada chegando!',
  'Quem aí desvenda esse mistério?',
];

const RIDDLE_PAUSES = [
  'Hum... deem uma pensadinha...',
  'Pensem, pensem... quem sabe?',
  'Alguém tem uma ideia?',
  'Vamos dar um tempinho para pensar...',
  'Dica: use a imaginação!',
  'Conseguiram descobrir?',
];

const STORY_INTROS = [
  'Olá, criativos! Vamos inventar uma história juntos?',
  'A história começa assim... escutem!',
  'Prontos para criar? A aventura começa!',
  'Vamos usar a imaginação! Lá vai!',
  'Quem quer começar a nossa história?',
];

const WORDCHAIN_REACTIONS = [
  'Muito bom! Agora é a sua vez!',
  'Isso aí! E agora, qual palavra?',
  'Excelente! Continuem assim!',
  'Vamos lá, não parem agora!',
  'Legal! Próxima palavra, por favor!',
  'Fantástico! Continuem!',
];

const SCAVENGER_INTROS = [
  'Olhos bem abertos pela janela!',
  'Vamos procurar juntos? Vejam se acham!',
  'Missão de descoberta! Procurem!',
  'Caçadores, atenção ao redor!',
  'Vamos explorar o que tem lá fora!',
  'Quem consegue encontrar primeiro?',
];

const SINGALONG_INTROS = [
  'Olá, cantores! O desafio de hoje é...',
  'Hora de cantar! Preparem as vozes!',
  'Que tal esse desafio musical?',
  'Preparados? Um, dois, três... já!',
  'Vamos cantar juntos e alto!',
  'Quem aí tem a voz mais bonita?',
];

const WOULDRATHER_INTROS = [
  'Hmm, escolha difícil! Você prefere...',
  'Vamos decidir juntos? Prefiro ou prefiro?',
  'Essa é complicada! O que vocês escolhem?',
  'Hora de escolher! Qual seria?',
  'Dilema! O que seria melhor?',
  'Então, o que vocês preferem?',
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ── Public helpers ───────────────────────────────────────────────────────

export function triviaScript(
  questionNum: number,
  question: string,
  options: string[]
): string[] {
  const intro = pick(TRIVIA_INTROS);
  const letters = ['A', 'B', 'C', 'D'];
  const opts = options
    .map((o, i) => `${letters[i]}... ${o}`)
    .join('. ');
  return [
    `${intro} Pergunta número ${questionNum}.`,
    `${question}`,
    `As opções são. ${opts}.`,
  ];
}

export function triviaCorrect(answer: string): string[] {
  return [pick(['Isso aí!', 'Correto!', 'Arrasou!', 'Sensacional!']), `A resposta certa é... ${answer}.`];
}

export function triviaWrong(letter: string, answer: string): string[] {
  return [`Quase!`, `A resposta certa era a opção ${letter}... ${answer}.`];
}

export function riddleScript(question: string): string[] {
  return [
    pick(RIDDLE_INTROS),
    withPause(question),
    pick(RIDDLE_PAUSES),
  ];
}

export function riddleAnswer(answer: string): string[] {
  return [`A resposta é...`, answer, `Conseguiu?`];
}

export function storyScript(opening: string, playerNum: number, turnInstruction: string): string[] {
  return [
    pick(STORY_INTROS),
    opening,
    `Agora é a vez do Jogador ${playerNum}!`,
    turnInstruction,
  ];
}

export function storyTurnScript(playerNum: number, turnInstruction: string): string[] {
  return [
    `Jogador ${playerNum}!`,
    turnInstruction,
  ];
}

export function wordChainScript(word: string, letter: string): string[] {
  return [
    pick(WORDCHAIN_REACTIONS),
    `A palavra é... ${word}!`,
    `A última letra é o ${letter}.`,
    `Quem consegue uma palavra começando com ${letter}?`,
  ];
}

export function wouldYouRatherScript(optA: string, optB: string): string[] {
  return [
    pick(WOULDRATHER_INTROS),
    `${optA}?`,
    `ou prefere...`,
    `${optB}?`,
    `Pensem bem antes de votar!`,
  ];
}

export function scavengerRemainingScript(items: string[]): string[] {
  if (items.length === 0) {
    return [`Parabéns!`, `Vocês encontraram tudo!`, `Missão cumprida!`];
  }
  const list = items.join(', ');
  return [
    pick(SCAVENGER_INTROS),
    `Ainda falta encontrar...`,
    list,
  ];
}

export function scavengerFoundScript(item: string): string[] {
  return [pick(['Encontraram!', 'Isso!', 'Muito bem!', 'Acharam!']), item];
}

export function singAlongScript(challenge: string): string[] {
  return [
    pick(SINGALONG_INTROS),
    challenge,
  ];
}

export function timerDoneScript(): string[] {
  return [`Tempo esgotado!`, `Valeu a tentativa!`];
}
