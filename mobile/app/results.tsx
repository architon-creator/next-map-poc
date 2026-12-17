import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";
import { WebView } from "react-native-webview";

// The web flight selection page. Change this to your real site.
const FLIGHTS_URL = "https://next-map-poc.vercel.app/flights";

export default function Results() {
  const params = useLocalSearchParams<Record<string, string>>();
  const [failed, setFailed] = useState(false);
  const query = ["from", "to", "date", "adults"]
    .map((k) => `${k}=${encodeURIComponent(params[k] ?? "")}`)
    .join("&");

  if (failed) {
    return (
      <View style={{ padding: 16 }}>
        <Text>Could not load flights. Check your connection, then go back and search again.</Text>
      </View>
    );
  }

  return (
    <WebView
      source={{ uri: `${FLIGHTS_URL}?${query}` }}
      startInLoadingState
      onError={() => setFailed(true)}
      onHttpError={() => setFailed(true)}
    />
  );
}
