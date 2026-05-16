import * as Speech from 'expo-speech';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';

let cachedVoice: string | undefined = undefined;

async function resolveBestVoice(): Promise<string | undefined> {
  // Use system default voice for most natural sound
  // Let the OS choose the best voice for the language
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
        // Slightly longer natural gap for more conversational feel
        setTimeout(() => speakChunks(rest, opts, onDone, onStopped, abortRef), 250);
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
