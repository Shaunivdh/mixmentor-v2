import { Redirect, useLocalSearchParams } from 'expo-router';

export default function DrinkDetailsRedirectScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  if (!id) {
    return <Redirect href="/mix" />;
  }

  return <Redirect href={`/mix/drink/${id}`} />;
}
