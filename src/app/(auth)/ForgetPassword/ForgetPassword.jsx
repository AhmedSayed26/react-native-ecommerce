import { StatusBar } from "expo-status-bar";
import { KeyboardAvoidingView, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Welcome from "../../../components/Welcome";
import BackgroundDesign from "./../../../components/BackgroundDesign";
import Logo from "./../../../components/Logo";
import ForgetPasswordForm from "./ForgetPasswordForm";

export default function ForgetPassword() {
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
            <View className="my-10">
              <Logo />
            </View>
            {/* #################################################### */}
            {/* Welcome Message */}
            <View className="w-full justify-center ">
              <Welcome
                title="Forget Password"
                subtitle="Reset your password"
                description={
                  "Enter your email address and we'll send you a link to reset your password."
                }
              />
            </View>
            {/* #################################################### */}
            {/* Form */}
            <View className="w-full pb-6">
              <ForgetPasswordForm />
            </View>
          </ScrollView>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </View>
  );
}
