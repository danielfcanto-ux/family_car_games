import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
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
import { GameCard } from '@/components/GameCard';
import {
  AGE_GROUP_LABELS,
  AGE_GROUP_RANGE,
  AgeGroup,
  GAME_DESCRIPTIONS,
  GAME_LABELS,
} from '@/constants/content';
import { useGame } from '@/context/GameContext';
import { useColors } from '@/hooks/useColors';

const GAMES = [
  'trivia',
  'riddles',
  'story',
  'wordchain',
  'wouldyourather',
  'scavenger',
  'singalong',
];

const AGE_GROUPS: AgeGroup[] = ['pequeninos', 'criancas', 'aventureiros'];

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { ageGroup, setAgeGroup, playerCount, setPlayerCount } = useGame();
  const [showSettings, setShowSettings] = useState(false);

  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const bottomPad = Platform.OS === 'web' ? 34 : insets.bottom;

  const pairs: string[][] = [];
  for (let i = 0; i < GAMES.length; i += 2) {
    pairs.push(GAMES.slice(i, i + 2));
  }

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            backgroundColor: colors.secondary,
            paddingTop: topPad + 16,
          },
        ]}
      >
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.appTitle}>Família na Estrada</Text>
            <Text style={styles.appSub}>Jogos para a viagem toda!</Text>
          </View>
          <TouchableOpacity
            style={[styles.settingsBtn, { backgroundColor: 'rgba(255,255,255,0.15)' }]}
            onPress={() => setShowSettings(true)}
          >
            <Ionicons name="settings-outline" size={22} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Age Group Selector */}
        <View style={styles.agePills}>
          {AGE_GROUPS.map((g) => {
            const active = g === ageGroup;
            return (
              <TouchableOpacity
                key={g}
                style={[
                  styles.agePill,
                  active
                    ? { backgroundColor: colors.accent }
                    : { backgroundColor: 'rgba(255,255,255,0.15)' },
                ]}
                onPress={() => setAgeGroup(g)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.agePillText,
                    { color: active ? colors.accentForeground : '#fff' },
                  ]}
                >
                  {AGE_GROUP_LABELS[g]}
                </Text>
                <Text
                  style={[
                    styles.agePillRange,
                    { color: active ? colors.accentForeground : 'rgba(255,255,255,0.7)' },
                  ]}
                >
                  {AGE_GROUP_RANGE[g]}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Game Grid */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.grid, { paddingBottom: bottomPad + 24 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>
          Escolha um jogo
        </Text>
        {pairs.map((pair, rowIdx) => (
          <View key={rowIdx} style={styles.row}>
            {pair.map((type) => (
              <GameCard
                key={type}
                type={type}
                label={GAME_LABELS[type] ?? type}
                description={GAME_DESCRIPTIONS[type] ?? ''}
                onPress={() => router.push(`/game/${type}` as never)}
              />
            ))}
            {pair.length === 1 && <View style={{ flex: 1 }} />}
          </View>
        ))}
      </ScrollView>

      {/* Settings Modal */}
      <Modal
        visible={showSettings}
        transparent
        animationType="slide"
        onRequestClose={() => setShowSettings(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setShowSettings(false)}>
          <Pressable>
            <View
              style={[
                styles.modalSheet,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <View style={[styles.sheetHandle, { backgroundColor: colors.border }]} />
              <Text style={[styles.sheetTitle, { color: colors.foreground }]}>Configurações</Text>

              <Text style={[styles.sheetLabel, { color: colors.mutedForeground }]}>
                Número de jogadores (para Construção de História)
              </Text>
              <View style={styles.playerRow}>
                {[2, 3, 4, 5, 6].map((n) => (
                  <TouchableOpacity
                    key={n}
                    style={[
                      styles.playerBtn,
                      {
                        backgroundColor:
                          n === playerCount ? colors.primary : colors.muted,
                      },
                    ]}
                    onPress={() => setPlayerCount(n)}
                  >
                    <Text
                      style={[
                        styles.playerBtnText,
                        {
                          color:
                            n === playerCount
                              ? colors.primaryForeground
                              : colors.foreground,
                        },
                      ]}
                    >
                      {n}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity
                style={[styles.closeBtn, { backgroundColor: colors.primary }]}
                onPress={() => setShowSettings(false)}
              >
                <Text style={[styles.closeBtnText, { color: colors.primaryForeground }]}>
                  Fechar
                </Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  appTitle: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#fff',
  },
  appSub: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: 'rgba(255,255,255,0.75)',
    marginTop: 2,
  },
  settingsBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  agePills: {
    flexDirection: 'row',
    gap: 8,
  },
  agePill: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  agePillText: {
    fontSize: 13,
    fontFamily: 'Inter_700Bold',
  },
  agePillRange: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    marginTop: 2,
  },
  scroll: {
    flex: 1,
  },
  grid: {
    padding: 16,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
    borderWidth: 1,
    borderBottomWidth: 0,
    gap: 16,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 8,
  },
  sheetTitle: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
  },
  sheetLabel: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
  },
  playerRow: {
    flexDirection: 'row',
    gap: 10,
  },
  playerBtn: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playerBtnText: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
  },
  closeBtn: {
    borderRadius: 50,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  closeBtnText: {
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
  },
});
