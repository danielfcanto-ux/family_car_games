import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useGame } from '@/context/GameContext';
import { useTTS } from '@/hooks/useTTS';
import { useColors } from '@/hooks/useColors';

const PLAYER_COLORS = ['#FF6B35', '#2563EB', '#059669', '#DB2777', '#7C3AED', '#D97706'];
const CONFETTI_COLORS = ['#FF6B35', '#F5C518', '#2563EB', '#059669', '#DB2777', '#7C3AED', '#ffffff'];

// One confetti particle – self-contained so no hook-in-loop violation
function ConfettiParticle({ index }: { index: number }) {
  const y = useSharedValue(-30);
  const x = useSharedValue(0);
  const rotate = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    const delay = (index * 80) % 1600;
    const duration = 2200 + (index * 137) % 1000;
    const targetX = ((index * 67) % 120) - 60;

    opacity.value = withDelay(delay, withTiming(1, { duration: 150 }));
    y.value = withDelay(delay, withTiming(900, { duration }));
    x.value = withDelay(delay, withTiming(targetX, { duration }));
    rotate.value = withDelay(
      delay,
      withRepeat(withTiming(360, { duration: 700 }), -1, false)
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateY: y.value },
      { translateX: x.value },
      { rotate: `${rotate.value}deg` },
    ],
    opacity: opacity.value,
  }));

  const size = 8 + (index % 4) * 4;
  const color = CONFETTI_COLORS[index % CONFETTI_COLORS.length];
  const leftPct = 5 + (index * 13) % 90;
  const isCircle = index % 3 === 0;

  return (
    <Animated.View
      style={[
        styles.particle,
        {
          backgroundColor: color,
          width: size,
          height: size,
          left: `${leftPct}%` as never,
          borderRadius: isCircle ? size / 2 : 2,
        },
        style,
      ]}
    />
  );
}

// Trophy icon with entrance animation
function AnimatedTrophy() {
  const colors = useColors();
  const scale = useSharedValue(0);
  const rotate = useSharedValue(-15);
  const glow = useSharedValue(0.4);

  useEffect(() => {
    scale.value = withDelay(300, withSpring(1, { damping: 8, stiffness: 100 }));
    rotate.value = withDelay(
      300,
      withSequence(
        withTiming(10, { duration: 300 }),
        withTiming(-8, { duration: 250 }),
        withTiming(5, { duration: 200 }),
        withTiming(0, { duration: 150 })
      )
    );
    glow.value = withDelay(
      800,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 900 }),
          withTiming(0.4, { duration: 900 })
        ),
        -1,
        false
      )
    );
  }, []);

  const trophyStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { rotate: `${rotate.value}deg` }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glow.value,
  }));

  return (
    <View style={styles.trophyWrap}>
      <Animated.View style={[styles.trophyGlow, glowStyle]} />
      <Animated.View style={trophyStyle}>
        <Ionicons name="trophy" size={110} color={colors.accent} />
      </Animated.View>
    </View>
  );
}

function PodiumRow({
  rank,
  playerIndex,
  score,
  isWinner,
}: {
  rank: number;
  playerIndex: number;
  score: number;
  isWinner: boolean;
}) {
  const colors = useColors();
  const color = PLAYER_COLORS[playerIndex % PLAYER_COLORS.length];
  const translateX = useSharedValue(rank % 2 === 0 ? 60 : -60);
  const opacity = useSharedValue(0);

  useEffect(() => {
    const delay = 600 + rank * 150;
    translateX.value = withDelay(delay, withSpring(0, { damping: 14 }));
    opacity.value = withDelay(delay, withTiming(1, { duration: 300 }));
  }, []);

  const rowStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
    opacity: opacity.value,
  }));

  const medals = ['🥇', '🥈', '🥉'];

  return (
    <Animated.View
      style={[
        styles.podiumRow,
        {
          backgroundColor: isWinner ? `${color}22` : colors.card,
          borderColor: isWinner ? color : colors.border,
        },
        rowStyle,
      ]}
    >
      <Text style={styles.medal}>{rank <= 3 ? medals[rank - 1] : `${rank}º`}</Text>
      <View style={[styles.playerDot, { backgroundColor: color }]}>
        <Text style={styles.playerDotText}>J{playerIndex + 1}</Text>
      </View>
      <Text style={[styles.podiumName, { color: colors.foreground }]}>
        Jogador {playerIndex + 1}
      </Text>
      <Text style={[styles.podiumScore, { color: isWinner ? color : colors.mutedForeground }]}>
        {score} pt{score !== 1 ? 's' : ''}
      </Text>
    </Animated.View>
  );
}

export default function TrophyScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { scores, playerCount, resetScores } = useGame();
  const { speak } = useTTS();

  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const bottomPad = Platform.OS === 'web' ? 34 : insets.bottom;

  // Build sorted ranking
  const ranking = Array.from({ length: playerCount }, (_, i) => ({
    playerIndex: i,
    score: scores[i] ?? 0,
  })).sort((a, b) => b.score - a.score);

  const winner = ranking[0];
  const winnerName = `Jogador ${winner.playerIndex + 1}`;
  const totalPoints = ranking.reduce((s, r) => s + r.score, 0);

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setTimeout(() => {
      if (winner.score > 0) {
        speak([
          'A viagem acabou!',
          `Parabéns, ${winnerName}!`,
          `Você venceu com ${winner.score} ponto${winner.score !== 1 ? 's' : ''}!`,
          'Que viagem incrível!',
        ]);
      } else {
        speak(['A viagem acabou!', 'Todo mundo empatou!', 'Que time incrível!']);
      }
    }, 900);
  }, []);

  const handleReset = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    resetScores();
    router.replace('/');
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.secondary }]}>
      {/* Confetti layer */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        {Array.from({ length: 28 }, (_, i) => (
          <ConfettiParticle key={i} index={i} />
        ))}
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: topPad + 20, paddingBottom: bottomPad + 20 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Trophy */}
        <AnimatedTrophy />

        <Text style={styles.endTitle}>Fim da Viagem!</Text>
        {winner.score > 0 ? (
          <Text style={[styles.winnerText, { color: colors.accent }]}>
            {winnerName} venceu!
          </Text>
        ) : (
          <Text style={[styles.winnerText, { color: colors.accent }]}>
            Todo mundo empatou!
          </Text>
        )}
        <Text style={[styles.totalText, { color: 'rgba(255,255,255,0.6)' }]}>
          {totalPoints} pontos no total
        </Text>

        {/* Ranking */}
        <View style={styles.ranking}>
          {ranking.map((entry, i) => (
            <PodiumRow
              key={entry.playerIndex}
              rank={i + 1}
              playerIndex={entry.playerIndex}
              score={entry.score}
              isWinner={i === 0 && entry.score > 0}
            />
          ))}
        </View>

        {/* Actions */}
        <TouchableOpacity
          style={[styles.newTripBtn, { backgroundColor: colors.accent }]}
          onPress={handleReset}
          activeOpacity={0.85}
        >
          <Ionicons name="refresh" size={22} color={colors.accentForeground} />
          <Text style={[styles.newTripText, { color: colors.accentForeground }]}>
            Nova Viagem
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  particle: {
    position: 'absolute',
    top: 0,
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 12,
  },
  trophyWrap: {
    width: 160,
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  trophyGlow: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#F5C518',
  },
  endTitle: {
    fontSize: 30,
    fontFamily: 'Inter_700Bold',
    color: '#fff',
    textAlign: 'center',
  },
  winnerText: {
    fontSize: 22,
    fontFamily: 'Inter_700Bold',
    textAlign: 'center',
  },
  totalText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    marginBottom: 8,
  },
  ranking: {
    width: '100%',
    gap: 10,
    marginTop: 4,
  },
  podiumRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1.5,
  },
  medal: {
    fontSize: 22,
    width: 32,
    textAlign: 'center',
  },
  playerDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playerDotText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Inter_700Bold',
  },
  podiumName: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
  },
  podiumScore: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
  },
  newTripBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 18,
    paddingHorizontal: 36,
    borderRadius: 50,
    marginTop: 16,
  },
  newTripText: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
  },
});
