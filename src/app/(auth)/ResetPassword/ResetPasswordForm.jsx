import { router } from "expo-router";
import { useFormik } from "formik";
import { View } from "react-native";
import CustomButton from "../../../components/CustomButton";
import { useAuth } from "../../../contexts/Auth.Context";
import { ResetPasswordValidationSchema } from "../../../validation/validationSchema";
import CustomInput from "./../../../components/CustomInput";

export default function ResetPasswordForm() {
  const { ResetPassword } = useAuth();

  const formik = useFormik({
    initialValues: {
      email: "",
      newPassword: "",
    },
    validationSchema: ResetPasswordValidationSchema,
    onSubmit: async (values) => {
      try {
        await ResetPassword({
          email: values.email,
          newPassword: values.newPassword,
        });
        router.replace("/(auth)/LoginScreen/Login");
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
        value={formik.values.email}
        onChangeText={formik.handleChange("email")}
        onBlur={formik.handleBlur("email")}
        error={formik.touched.email && formik.errors.email}
      />

      <CustomInput
        placeholder="New Password"
        type="password"
        className="bg-transparent"
        value={formik.values.newPassword}
        onChangeText={formik.handleChange("newPassword")}
        onBlur={formik.handleBlur("newPassword")}
        error={formik.touched.newPassword && formik.errors.newPassword}
      />

      <View className="flex flex-row items-center justify-center mt-4">
        <CustomButton
          title="Update Password"
          variant="primary"
          size="lg"
          className="w-full"
          loading={formik.isSubmitting}
          onPress={formik.handleSubmit}
        />
      </View>
    </View>
  );
}
