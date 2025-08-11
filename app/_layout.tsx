// app/_layout.tsx
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShadowVisible: false }}>
      <Stack.Screen name="index" options={{ title: '2025년 8월' }} />
      <Stack.Screen name="write" options={{ title: '일기 작성' }} />
      <Stack.Screen name="[id]" options={{ title: '일기 보기' }} />
    </Stack>
  );
}
