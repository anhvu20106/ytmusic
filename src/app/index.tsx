import { setAudioModeAsync, useAudioPlayer } from 'expo-audio';
import { useEffect } from 'react';
import { Button, Text, View } from 'react-native';

const SOURCE = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

export default function Home() {
  const player = useAudioPlayer(SOURCE);

  useEffect(() => {
    setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: true,
      interruptionMode: 'doNotMix',
    });
  }, []);

  const play = () => {
    player.setActiveForLockScreen(true, { title: 'Bài thử', artist: 'Test' });
    player.play();
  };

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 }}>
      <Text>Thử phát nền</Text>
      <Button title="Phát" onPress={play} />
      <Button title="Dừng" onPress={() => player.pause()} />
    </View>
  );
}