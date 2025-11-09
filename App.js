import React, { useRef, useState, useEffect } from "react";
import {
  SafeAreaView,
  BackHandler,
  Platform,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import { WebView } from "react-native-webview";

export default function App() {
  const webViewRef = useRef(null);
  const [canGoBack, setCanGoBack] = useState(false);

  useEffect(() => {
    const onBackPress = () => {
      if (canGoBack && webViewRef.current) {
        webViewRef.current.goBack();
        return true;
      }
      return false;
    };

    if (Platform.OS === "android") {
      const backHandler = BackHandler.addEventListener(
        "hardwareBackPress",
        onBackPress
      );
      return () => backHandler.remove();
    }
  }, [canGoBack]);

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#f9f9f9" />
      <SafeAreaView style={{ flex: 1, backgroundColor: "#f9f9f9" }}>
        {canGoBack && (
          <View style={styles.navBar}>
            <TouchableOpacity
              onPress={() => webViewRef.current.goBack()}
              style={styles.backButton}
            >
              <Text style={styles.backButtonText}>← Önceki Sayfaya Dön</Text>
            </TouchableOpacity>
          </View>
        )}
        <WebView
          ref={webViewRef}
          source={{ uri: "https://www.buyshop.com.tr/" }}
          style={{ flex: 1 }}
          javaScriptEnabled
          domStorageEnabled
          allowsInlineMediaPlayback
          mediaPlaybackRequiresUserAction={false}
          startInLoadingState
          onNavigationStateChange={(navState) =>
            setCanGoBack(navState.canGoBack)
          }
          bounces={false}
          overScrollMode="never"
          pullToRefreshEnabled={false}
        />
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  navBar: {
    paddingTop: 10,
    paddingBottom: 5,
    paddingHorizontal: 15,
    backgroundColor: "#f9f9f9",
    borderBottomColor: "#ddd",
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  backButton: {
    alignSelf: "flex-start",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    backgroundColor: "#f07c04",
  },
  backButtonText: {
    fontSize: 16,
    color: "#f9f9f9",
    fontWeight: "500",
  },
});
