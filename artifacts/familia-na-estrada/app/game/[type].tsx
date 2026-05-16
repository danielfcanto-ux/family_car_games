import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useLocalSearchParams } from 'expo-router';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { GameHeader } from '@/components/GameHeader';
import { ScoreStrip } from '@/components/ScoreStrip';
import { SpeakButton } from '@/components/SpeakButton';
import {
  AgeGroup,
  GAME_LABELS,
  Riddle,
  RIDDLES,
  SCAVENGER,
  SING_ALONG,
  STORIES,
  TRIVIA,
  TriviaQuestion,
  WORD_CHAINS,
  WOULD_YOU_RATHER,
} from '@/constants/content';
import {
  riddleAnswer,
  riddleScript,
  scavengerRemainingScript,
  singAlongScript,
  storyScript,
  storyTurnScript,
  timerDoneScript,
  triviaCorrect,
  triviaScript,
  triviaWrong,
  wouldYouRatherScript,
  wordChainScript,
} from '@/utils/ttsText';
import { useGame } from '@/context/GameContext';
import { useTTS } from '@/hooks/useTTS';
import { useColors } from '@/hooks/useColors';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const PLAYER_COLORS_GAME = ['#FF6B35', '#2563EB', '#059669', '#DB2777', '#7C3AED', '#D97706'];

// ─── TRIVIA ────────────────────────────────────────────────────────────────
function TriviaGame() {
  const colors = useColors();
  const { ageGroup, isPaused, playerCount, playerAges, addPoint } = useGame();
  const { speak, isSpeaking } = useTTS();
  const { playCorrect, playWrong, playClick, playTurn } = useSoundEffects();

  // One shuffled pool per age group — shared across all players of that age
  const pools = useRef<Record<AgeGroup, TriviaQuestion[]>>({
    pequeninos: shuffle([...TRIVIA.pequeninos]),
    criancas: shuffle([...TRIVIA.criancas]),
    aventureiros: shuffle([...TRIVIA.aventureiros]),
  }).current;
  const poolIdx = useRef<Record<AgeGroup, number>>({ pequeninos: 0, criancas: 0, aventureiros: 0 }).current;

  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);

  const getPlayerAge = (p: number): AgeGroup => playerAges[p] || ageGroup;
  const currentAge = getPlayerAge(currentPlayer);
  const item = pools[currentAge][poolIdx[currentAge] % pools[currentAge].length];
  const letters = ['A', 'B', 'C', 'D'];
  const playerColor = PLAYER_COLORS_GAME[currentPlayer % PLAYER_COLORS_GAME.length];

  const handleSpeak = useCallback(() => {
    if (!item) return;
    speak(triviaScript(poolIdx[currentAge] + 1, item.question, item.options));
  }, [item, currentAge, speak]);

  useEffect(() => {
    if (!isPaused && item) {
      const timer = setTimeout(() => handleSpeak(), 500);
      return () => clearTimeout(timer);
    }
  }, [currentPlayer, isPaused]);

  const handleSelect = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    playClick();
    if (i === item.answer) {
      addPoint(currentPlayer);
      playCorrect();
      speak(triviaCorrect(item.options[item.answer]));
    } else {
      playWrong();
      speak(triviaWrong(letters[item.answer], item.options[item.answer]));
    }
  };

  const handleNext = () => {
    playClick();
    playTurn();
    poolIdx[currentAge] = (poolIdx[currentAge] + 1) % pools[currentAge].length;
    if (poolIdx[currentAge] === 0) pools[currentAge] = shuffle([...TRIVIA[currentAge]]);
    setSelected(null);
    setCurrentPlayer((p) => (p + 1) % playerCount);
  };

  const optionBg = (i: number) => {
    if (selected === null) return colors.card;
    if (i === item.answer) return '#059669';
    if (i === selected && selected !== item.answer) return '#EF4444';
    return colors.card;
  };
  const optionFg = (i: number) => {
    if (selected === null) return colors.foreground;
    if (i === item.answer || (i === selected && selected !== item.answer)) return '#fff';
    return colors.foreground;
  };

  const ageLabel: Record<AgeGroup, string> = { pequeninos: '4–6 anos', criancas: '7–10 anos', aventureiros: '11–14 anos' };

  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.gameContent} showsVerticalScrollIndicator={false}>
      {/* Current player turn banner */}
      <View style={[styles.playerTurnBanner, { backgroundColor: playerColor }]}>
        <Text style={styles.playerTurnText}>Vez do Jogador {currentPlayer + 1}</Text>
        <View style={styles.playerTurnAge}>
          <Text style={styles.playerTurnAgeText}>{ageLabel[currentAge]}</Text>
        </View>
      </View>

      <View style={[styles.questionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.questionText, { color: colors.foreground }]}>{item.question}</Text>
      </View>

      <View style={styles.options}>
        {item.options.map((opt, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.optionBtn, { backgroundColor: optionBg(i), borderColor: colors.border }]}
            onPress={() => handleSelect(i)}
            activeOpacity={0.8}
            disabled={selected !== null}
          >
            <View style={[styles.optionLetter, { backgroundColor: colors.muted }]}>
              <Text style={[styles.optionLetterText, { color: colors.foreground }]}>{letters[i]}</Text>
            </View>
            <Text style={[styles.optionText, { color: optionFg(i) }]}>{opt}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.bottomRow}>
        <SpeakButton onPress={handleSpeak} isSpeaking={isSpeaking} />
        {selected !== null && (
          <TouchableOpacity
            style={[styles.nextBtn, { backgroundColor: colors.secondary }]}
            onPress={handleNext}
          >
            <Text style={styles.nextBtnText}>Próxima</Text>
            <Ionicons name="chevron-forward" size={20} color="#fff" />
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}

// ─── CHARADAS ──────────────────────────────────────────────────────────────
function RiddlesGame() {
  const colors = useColors();
  const { ageGroup, isPaused, playerCount, playerAges } = useGame();
  const { speak, isSpeaking } = useTTS();

  const pools = useRef<Record<AgeGroup, Riddle[]>>({
    pequeninos: shuffle([...RIDDLES.pequeninos]),
    criancas: shuffle([...RIDDLES.criancas]),
    aventureiros: shuffle([...RIDDLES.aventureiros]),
  }).current;
  const poolIdx = useRef<Record<AgeGroup, number>>({ pequeninos: 0, criancas: 0, aventureiros: 0 }).current;

  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const getPlayerAge = (p: number): AgeGroup => playerAges[p] || ageGroup;
  const currentAge = getPlayerAge(currentPlayer);
  const item = pools[currentAge][poolIdx[currentAge] % pools[currentAge].length];
  const playerColor = PLAYER_COLORS_GAME[currentPlayer % PLAYER_COLORS_GAME.length];
  const ageLabel: Record<AgeGroup, string> = { pequeninos: '4–6 anos', criancas: '7–10 anos', aventureiros: '11–14 anos' };

  const handleSpeak = useCallback(() => {
    if (!item) return;
    speak(riddleScript(item.question));
  }, [item, speak]);

  const handleSpeakAnswer = () => {
    if (!item) return;
    speak(riddleAnswer(item.answer));
  };

  useEffect(() => {
    setShowAnswer(false);
    if (!isPaused && item) {
      const timer = setTimeout(() => handleSpeak(), 400);
      return () => clearTimeout(timer);
    }
  }, [currentPlayer, isPaused]);

  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    poolIdx[currentAge] = (poolIdx[currentAge] + 1) % pools[currentAge].length;
    if (poolIdx[currentAge] === 0) pools[currentAge] = shuffle([...RIDDLES[currentAge]]);
    setShowAnswer(false);
    setCurrentPlayer((p) => (p + 1) % playerCount);
  };

  return (
    <View style={styles.gameContent}>
      <View style={[styles.playerTurnBanner, { backgroundColor: playerColor }]}>
        <Text style={styles.playerTurnText}>Vez do Jogador {currentPlayer + 1}</Text>
        <View style={styles.playerTurnAge}>
          <Text style={styles.playerTurnAgeText}>{ageLabel[currentAge]}</Text>
        </View>
      </View>

      <View style={[styles.questionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <MaterialIcons name="help-outline" size={32} color={colors.primary} style={{ marginBottom: 8 }} />
        <Text style={[styles.questionText, { color: colors.foreground }]}>{item.question}</Text>
      </View>

      {showAnswer ? (
        <View style={[styles.answerCard, { backgroundColor: '#059669' }]}>
          <Text style={styles.answerLabel}>Resposta:</Text>
          <Text style={styles.answerText}>{item.answer}</Text>
        </View>
      ) : (
        <TouchableOpacity
          style={[styles.revealBtn, { backgroundColor: colors.muted, borderColor: colors.border }]}
          onPress={() => {
            setShowAnswer(true);
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            handleSpeakAnswer();
          }}
        >
          <Ionicons name="eye-outline" size={20} color={colors.mutedForeground} />
          <Text style={[styles.revealBtnText, { color: colors.mutedForeground }]}>
            Ver resposta
          </Text>
        </TouchableOpacity>
      )}

      <View style={styles.bottomRow}>
        <SpeakButton onPress={handleSpeak} isSpeaking={isSpeaking} label="Ouvir Charada" />
        <TouchableOpacity
          style={[styles.nextBtn, { backgroundColor: colors.secondary }]}
          onPress={handleNext}
        >
          <Text style={styles.nextBtnText}>Próxima</Text>
          <Ionicons name="chevron-forward" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ─── CONSTRUÇÃO DE HISTÓRIA ────────────────────────────────────────────────
function StoryGame() {
  const colors = useColors();
  const { ageGroup, isPaused, playerCount } = useGame();
  const { speak, isSpeaking } = useTTS();
  const items = useRef(shuffle(STORIES[ageGroup])).current;
  const [storyIdx, setStoryIdx] = useState(0);
  const [turnIdx, setTurnIdx] = useState(0);

  const story = items[storyIdx];
  const currentTurn = story.turns[turnIdx % story.turns.length];
  const playerNum = (turnIdx % playerCount) + 1;

  const handleSpeakOpening = useCallback(() => {
    speak(storyScript(story.opening, playerNum, currentTurn));
  }, [story, playerNum, currentTurn, speak]);

  const handleSpeakTurn = useCallback(() => {
    speak(storyTurnScript(playerNum, currentTurn));
  }, [playerNum, currentTurn, speak]);

  useEffect(() => {
    if (!isPaused) {
      const timer = setTimeout(() => handleSpeakOpening(), 500);
      return () => clearTimeout(timer);
    }
  }, [storyIdx, isPaused]);

  const handleNextTurn = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const next = turnIdx + 1;
    if (next >= story.turns.length) {
      setStoryIdx((i) => (i + 1) % items.length);
      setTurnIdx(0);
    } else {
      setTurnIdx(next);
      const nextPlayer = (next % playerCount) + 1;
      setTimeout(() => speak(storyTurnScript(nextPlayer, story.turns[next])), 300);
    }
  };

  return (
    <View style={styles.gameContent}>
      <View style={[styles.questionCard, { backgroundColor: colors.secondary }]}>
        <Text style={[styles.storyLabel, { color: 'rgba(255,255,255,0.7)' }]}>Começo da história</Text>
        <Text style={[styles.storyOpening, { color: '#fff' }]}>{story.opening}</Text>
      </View>

      <View style={[styles.turnCard, { backgroundColor: colors.accent }]}>
        <Text style={[styles.turnPlayer, { color: colors.accentForeground }]}>
          Jogador {playerNum}
        </Text>
        <Text style={[styles.turnInstruction, { color: colors.accentForeground }]}>
          {currentTurn}
        </Text>
      </View>

      <View style={styles.playerDots}>
        {Array.from({ length: playerCount }, (_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              {
                backgroundColor:
                  i === turnIdx % playerCount ? colors.primary : colors.border,
                transform: [{ scale: i === turnIdx % playerCount ? 1.3 : 1 }],
              },
            ]}
          />
        ))}
      </View>

      <View style={styles.bottomRow}>
        <SpeakButton onPress={handleSpeakOpening} isSpeaking={isSpeaking} label="Ouvir Início" />
        <TouchableOpacity
          style={[styles.nextBtn, { backgroundColor: colors.primary }]}
          onPress={handleNextTurn}
        >
          <Text style={styles.nextBtnText}>Próximo Jogador</Text>
          <Ionicons name="chevron-forward" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ─── CADEIA DE PALAVRAS ───────────────────────────────────────────────────
function WordChainGame() {
  const colors = useColors();
  const { ageGroup, isPaused } = useGame();
  const { speak, isSpeaking } = useTTS();
  const items = useRef(shuffle(WORD_CHAINS[ageGroup])).current;
  const [idx, setIdx] = useState(0);

  const item = items[idx];
  const lastLetter = item.startWord.slice(-1);

  const handleSpeak = useCallback(() => {
    speak(wordChainScript(item.startWord, lastLetter));
  }, [item, lastLetter, speak]);

  useEffect(() => {
    if (!isPaused) {
      const timer = setTimeout(() => handleSpeak(), 400);
      return () => clearTimeout(timer);
    }
  }, [idx, isPaused]);

  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setIdx((i) => (i + 1) % items.length);
  };

  return (
    <View style={styles.gameContent}>
      <Text style={[styles.progressText, { color: colors.mutedForeground }]}>
        Categoria: {item.category}
      </Text>

      <View style={[styles.wordCard, { backgroundColor: colors.secondary }]}>
        <Text style={styles.wordCardLabel}>Palavra atual</Text>
        <Text style={styles.wordMain}>
          {item.startWord.slice(0, -1)}
          <Text style={[styles.wordLastLetter, { color: colors.accent }]}>{lastLetter}</Text>
        </Text>
        <View style={[styles.letterBadge, { backgroundColor: colors.accent }]}>
          <Text style={[styles.letterBadgeText, { color: colors.accentForeground }]}>
            Próxima palavra começa com: {lastLetter}
          </Text>
        </View>
      </View>

      <View style={[styles.instructionCard, { backgroundColor: colors.muted }]}>
        <Ionicons name="mic-outline" size={20} color={colors.mutedForeground} />
        <Text style={[styles.instructionText, { color: colors.mutedForeground }]}>
          Quem consegue dizer uma palavra começando com a letra{' '}
          <Text style={{ fontFamily: 'Inter_700Bold', color: colors.primary }}>{lastLetter}</Text>?
        </Text>
      </View>

      <View style={styles.bottomRow}>
        <SpeakButton onPress={handleSpeak} isSpeaking={isSpeaking} label="Ouvir Palavra" />
        <TouchableOpacity
          style={[styles.nextBtn, { backgroundColor: colors.secondary }]}
          onPress={handleNext}
        >
          <Text style={styles.nextBtnText}>Próxima</Text>
          <Ionicons name="chevron-forward" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ─── PREFIRO OU PREFIRO ───────────────────────────────────────────────────
function WouldYouRatherGame() {
  const colors = useColors();
  const { ageGroup, isPaused } = useGame();
  const { speak, isSpeaking } = useTTS();
  const items = useRef(shuffle(WOULD_YOU_RATHER[ageGroup])).current;
  const [idx, setIdx] = useState(0);
  const [votesA, setVotesA] = useState(0);
  const [votesB, setVotesB] = useState(0);
  const [voted, setVoted] = useState(false);

  const item = items[idx];

  const handleSpeak = useCallback(() => {
    speak(wouldYouRatherScript(item.optionA, item.optionB));
  }, [item, speak]);

  useEffect(() => {
    setVotesA(0);
    setVotesB(0);
    setVoted(false);
    if (!isPaused) {
      const timer = setTimeout(() => handleSpeak(), 400);
      return () => clearTimeout(timer);
    }
  }, [idx, isPaused]);

  const handleVote = (option: 'A' | 'B') => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (option === 'A') setVotesA((v) => v + 1);
    else setVotesB((v) => v + 1);
    setVoted(true);
  };

  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setIdx((i) => (i + 1) % items.length);
  };

  const totalVotes = votesA + votesB;

  return (
    <View style={styles.gameContent}>
      <Text style={[styles.progressText, { color: colors.mutedForeground }]}>
        Dilema {idx + 1} de {items.length}
      </Text>

      <View style={styles.wyrRow}>
        <TouchableOpacity
          style={[
            styles.wyrCard,
            { backgroundColor: '#2563EB', borderColor: '#1D4ED8' },
            voted && { opacity: 0.85 },
          ]}
          onPress={() => handleVote('A')}
          activeOpacity={0.85}
        >
          <Text style={styles.wyrLetter}>A</Text>
          <Text style={styles.wyrOption}>{item.optionA}</Text>
          {voted && (
            <View style={styles.voteTag}>
              <Text style={styles.voteTagText}>{votesA} voto{votesA !== 1 ? 's' : ''}</Text>
            </View>
          )}
        </TouchableOpacity>

        <View style={[styles.wyrDivider, { backgroundColor: colors.muted }]}>
          <Text style={[styles.wyrOr, { color: colors.mutedForeground }]}>ou</Text>
        </View>

        <TouchableOpacity
          style={[
            styles.wyrCard,
            { backgroundColor: '#DB2777', borderColor: '#BE185D' },
            voted && { opacity: 0.85 },
          ]}
          onPress={() => handleVote('B')}
          activeOpacity={0.85}
        >
          <Text style={styles.wyrLetter}>B</Text>
          <Text style={styles.wyrOption}>{item.optionB}</Text>
          {voted && (
            <View style={styles.voteTag}>
              <Text style={styles.voteTagText}>{votesB} voto{votesB !== 1 ? 's' : ''}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {voted && totalVotes > 0 && (
        <View style={[styles.resultBar, { backgroundColor: colors.muted }]}>
          <View
            style={[
              styles.resultFill,
              {
                width: `${Math.round((votesA / totalVotes) * 100)}%` as never,
                backgroundColor: '#2563EB',
              },
            ]}
          />
          <View
            style={[
              styles.resultFill,
              {
                width: `${Math.round((votesB / totalVotes) * 100)}%` as never,
                backgroundColor: '#DB2777',
              },
            ]}
          />
        </View>
      )}

      <View style={styles.bottomRow}>
        <SpeakButton onPress={handleSpeak} isSpeaking={isSpeaking} label="Ouvir" />
        <TouchableOpacity
          style={[styles.nextBtn, { backgroundColor: colors.secondary }]}
          onPress={handleNext}
        >
          <Text style={styles.nextBtnText}>Próximo</Text>
          <Ionicons name="chevron-forward" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ─── CAÇA AO TESOURO ─────────────────────────────────────────────────────
function ScavengerGame() {
  const colors = useColors();
  const { ageGroup } = useGame();
  const { speak, isSpeaking } = useTTS();
  const items = useRef(SCAVENGER[ageGroup]).current;
  const [found, setFound] = useState<Set<number>>(new Set());

  const toggleFound = (i: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setFound((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  const handleSpeakList = () => {
    const remainingItems = items
      .filter((_, i) => !found.has(i))
      .map((it) => it.item);
    speak(scavengerRemainingScript(remainingItems));
  };

  const handleReset = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setFound(new Set());
  };

  const progress = found.size / items.length;

  return (
    <View style={styles.gameContentFull}>
      <View style={[styles.progressBarWrap, { backgroundColor: colors.muted }]}>
        <View
          style={[
            styles.progressBarFill,
            { width: `${Math.round(progress * 100)}%` as never, backgroundColor: colors.primary },
          ]}
        />
      </View>
      <Text style={[styles.progressText, { color: colors.mutedForeground, paddingHorizontal: 20 }]}>
        {found.size} de {items.length} encontrados
      </Text>

      <ScrollView
        style={styles.scavengerList}
        contentContainerStyle={{ padding: 16, gap: 10, paddingBottom: 140 }}
        showsVerticalScrollIndicator={false}
      >
        {items.map((item, i) => (
          <TouchableOpacity
            key={i}
            style={[
              styles.scavengerItem,
              {
                backgroundColor: found.has(i) ? '#059669' : colors.card,
                borderColor: found.has(i) ? '#059669' : colors.border,
              },
            ]}
            onPress={() => toggleFound(i)}
            activeOpacity={0.8}
          >
            <Ionicons
              name={found.has(i) ? 'checkmark-circle' : 'ellipse-outline'}
              size={24}
              color={found.has(i) ? '#fff' : colors.mutedForeground}
            />
            <Text
              style={[
                styles.scavengerText,
                { color: found.has(i) ? '#fff' : colors.foreground },
              ]}
            >
              {item.item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={[styles.scavengerBottom, { backgroundColor: colors.background, borderColor: colors.border }]}>
        <SpeakButton onPress={handleSpeakList} isSpeaking={isSpeaking} label="Ouvir Lista" />
        <TouchableOpacity
          style={[styles.resetBtn, { borderColor: colors.border }]}
          onPress={handleReset}
        >
          <Ionicons name="refresh" size={20} color={colors.mutedForeground} />
          <Text style={[styles.resetText, { color: colors.mutedForeground }]}>Reiniciar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ─── DESAFIO MUSICAL ─────────────────────────────────────────────────────
function SingAlongGame() {
  const colors = useColors();
  const { ageGroup, isPaused } = useGame();
  const { speak, isSpeaking } = useTTS();
  const items = useRef(shuffle(SING_ALONG[ageGroup])).current;
  const [idx, setIdx] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const item = items[idx];

  const startTimer = () => {
    setTimeLeft(30);
    setTimerActive(true);
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current!);
          setTimerActive(false);
          speak(timerDoneScript());
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setTimerActive(false);
    setTimeLeft(30);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  useEffect(() => {
    stopTimer();
    if (!isPaused && item) {
      const timer = setTimeout(() => speak(singAlongScript(item.challenge)), 400);
      return () => clearTimeout(timer);
    }
  }, [idx, isPaused]);

  const handleSpeak = useCallback(() => {
    speak(singAlongScript(item.challenge));
  }, [item, speak]);

  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    stopTimer();
    setIdx((i) => (i + 1) % items.length);
  };

  const timerColor = timeLeft > 10 ? '#059669' : timeLeft > 5 ? '#D97706' : '#EF4444';

  return (
    <View style={styles.gameContent}>
      <Text style={[styles.progressText, { color: colors.mutedForeground }]}>
        Desafio {idx + 1} de {items.length}
      </Text>

      <View style={[styles.challengeCard, { backgroundColor: colors.secondary }]}>
        <Ionicons name="musical-notes" size={32} color={colors.accent} style={{ marginBottom: 8 }} />
        <Text style={styles.challengeText}>{item.challenge}</Text>
        {item.hint ? (
          <Text style={styles.hintText}>Dica: {item.hint}</Text>
        ) : null}
      </View>

      {timerActive && (
        <View style={[styles.timerCircle, { borderColor: timerColor }]}>
          <Text style={[styles.timerText, { color: timerColor }]}>{timeLeft}</Text>
          <Text style={[styles.timerLabel, { color: colors.mutedForeground }]}>seg</Text>
        </View>
      )}

      <View style={styles.timerBtns}>
        <TouchableOpacity
          style={[
            styles.timerBtn,
            { backgroundColor: timerActive ? '#EF4444' : colors.accent },
          ]}
          onPress={timerActive ? stopTimer : startTimer}
        >
          <Ionicons
            name={timerActive ? 'stop-circle' : 'timer-outline'}
            size={20}
            color={timerActive ? '#fff' : colors.accentForeground}
          />
          <Text
            style={[
              styles.timerBtnText,
              { color: timerActive ? '#fff' : colors.accentForeground },
            ]}
          >
            {timerActive ? 'Parar Timer' : '30 segundos'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottomRow}>
        <SpeakButton onPress={handleSpeak} isSpeaking={isSpeaking} label="Ouvir Desafio" />
        <TouchableOpacity
          style={[styles.nextBtn, { backgroundColor: colors.secondary }]}
          onPress={handleNext}
        >
          <Text style={styles.nextBtnText}>Próximo</Text>
          <Ionicons name="chevron-forward" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ─── PAUSED OVERLAY ───────────────────────────────────────────────────────
function PausedOverlay() {
  const colors = useColors();
  const { setIsPaused } = useGame();
  return (
    <TouchableOpacity
      style={[styles.pauseOverlay, { backgroundColor: colors.secondary }]}
      onPress={() => setIsPaused(false)}
      activeOpacity={1}
    >
      <Ionicons name="pause-circle" size={64} color={colors.accent} />
      <Text style={[styles.pauseTitle, { color: '#fff' }]}>Pausado</Text>
      <Text style={[styles.pauseSub, { color: 'rgba(255,255,255,0.7)' }]}>
        Toque para continuar
      </Text>
    </TouchableOpacity>
  );
}

// ─── MAIN SCREEN ──────────────────────────────────────────────────────────
export default function GameScreen() {
  const colors = useColors();
  const { type } = useLocalSearchParams<{ type: string }>();
  const { isPaused } = useGame();
  const insets = useSafeAreaInsets();
  const bottomPad = Platform.OS === 'web' ? 34 : insets.bottom;

  const title = GAME_LABELS[type ?? ''] ?? 'Jogo';

  const renderGame = () => {
    switch (type) {
      case 'trivia': return <TriviaGame />;
      case 'riddles': return <RiddlesGame />;
      case 'story': return <StoryGame />;
      case 'wordchain': return <WordChainGame />;
      case 'wouldyourather': return <WouldYouRatherGame />;
      case 'scavenger': return <ScavengerGame />;
      case 'singalong': return <SingAlongGame />;
      default: return null;
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <GameHeader title={title} />
      <View style={[styles.gameWrapper, { paddingBottom: bottomPad }]}>
        {renderGame()}
        <ScoreStrip />
      </View>
      {isPaused && <PausedOverlay />}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  gameWrapper: { flex: 1 },
  gameContent: {
    flex: 1,
    padding: 20,
    gap: 16,
  },
  gameContentFull: { flex: 1 },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressText: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
  },
  scoreBadge: {
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  scoreText: {
    fontSize: 14,
    fontFamily: 'Inter_700Bold',
  },
  playerTurnBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 4,
  },
  playerTurnText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Inter_700Bold',
  },
  playerTurnAge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  playerTurnAgeText: {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
  },
  questionCard: {
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    alignItems: 'center',
    gap: 8,
    flex: 1,
    justifyContent: 'center',
  },
  questionText: {
    fontSize: 20,
    fontFamily: 'Inter_600SemiBold',
    textAlign: 'center',
    lineHeight: 30,
  },
  options: { gap: 10 },
  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
  },
  optionLetter: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionLetterText: {
    fontSize: 14,
    fontFamily: 'Inter_700Bold',
  },
  optionText: {
    fontSize: 16,
    fontFamily: 'Inter_500Medium',
    flex: 1,
  },
  answerCard: {
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    gap: 4,
  },
  answerLabel: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    color: 'rgba(255,255,255,0.8)',
  },
  answerText: {
    fontSize: 22,
    fontFamily: 'Inter_700Bold',
    color: '#fff',
    textAlign: 'center',
  },
  revealBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    justifyContent: 'center',
  },
  revealBtnText: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
  },
  bottomRow: {
    gap: 12,
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: 8,
  },
  nextBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 16,
    paddingHorizontal: 28,
    borderRadius: 50,
    alignSelf: 'stretch',
    justifyContent: 'center',
  },
  nextBtnText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
  },
  storyLabel: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  storyOpening: {
    fontSize: 17,
    fontFamily: 'Inter_500Medium',
    lineHeight: 26,
  },
  turnCard: {
    borderRadius: 16,
    padding: 20,
    gap: 6,
    alignItems: 'center',
  },
  turnPlayer: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
  },
  turnInstruction: {
    fontSize: 15,
    fontFamily: 'Inter_500Medium',
    textAlign: 'center',
  },
  playerDots: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  wordCard: {
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    gap: 10,
    flex: 1,
    justifyContent: 'center',
  },
  wordCardLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    fontFamily: 'Inter_500Medium',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  wordMain: {
    fontSize: 48,
    fontFamily: 'Inter_700Bold',
    color: '#fff',
    letterSpacing: 4,
  },
  wordLastLetter: {
    fontSize: 48,
    fontFamily: 'Inter_700Bold',
  },
  letterBadge: {
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginTop: 4,
  },
  letterBadgeText: {
    fontSize: 14,
    fontFamily: 'Inter_700Bold',
  },
  instructionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 16,
    borderRadius: 14,
  },
  instructionText: {
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    flex: 1,
    lineHeight: 22,
  },
  wyrRow: {
    flexDirection: 'row',
    gap: 10,
    flex: 1,
  },
  wyrCard: {
    flex: 1,
    borderRadius: 18,
    padding: 18,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  wyrLetter: {
    fontSize: 28,
    fontFamily: 'Inter_700Bold',
    color: '#fff',
  },
  wyrOption: {
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
    color: '#fff',
    textAlign: 'center',
    lineHeight: 22,
  },
  voteTag: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  voteTagText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Inter_700Bold',
  },
  wyrDivider: {
    width: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wyrOr: {
    fontSize: 14,
    fontFamily: 'Inter_700Bold',
  },
  resultBar: {
    flexDirection: 'row',
    height: 10,
    borderRadius: 5,
    overflow: 'hidden',
  },
  resultFill: {
    height: '100%',
  },
  progressBarWrap: {
    height: 6,
    marginHorizontal: 20,
    marginTop: 12,
    borderRadius: 3,
    overflow: 'hidden',
    flexDirection: 'row',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  scavengerList: { flex: 1 },
  scavengerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
  },
  scavengerText: {
    fontSize: 16,
    fontFamily: 'Inter_500Medium',
    flex: 1,
  },
  scavengerBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    gap: 10,
    alignItems: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 50,
    borderWidth: 1,
  },
  resetText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
  },
  challengeCard: {
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    gap: 8,
    flex: 1,
    justifyContent: 'center',
  },
  challengeText: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    color: '#fff',
    textAlign: 'center',
    lineHeight: 30,
  },
  hintText: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    marginTop: 4,
  },
  timerCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  timerText: {
    fontSize: 32,
    fontFamily: 'Inter_700Bold',
  },
  timerLabel: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
  },
  timerBtns: { alignItems: 'center' },
  timerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 50,
  },
  timerBtnText: {
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
  },
  pauseOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    opacity: 0.97,
  },
  pauseTitle: {
    fontSize: 32,
    fontFamily: 'Inter_700Bold',
  },
  pauseSub: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
  },
});
