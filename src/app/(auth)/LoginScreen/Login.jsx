import { StatusBar } from "expo-status-bar";
import { KeyboardAvoidingView, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Welcome from "../../../components/Welcome";
import BackgroundDesign from "./../../../components/BackgroundDesign";
import Logo from "./../../../components/Logo";
import LoginForm from "./LoginForm";

export default function Login() {
  return (
    <View className="flex-1 overflow-hidden bg-cream">
      <StatusBar style="dark" />
      <BackgroundDesign />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
        <SafeAreaView style={{ flex: 1 }}>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              flexGrow: 1,
              alignItems: "center",
              justifyContent: "center",
              paddingHorizontal: 10,
            }}
          >
            {/* #################################################### */}
            {/* Logo */}
            <View className="mt-10">
              <Logo />
            </View>
            {/* #################################################### */}
            {/* Welcome Message */}
            <View className="w-full justify-center ">
              <Welcome
                title="Welcome Back"
                subtitle="Sign in to your account"
                description={
                  "Continue Shopping, Track your orders,\n get the best deals — all in one place."
                }
              />
            </View>
            {/* #################################################### */}
            {/* Form */}
            <View className="w-full pb-6">
              <LoginForm />
            </View>
          </ScrollView>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </View>
  );
}
