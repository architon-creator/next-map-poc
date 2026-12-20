import { useState } from "react";
import { Alert, Dimensions, Platform, Text, View } from "react-native";
import { WebView } from "react-native-webview";

const SITE = "https://next-map-poc.vercel.app";

export default function Device() {
  const [failed, setFailed] = useState(false);
  const screen = Dimensions.get("window");
  const details = {
    os: Platform.OS,
    osVersion: String(Platform.Version),
    model: String((Platform.constants as { Model?: string }).Model ?? "unknown"),
    screen: `${Math.round(screen.width)} x ${Math.round(screen.height)}`,
  };

  if (failed) {
    return (
      <View style={{ padding: 16 }}>
        <Text>Could not load the page. Check your connection and try again.</Text>
      </View>
    );
  }

  return (
    <WebView
      source={{ uri: `${SITE}/webview-device-details` }}
      originWhitelist={[SITE]}
      // App to web: the page reads this with window.ReactNativeWebView.injectedObjectJson()
      injectedJavaScriptObject={details}
      // Android re-injects the object after these scripts run
      injectedJavaScriptBeforeContentLoaded="true;"
      injectedJavaScript="true;"
      // Web to app. On Android this also switches the bridge on.
      onMessage={(e) => Alert.alert("Message from web", e.nativeEvent.data.slice(0, 200))}
      startInLoadingState
      onError={() => setFailed(true)}
      onHttpError={() => setFailed(true)}
    />
  );
}
