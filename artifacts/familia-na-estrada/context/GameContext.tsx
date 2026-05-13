import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AgeGroup } from '@/constants/content';

interface GameContextType {
  ageGroup: AgeGroup;
  setAgeGroup: (group: AgeGroup) => void;
  playerCount: number;
  setPlayerCount: (count: number) => void;
  isPaused: boolean;
  setIsPaused: (paused: boolean) => void;
  scores: number[];
  addPoint: (playerIndex: number) => void;
  resetScores: () => void;
  totalPoints: number;
}

const GameContext = createContext<GameContextType | null>(null);

const STORAGE_KEY_AGE = '@familia_age_group';
const STORAGE_KEY_PLAYERS = '@familia_player_count';

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [ageGroup, setAgeGroupState] = useState<AgeGroup>('criancas');
  const [playerCount, setPlayerCountState] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const [scores, setScores] = useState<number[]>([0, 0, 0, 0, 0, 0]);

  useEffect(() => {
    AsyncStorage.multiGet([STORAGE_KEY_AGE, STORAGE_KEY_PLAYERS]).then((values) => {
      const storedAge = values[0][1];
      const storedPlayers = values[1][1];
      if (storedAge) setAgeGroupState(storedAge as AgeGroup);
      if (storedPlayers) setPlayerCountState(Number(storedPlayers));
    });
  }, []);

  const setAgeGroup = useCallback((group: AgeGroup) => {
    setAgeGroupState(group);
    AsyncStorage.setItem(STORAGE_KEY_AGE, group);
  }, []);

  const setPlayerCount = useCallback((count: number) => {
    setPlayerCountState(count);
    AsyncStorage.setItem(STORAGE_KEY_PLAYERS, String(count));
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
        ageGroup,
        setAgeGroup,
        playerCount,
        setPlayerCount,
        isPaused,
        setIsPaused,
        scores,
        addPoint,
        resetScores,
        totalPoints,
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
