import { Stack } from 'expo-router';

export default function MixLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Mix' }} />
      <Stack.Screen name="results" options={{ title: 'Results' }} />
      <Stack.Screen name="drink/[id]" options={{ title: 'Drink' }} />
    </Stack>
  );
}
