import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AgeGroup } from '@/constants/content';

interface GameContextType {
  ageGroup: AgeGroup;
  setAgeGroup: (group: AgeGroup) => void;
  playerCount: number;
  setPlayerCount: (count: number) => void;
  playerAges: AgeGroup[];
  setPlayerAge: (index: number, age: AgeGroup) => void;
  isPaused: boolean;
  setIsPaused: (paused: boolean) => void;
  scores: number[];
  addPoint: (playerIndex: number) => void;
  resetScores: () => void;
  totalPoints: number;
}

const GameContext = createContext<GameContextType | null>(null);

const KEY_AGE = '@familia_age_group';
const KEY_PLAYERS = '@familia_player_count';
const KEY_PLAYER_AGES = '@familia_player_ages';

const DEFAULT_AGES: AgeGroup[] = ['criancas', 'criancas', 'criancas', 'criancas', 'criancas', 'criancas'];

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [ageGroup, setAgeGroupState] = useState<AgeGroup>('criancas');
  const [playerCount, setPlayerCountState] = useState(3);
  const [playerAges, setPlayerAgesState] = useState<AgeGroup[]>(DEFAULT_AGES);
  const [isPaused, setIsPaused] = useState(false);
  const [scores, setScores] = useState<number[]>([0, 0, 0, 0, 0, 0]);

  useEffect(() => {
    AsyncStorage.multiGet([KEY_AGE, KEY_PLAYERS, KEY_PLAYER_AGES]).then((values) => {
      if (values[0][1]) setAgeGroupState(values[0][1] as AgeGroup);
      if (values[1][1]) setPlayerCountState(Number(values[1][1]));
      if (values[2][1]) {
        try { setPlayerAgesState(JSON.parse(values[2][1])); } catch {}
      }
    });
  }, []);

  const setAgeGroup = useCallback((group: AgeGroup) => {
    setAgeGroupState(group);
    AsyncStorage.setItem(KEY_AGE, group);
  }, []);

  const setPlayerCount = useCallback((count: number) => {
    setPlayerCountState(count);
    AsyncStorage.setItem(KEY_PLAYERS, String(count));
  }, []);

  const setPlayerAge = useCallback((index: number, age: AgeGroup) => {
    setPlayerAgesState((prev) => {
      const next = [...prev];
      next[index] = age;
      AsyncStorage.setItem(KEY_PLAYER_AGES, JSON.stringify(next));
      return next;
    });
  }, []);

  const addPoint = useCallback((playerIndex: number) => {
    setScores((prev) => {
      const next = [...prev];
      next[playerIndex] = (next[playerIndex] ?? 0) + 1;
      return next;
    });
  }, []);

  const resetScores = useCallback(() => {
    setScores([0, 0, 0, 0, 0, 0]);
  }, []);

  const totalPoints = scores.slice(0, playerCount).reduce((a, b) => a + b, 0);

  return (
    <GameContext.Provider
      value={{
        ageGroup, setAgeGroup,
        playerCount, setPlayerCount,
        playerAges, setPlayerAge,
        isPaused, setIsPaused,
        scores, addPoint, resetScores, totalPoints,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside GameProvider');
  return ctx;
}
