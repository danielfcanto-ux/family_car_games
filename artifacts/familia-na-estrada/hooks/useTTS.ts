import * as Speech from 'expo-speech';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';

let cachedVoice: string | undefined = undefined;

async function resolveBestVoice(): Promise<string | undefined> {
  if (cachedVoice !== undefined) return cachedVoice;
  try {
    const voices = await Speech.getAvailableVoicesAsync();
    const ptVoices = voices.filter(
      (v) => v.language?.startsWith('pt-BR') || v.language?.startsWith('pt_BR')
    );

    // iOS: prefer Luciana (high-quality neural voice)
    if (Platform.OS === 'ios') {
      const luciana = ptVoices.find((v) => v.identifier?.toLowerCase().includes('luciana'));
      if (luciana) {
        cachedVoice = luciana.identifier;
        return cachedVoice;
      }
    }

    // Android: prefer Google TTS voices (higher quality than Samsung/default)
    if (Platform.OS === 'android') {
      const google = ptVoices.find((v) => v.identifier?.toLowerCase().includes('google'));
      if (google) {
        cachedVoice = google.identifier;
        return cachedVoice;
      }
    }

    // Fallback: first pt-BR voice found
    if (ptVoices.length > 0) {
      cachedVoice = ptVoices[0].identifier;
      return cachedVoice;
    }
  } catch {
    // ignore — will use language fallback
  }
  cachedVoice = '';
  return undefined;
}

/** Speak an array of text chunks sequentially with a natural pause between them. */
function speakChunks(
  chunks: string[],
  opts: Speech.SpeechOptions,
  onDone: () => void,
  onStopped: () => void,
  abortRef: React.MutableRefObject<boolean>
) {
  if (abortRef.current || chunks.length === 0) {
    onDone();
    return;
  }
  const [first, ...rest] = chunks;
  Speech.speak(first, {
    ...opts,
    onDone: () => {
      if (abortRef.current) { onStopped(); return; }
      if (rest.length === 0) {
        onDone();
      } else {
        // Short natural gap between sentences
        setTimeout(() => speakChunks(rest, opts, onDone, onStopped, abortRef), 180);
      }
    },
    onStopped: () => {
      onStopped();
    },
    onError: () => {
      onDone();
    },
  });
}

export function useTTS() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const abortRef = useRef(false);
  const voiceRef = useRef<string | undefined>(undefined);

  // Resolve the best voice once on mount
  useEffect(() => {
    resolveBestVoice().then((v) => { voiceRef.current = v; });
    return () => {
      abortRef.current = true;
      Speech.stop();
    };
  }, []);

  const speak = useCallback((chunks: string | string[]) => {
    // Stop any current speech
    abortRef.current = true;
    Speech.stop();

    const parts = Array.isArray(chunks)
      ? chunks.filter((c) => c.trim().length > 0)
      : [chunks];

    setTimeout(() => {
      abortRef.current = false;
      setIsSpeaking(true);

      const opts: Speech.SpeechOptions = {
        language: 'pt-BR',
        pitch: 1.1,
        rate: 0.82,
        ...(voiceRef.current ? { voice: voiceRef.current } : {}),
      };

      speakChunks(
        parts,
        opts,
        () => setIsSpeaking(false),
        () => setIsSpeaking(false),
        abortRef
      );
    }, 60);
  }, []);

  const stop = useCallback(() => {
    abortRef.current = true;
    Speech.stop();
    setIsSpeaking(false);
  }, []);

  return { speak, stop, isSpeaking };
}
