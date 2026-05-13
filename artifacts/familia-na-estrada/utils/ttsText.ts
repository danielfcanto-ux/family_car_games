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

// ── Per-game narration templates ─────────────────────────────────────────
const TRIVIA_INTROS = [
  'Atenção! Lá vem a pergunta!',
  'Quem sabe essa? Olha!',
  'Hora de mostrar o que você sabe!',
  'Todo mundo pronto? Lá vai!',
];

const RIDDLE_INTROS = [
  'Hmm... aqui vai uma boa charada!',
  'Será que você consegue adivinhar essa?',
  'Atenção, atenção! Pensem bem!',
  'Essa é difícil... ouçam com atenção!',
];

const RIDDLE_PAUSES = [
  'Hmm... vamos ver quem descobre!',
  'Pensem, pensem...',
  'Quem sabe a resposta?',
  'Deixa o silêncio trabalhar...',
];

const STORY_INTROS = [
  'Hora da história! Cada um vai inventar um pedacinho. Lá vai!',
  'Criem a melhor história da viagem! Começa assim!',
  'Prontos para criar juntos? A história começa com!',
];

const WORDCHAIN_REACTIONS = [
  'Muito bem! Agora atenção!',
  'Boa! E agora?',
  'Excelente! Próxima palavra!',
  'Vamos lá!',
];

const SCAVENGER_INTROS = [
  'Olhos abertos pela janela!',
  'Vejam se conseguem achar!',
  'Missão de exploração! Procurem!',
];

const SINGALONG_INTROS = [
  'Atenção, músicos! O desafio é!',
  'Hora do show! Preparem as vozes!',
  'Que tal esse desafio musical?',
  'Prepara, prepara... já!',
];

const WOULDRATHER_INTROS = [
  'Que dilema! Você prefere...',
  'Escolham com sabedoria! Prefiro ou prefiro?',
  'Essa é difícil! Vocês preferem...',
  'Hora de decidir!',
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
