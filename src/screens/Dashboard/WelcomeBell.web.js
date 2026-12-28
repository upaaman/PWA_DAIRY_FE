import React, { useEffect, useRef } from 'react';
import { Alert, Pressable } from 'react-native';
import welcomeUrl from '../../../assets/audio/welcome_hi.wav';

export default function WelcomeBell({ style, children }) {
  const player = useRef(null);

  useEffect(() => {
    const stop = () => {
      if (document.hidden) player.current?.pause();
    };
    document.addEventListener('visibilitychange', stop);
    return () => {
      document.removeEventListener('visibilitychange', stop);
      player.current?.pause();
      player.current = null;
    };
  }, []);

  const replay = async () => {
    try {
      // Start directly in the tap handler so mobile browsers allow audio.
      const audio = player.current || new Audio(welcomeUrl);
      player.current = audio;
      audio.currentTime = 0;
      await audio.play();
    } catch (error) {
      if (error.name !== 'AbortError' && !document.hidden) {
        Alert.alert(
          'Could not play welcome sound',
          'Check your browser sound settings and try again.',
        );
      }
    }
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Play welcome sound"
      hitSlop={8}
      onPress={replay}
      style={style}
    >
      {children}
    </Pressable>
  );
}
