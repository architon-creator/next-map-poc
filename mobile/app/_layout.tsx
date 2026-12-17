import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Flight search" }} />
      <Stack.Screen name="results" options={{ title: "Select flight" }} />
      <Stack.Screen name="device" options={{ title: "Device details" }} />
    </Stack>
  );
}
