import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useColors } from '@/hooks/useColors';

interface SpeakButtonProps {
  onPress: () => void;
  isSpeaking: boolean;
  label?: string;
}

export function SpeakButton({ onPress, isSpeaking, label = 'Ouvir' }: SpeakButtonProps) {
  const colors = useColors();
  const scale = useSharedValue(1);

  useEffect(() => {
    if (isSpeaking) {
      scale.value = withRepeat(
        withSequence(withTiming(1.05, { duration: 400 }), withTiming(1, { duration: 400 })),
        -1,
        false
      );
    } else {
      scale.value = withTiming(1, { duration: 150 });
    }
  }, [isSpeaking]);

  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    onPress();
  };

  return (
    <Animated.View style={animStyle}>
      <TouchableOpacity
        style={[
          styles.btn,
          { backgroundColor: isSpeaking ? colors.secondary : colors.primary },
        ]}
        onPress={handlePress}
        activeOpacity={0.8}
      >
        {isSpeaking ? (
          <ActivityIndicator color="#fff" size="small" />
        ) : (
          <Ionicons name="volume-high" size={24} color="#fff" />
        )}
        <Text style={styles.label}>{isSpeaking ? 'Falando...' : label}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: 50,
    minWidth: 200,
  },
  label: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
  },
});
