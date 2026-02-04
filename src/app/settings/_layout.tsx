// Settings layout

import { Stack } from 'expo-router';

export default function SettingsLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: '设置' }} />
      <Stack.Screen name="notifications" options={{ title: '通知设置' }} />
      <Stack.Screen name="fasting-plan" options={{ title: '断食计划' }} />
      <Stack.Screen name="about" options={{ title: '关于' }} />
    </Stack>
  );
}
