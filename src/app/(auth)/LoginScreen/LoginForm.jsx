import { Link, router } from "expo-router";
import { useFormik } from "formik";
import { useState } from "react";
import { Text, View } from "react-native";
import CustomButton from "../../../components/CustomButton";
import CustomCheckbox from "../../../components/CustomCheckbox";
import { useAuth } from "../../../contexts/Auth.Context";
import { LoginValidationSchema } from "../../../validation/validationSchema";
import CustomInput from "./../../../components/CustomInput";

export default function LoginForm() {
  const [rememberMe, setRememberMe] = useState(false);
  const { login } = useAuth();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: LoginValidationSchema,
    onSubmit: async (values) => {
      try {
        await login({
          email: values.email,
          password: values.password,
        });
        router.replace("/home");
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
        placeholder="Password"
        type="password"
        className="bg-transparent"
        value={formik.values.password}
        onChangeText={formik.handleChange("password")}
        onBlur={formik.handleBlur("password")}
        error={formik.touched.password && formik.errors.password}
      />

      <View className="flex flex-row items-center justify-between">
        <CustomCheckbox
          label="Remember me"
          checked={rememberMe}
          onChange={setRememberMe}
        />

        <Link href="/(auth)/ForgetPassword/ForgetPassword">
          <Text className="text-sm font-bold text-accent">
            Forgot Password ?
          </Text>
        </Link>
      </View>

      <View className="flex flex-row items-center justify-center mt-4">
        <CustomButton
          title="Login"
          variant="primary"
          size="lg"
          className="w-full"
          loading={formik.isSubmitting}
          onPress={formik.handleSubmit}
        />
      </View>

      <View className="flex flex-row items-center justify-center mt-4">
        <Link href="/(auth)/RegisterScreen/Register">
          <Text className="text-sm font-bold text-accent">
            don't have an account ? Create one
          </Text>
        </Link>
      </View>
    </View>
  );
}
