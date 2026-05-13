import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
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
const PLAYER_COLORS = ['#FF6B35', '#2563EB', '#059669', '#DB2777', '#7C3AED', '#D97706'];

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { ageGroup, setAgeGroup, playerCount, setPlayerCount, playerAges, setPlayerAge, scores, totalPoints } = useGame();
  const [showSettings, setShowSettings] = useState(false);
  const [showStopConfirm, setShowStopConfirm] = useState(false);

  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const bottomPad = Platform.OS === 'web' ? 34 : insets.bottom;

  const pairs: string[][] = [];
  for (let i = 0; i < GAMES.length; i += 2) {
    pairs.push(GAMES.slice(i, i + 2));
  }

  const handleStop = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setShowStopConfirm(false);
    router.push('/trophy' as never);
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.secondary, paddingTop: topPad + 16 }]}>
        <View style={styles.headerTop}>
          <View style={{ flex: 1 }}>
            <Text style={styles.appTitle}>Família na Estrada</Text>
            <Text style={styles.appSub}>Jogos para a viagem toda!</Text>
          </View>
          <TouchableOpacity
            style={[styles.iconBtn, { backgroundColor: 'rgba(255,255,255,0.15)' }]}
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
                <Text style={[styles.agePillText, { color: active ? colors.accentForeground : '#fff' }]}>
                  {AGE_GROUP_LABELS[g]}
                </Text>
                <Text style={[styles.agePillRange, { color: active ? colors.accentForeground : 'rgba(255,255,255,0.7)' }]}>
                  {AGE_GROUP_RANGE[g]}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Mini Scoreboard — shown when any points exist */}
        {totalPoints > 0 && (
          <View style={styles.miniScore}>
            <Text style={styles.miniScoreLabel}>Placar atual</Text>
            <View style={styles.miniScoreRow}>
              {Array.from({ length: playerCount }, (_, i) => (
                <View key={i} style={[styles.miniChip, { backgroundColor: PLAYER_COLORS[i % PLAYER_COLORS.length] }]}>
                  <Text style={styles.miniChipText}>J{i + 1}: {scores[i] ?? 0}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </View>

      {/* Game Grid */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.grid, { paddingBottom: bottomPad + 100 }]}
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

      {/* Floating "Fim da Viagem" Stop Button */}
      <View style={[styles.stopBar, { bottom: bottomPad + 16 }]}>
        <TouchableOpacity
          style={styles.stopBtn}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
            setShowStopConfirm(true);
          }}
          activeOpacity={0.85}
        >
          <Ionicons name="stop-circle" size={22} color="#fff" />
          <Text style={styles.stopBtnText}>Fim da Viagem</Text>
          {totalPoints > 0 && (
            <View style={styles.stopBadge}>
              <Text style={styles.stopBadgeText}>{totalPoints} pts</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Stop Confirmation Modal */}
      <Modal
        visible={showStopConfirm}
        transparent
        animationType="fade"
        onRequestClose={() => setShowStopConfirm(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setShowStopConfirm(false)}>
          <Pressable>
            <View style={[styles.confirmSheet, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Ionicons name="trophy" size={48} color={colors.accent} />
              <Text style={[styles.confirmTitle, { color: colors.foreground }]}>Encerrar a viagem?</Text>
              <Text style={[styles.confirmSub, { color: colors.mutedForeground }]}>
                O placar final será exibido com o campeão da viagem!
              </Text>
              <View style={styles.confirmBtns}>
                <TouchableOpacity
                  style={[styles.confirmCancelBtn, { borderColor: colors.border }]}
                  onPress={() => setShowStopConfirm(false)}
                >
                  <Text style={[styles.confirmCancelText, { color: colors.mutedForeground }]}>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.confirmOkBtn, { backgroundColor: colors.primary }]}
                  onPress={handleStop}
                >
                  <Ionicons name="stop-circle" size={18} color="#fff" />
                  <Text style={styles.confirmOkText}>Finalizar!</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Settings Modal */}
      <Modal
        visible={showSettings}
        transparent
        animationType="slide"
        onRequestClose={() => setShowSettings(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setShowSettings(false)}>
          <Pressable>
            <View style={[styles.modalSheet, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={[styles.sheetHandle, { backgroundColor: colors.border }]} />
              <Text style={[styles.sheetTitle, { color: colors.foreground }]}>Configurações</Text>

              <Text style={[styles.sheetLabel, { color: colors.mutedForeground }]}>
                Número de jogadores
              </Text>
              <View style={styles.playerRow}>
                {[2, 3, 4, 5, 6].map((n) => (
                  <TouchableOpacity
                    key={n}
                    style={[styles.playerBtn, { backgroundColor: n === playerCount ? colors.primary : colors.muted }]}
                    onPress={() => setPlayerCount(n)}
                  >
                    <Text style={[styles.playerBtnText, { color: n === playerCount ? colors.primaryForeground : colors.foreground }]}>
                      {n}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={[styles.sheetLabel, { color: colors.mutedForeground, marginTop: 4 }]}>
                Faixa etária por jogador
              </Text>
              <Text style={[styles.sheetSublabel, { color: colors.mutedForeground }]}>
                As perguntas e charadas se adaptam à idade de cada jogador
              </Text>
              {Array.from({ length: playerCount }, (_, i) => (
                <View key={i} style={styles.playerAgeRow}>
                  <View style={[styles.playerChip, { backgroundColor: PLAYER_COLORS[i % PLAYER_COLORS.length] }]}>
                    <Text style={styles.playerChipText}>J{i + 1}</Text>
                  </View>
                  <View style={styles.ageBtns}>
                    {(['pequeninos', 'criancas', 'aventureiros'] as const).map((g) => {
                      const active = (playerAges[i] || ageGroup) === g;
                      return (
                        <TouchableOpacity
                          key={g}
                          style={[
                            styles.ageMiniBtn,
                            { backgroundColor: active ? colors.primary : colors.muted },
                          ]}
                          onPress={() => setPlayerAge(i, g)}
                        >
                          <Text style={[styles.ageMiniText, { color: active ? colors.primaryForeground : colors.foreground }]}>
                            {g === 'pequeninos' ? '4–6' : g === 'criancas' ? '7–10' : '11–14'}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>
              ))}

              <TouchableOpacity
                style={[styles.closeBtn, { backgroundColor: colors.primary }]}
                onPress={() => setShowSettings(false)}
              >
                <Text style={[styles.closeBtnText, { color: colors.primaryForeground }]}>Fechar</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 20 },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 18,
    gap: 12,
  },
  appTitle: { fontSize: 24, fontFamily: 'Inter_700Bold', color: '#fff' },
  appSub: { fontSize: 14, fontFamily: 'Inter_400Regular', color: 'rgba(255,255,255,0.75)', marginTop: 2 },
  iconBtn: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  agePills: { flexDirection: 'row', gap: 8 },
  agePill: { flex: 1, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 8, alignItems: 'center' },
  agePillText: { fontSize: 13, fontFamily: 'Inter_700Bold' },
  agePillRange: { fontSize: 11, fontFamily: 'Inter_400Regular', marginTop: 2 },
  miniScore: { marginTop: 12, gap: 6 },
  miniScoreLabel: { fontSize: 11, color: 'rgba(255,255,255,0.6)', fontFamily: 'Inter_500Medium', textTransform: 'uppercase', letterSpacing: 0.6 },
  miniScoreRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  miniChip: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  miniChipText: { color: '#fff', fontSize: 13, fontFamily: 'Inter_700Bold' },
  scroll: { flex: 1 },
  grid: { padding: 16, gap: 12 },
  sectionTitle: { fontSize: 13, fontFamily: 'Inter_600SemiBold', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 4 },
  row: { flexDirection: 'row', gap: 12 },
  stopBar: { position: 'absolute', left: 20, right: 20, alignItems: 'center' },
  stopBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#EF4444',
    paddingVertical: 16,
    paddingHorizontal: 28,
    borderRadius: 50,
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  stopBtnText: { color: '#fff', fontSize: 17, fontFamily: 'Inter_700Bold' },
  stopBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  stopBadgeText: { color: '#fff', fontSize: 12, fontFamily: 'Inter_700Bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', padding: 24 },
  confirmSheet: {
    borderRadius: 24,
    padding: 28,
    borderWidth: 1,
    gap: 12,
    alignItems: 'center',
    width: '100%',
    maxWidth: 380,
  },
  confirmTitle: { fontSize: 22, fontFamily: 'Inter_700Bold', textAlign: 'center' },
  confirmSub: { fontSize: 15, fontFamily: 'Inter_400Regular', textAlign: 'center', lineHeight: 22 },
  confirmBtns: { flexDirection: 'row', gap: 12, width: '100%', marginTop: 8 },
  confirmCancelBtn: { flex: 1, borderWidth: 1.5, borderRadius: 50, paddingVertical: 14, alignItems: 'center' },
  confirmCancelText: { fontSize: 15, fontFamily: 'Inter_600SemiBold' },
  confirmOkBtn: { flex: 1, flexDirection: 'row', gap: 8, borderRadius: 50, paddingVertical: 14, alignItems: 'center', justifyContent: 'center' },
  confirmOkText: { color: '#fff', fontSize: 15, fontFamily: 'Inter_700Bold' },
  modalSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
    borderWidth: 1,
    borderBottomWidth: 0,
    gap: 16,
    width: '100%',
  },
  sheetHandle: { width: 40, height: 4, borderRadius: 2, alignSelf: 'center', marginBottom: 8 },
  sheetTitle: { fontSize: 20, fontFamily: 'Inter_700Bold' },
  sheetLabel: { fontSize: 14, fontFamily: 'Inter_400Regular' },
  playerRow: { flexDirection: 'row', gap: 10 },
  playerBtn: { width: 50, height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  playerBtnText: { fontSize: 18, fontFamily: 'Inter_700Bold' },
  closeBtn: { borderRadius: 50, paddingVertical: 16, alignItems: 'center', marginTop: 8 },
  closeBtnText: { fontSize: 16, fontFamily: 'Inter_700Bold' },
  sheetSublabel: { fontSize: 12, fontFamily: 'Inter_400Regular', marginTop: -8, lineHeight: 17 },
  playerAgeRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  playerChip: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  playerChipText: { color: '#fff', fontSize: 13, fontFamily: 'Inter_700Bold' },
  ageBtns: { flex: 1, flexDirection: 'row', gap: 6 },
  ageMiniBtn: { flex: 1, paddingVertical: 8, borderRadius: 10, alignItems: 'center' },
  ageMiniText: { fontSize: 12, fontFamily: 'Inter_600SemiBold' },
});
