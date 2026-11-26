import { router } from "expo-router";
import { useFormik } from "formik";
import { View } from "react-native";
import CustomButton from "../../../components/CustomButton";
import CustomInput from "../../../components/CustomInput";
import { ForgotPasswordValidationSchema } from "../../../validation/validationSchema";
import { useAuth } from "./../../../contexts/Auth.Context";

export default function ForgetPasswordForm() {
  const { forgotPassword } = useAuth();
  const formic = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: ForgotPasswordValidationSchema,
    onSubmit: async (values) => {
      try {
        await forgotPassword({ email: values.email });
        router.replace("/(auth)/EnterCode/EnterCode");
      } catch {
        // Error toast is already shown in AuthProvider.
      }
    },
  });
  return (
    <View className="rounded-lg px-8 py-8 ">
      <CustomInput
        placeholder="Email address"
        type="email"
        className="bg-transparent"
        value={formic.values.email}
        onChangeText={formic.handleChange("email")}
        onBlur={formic.handleBlur("email")}
        error={formic.touched.email && formic.errors.email}
      />

      <View className="flex items-center justify-center mt-4 gap-8">
        {/* use Link until connect App to backend */}
        <CustomButton
          title="Send Code"
          variant="primary"
          size="lg"
          className="w-full"
          loading={formic.isSubmitting}
          onPress={formic.handleSubmit}
        />
      </View>
    </View>
  );
}
