import { Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '@/hooks/useColors';

const GAME_COLORS: Record<string, string> = {
  trivia: '#FF6B35',
  riddles: '#7C3AED',
  story: '#059669',
  wordchain: '#2563EB',
  wouldyourather: '#DB2777',
  scavenger: '#0891B2',
  singalong: '#D97706',
};

function GameIcon({ type, size, color }: { type: string; size: number; color: string }) {
  switch (type) {
    case 'trivia':
      return <MaterialIcons name="quiz" size={size} color={color} />;
    case 'riddles':
      return <MaterialCommunityIcons name="head-question" size={size} color={color} />;
    case 'story':
      return <Ionicons name="book" size={size} color={color} />;
    case 'wordchain':
      return <MaterialCommunityIcons name="link-variant" size={size} color={color} />;
    case 'wouldyourather':
      return <Ionicons name="git-compare-outline" size={size} color={color} />;
    case 'scavenger':
      return <Ionicons name="search" size={size} color={color} />;
    case 'singalong':
      return <Ionicons name="musical-notes" size={size} color={color} />;
    default:
      return <Ionicons name="game-controller" size={size} color={color} />;
  }
}

interface GameCardProps {
  type: string;
  label: string;
  description: string;
  onPress: () => void;
}

export function GameCard({ type, label, description, onPress }: GameCardProps) {
  const colors = useColors();
  const gameColor = GAME_COLORS[type] ?? colors.primary;

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={handlePress}
      activeOpacity={0.82}
    >
      <View style={[styles.iconWrap, { backgroundColor: `${gameColor}1A` }]}>
        <GameIcon type={type} size={30} color={gameColor} />
      </View>
      <Text style={[styles.label, { color: colors.foreground }]} numberOfLines={2}>
        {label}
      </Text>
      <Text style={[styles.desc, { color: colors.mutedForeground }]} numberOfLines={2}>
        {description}
      </Text>
      <View style={[styles.arrow, { backgroundColor: gameColor }]}>
        <Ionicons name="chevron-forward" size={16} color="#fff" />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    gap: 6,
    minHeight: 150,
  },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  label: {
    fontSize: 15,
    fontFamily: 'Inter_700Bold',
    lineHeight: 20,
  },
  desc: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    lineHeight: 16,
    flex: 1,
  },
  arrow: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
    marginTop: 4,
  },
});
