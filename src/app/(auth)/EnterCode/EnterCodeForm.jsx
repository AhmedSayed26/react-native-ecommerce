import { router } from "expo-router";
import { useFormik } from "formik";
import { Text, View } from "react-native";
import { OtpInput } from "react-native-otp-entry";
import CustomButton from "../../../components/CustomButton";
import { useAuth } from "../../../contexts/Auth.Context";
import { EnterCodeValidationSchema } from "../../../validation/validationSchema";

export default function EnterCodeForm() {
  const { enterCode } = useAuth();
  const formik = useFormik({
    initialValues: {
      resetCode: "",
    },
    validationSchema: EnterCodeValidationSchema,
    onSubmit: async (values) => {
      try {
        await enterCode({ resetCode: values.resetCode });
        router.replace("/(auth)/ResetPassword/ResetPassword");
      } catch {
        // Error toast is already shown in AuthProvider.
      }
    },
  });

  return (
    <View className="px-8 py-8">
      <OtpInput
        numberOfDigits={6}
        onTextChange={(value) => {
          formik.setFieldValue("resetCode", value);
        }}
        onFilled={() => {
          formik.setFieldTouched("resetCode", true);
        }}
        focusColor="#2b955a"
        theme={{
          pinCodeContainerStyle: {
            width: 45,
            height: 55,
            borderRadius: 10,
          },
        }}
      />
      {!!formik.touched.resetCode && !!formik.errors.resetCode && (
        <Text className="text-red-500 text-sm mt-2">
          {formik.errors.resetCode}
        </Text>
      )}
      <CustomButton
        title="Verify Code"
        variant="primary"
        size="lg"
        className="w-full mt-6"
        loading={formik.isSubmitting}
        onPress={formik.handleSubmit}
      />
    </View>
  );
}
