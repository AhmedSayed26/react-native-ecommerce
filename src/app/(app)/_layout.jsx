import { Stack } from "expo-router";
import { StyleSheet, View } from "react-native";
import BackgroundDesign from "../../components/BackgroundDesign";

export default function AppLayout() {
  return (
    <View style={styles.container}>
      <View style={StyleSheet.absoluteFill}>
        <BackgroundDesign />
      </View>

      <View style={styles.content}>
        <Stack
          initialRouteName="(tabs)"
          screenOptions={{
            headerShown: false,
            animation: "slide_from_right",
            contentStyle: {
              backgroundColor: "transparent",
            },
          }}
        >
          <Stack.Screen name="(tabs)" />
        </Stack>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingTop: 15,
    paddingBottom: 10,
    paddingLeft: 10,
    paddingRight: 10,
  },
});
