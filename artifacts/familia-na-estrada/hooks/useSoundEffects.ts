import * as Haptics from 'expo-haptics';
import { useCallback } from 'react';

type SoundType = 'correct' | 'wrong' | 'click' | 'success' | 'gameOver' | 'turn';

export function useSoundEffects() {
  const playSound = useCallback(async (type: SoundType) => {
    try {
      switch (type) {
        case 'correct':
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          break;
        case 'wrong':
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
          break;
        case 'click':
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          break;
        case 'success':
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          break;
        case 'gameOver':
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          break;
        case 'turn':
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          break;
      }
    } catch (error) {
      console.error('Error playing sound effect:', error);
    }
  }, []);

  const playCorrect = useCallback(() => playSound('correct'), [playSound]);
  const playWrong = useCallback(() => playSound('wrong'), [playSound]);
  const playClick = useCallback(() => playSound('click'), [playSound]);
  const playSuccess = useCallback(() => playSound('success'), [playSound]);
  const playGameOver = useCallback(() => playSound('gameOver'), [playSound]);
  const playTurn = useCallback(() => playSound('turn'), [playSound]);

  return {
    playSound,
    playCorrect,
    playWrong,
    playClick,
    playSuccess,
    playGameOver,
    playTurn,
  };
}
