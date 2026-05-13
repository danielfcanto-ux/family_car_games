import * as Haptics from 'expo-haptics';
import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useGame } from '@/context/GameContext';
import { useColors } from '@/hooks/useColors';

const PLAYER_COLORS = [
  '#FF6B35',
  '#2563EB',
  '#059669',
  '#DB2777',
  '#7C3AED',
  '#D97706',
];

function PlayerScore({ index }: { index: number }) {
  const colors = useColors();
  const { scores, addPoint } = useGame();
  const score = scores[index] ?? 0;
  const color = PLAYER_COLORS[index % PLAYER_COLORS.length];
  const scale = useSharedValue(1);
  const prevScore = useRef(score);

  useEffect(() => {
    if (score > prevScore.current) {
      scale.value = withSequence(
        withTiming(1.35, { duration: 120 }),
        withTiming(1, { duration: 200 })
      );
    }
    prevScore.current = score;
  }, [score]);

  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handleAdd = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    addPoint(index);
  };

  return (
    <TouchableOpacity style={styles.playerCell} onPress={handleAdd} activeOpacity={0.75}>
      <View style={[styles.playerBadge, { backgroundColor: color }]}>
        <Text style={styles.playerLabel}>J{index + 1}</Text>
        <Animated.Text style={[styles.playerScore, animStyle]}>
          {score}
        </Animated.Text>
      </View>
      <View style={[styles.addBtn, { borderColor: color }]}>
        <Text style={[styles.addBtnText, { color }]}>+1</Text>
      </View>
    </TouchableOpacity>
  );
}

export function ScoreStrip() {
  const colors = useColors();
  const { playerCount } = useGame();

  return (
    <View style={[styles.strip, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
      <Text style={[styles.stripLabel, { color: colors.mutedForeground }]}>Placar</Text>
      <View style={styles.players}>
        {Array.from({ length: playerCount }, (_, i) => (
          <PlayerScore key={i} index={i} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  strip: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 6,
  },
  stripLabel: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  players: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  playerCell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  playerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  playerLabel: {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
  },
  playerScore: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
    minWidth: 18,
    textAlign: 'center',
  },
  addBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: {
    fontSize: 12,
    fontFamily: 'Inter_700Bold',
  },
});
