import { Link, router } from "expo-router";
import { useFormik } from "formik";
import { Text, View } from "react-native";
import CustomButton from "../../../components/CustomButton";
import CustomCheckbox from "../../../components/CustomCheckbox";
import { useAuth } from "../../../contexts/Auth.Context";
import { RegisterValidationSchema } from "../../../validation/validationSchema";
import CustomInput from "./../../../components/CustomInput";

export default function RegisterForm() {
  // const [agreement, setagreement] = useState(false);
  const { register } = useAuth();
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
      agreement: false,
    },
    validationSchema: RegisterValidationSchema,
    onSubmit: async (values) => {
      try {
        await register({
          name: values.name,
          email: values.email,
          password: values.password,
          rePassword: values.rePassword,
          phone: values.phone,
        });
        router.replace("/home");
      } catch {
        // Error toast is already shown in AuthProvider.
      }
    },
  });
  return (
    <View className="rounded-lg px-8 py-8 ">
      {/* name  */}
      <CustomInput
        placeholder="Name"
        type="name"
        className="bg-transparent"
        value={formik.values.name}
        onChangeText={formik.handleChange("name")}
        onBlur={formik.handleBlur("name")}
        error={formik.touched.name && formik.errors.name}
      />
      {/* Email */}
      <CustomInput
        placeholder="Email address"
        type="email"
        className="bg-transparent"
        value={formik.values.email}
        onChangeText={formik.handleChange("email")}
        onBlur={formik.handleBlur("email")}
        error={formik.touched.email && formik.errors.email}
      />
      {/* Password */}
      <CustomInput
        placeholder="Password"
        type="password"
        className="bg-transparent"
        value={formik.values.password}
        onChangeText={formik.handleChange("password")}
        onBlur={formik.handleBlur("password")}
        error={formik.touched.password && formik.errors.password}
      />
      {/* confirm password */}
      <CustomInput
        placeholder="Confirm Password"
        type="password"
        className="bg-transparent"
        value={formik.values.rePassword}
        onChangeText={formik.handleChange("rePassword")}
        onBlur={formik.handleBlur("rePassword")}
        error={formik.touched.rePassword && formik.errors.rePassword}
      />

      {/* phone */}
      <CustomInput
        placeholder="Phone"
        type="phone"
        className="bg-transparent"
        value={formik.values.phone}
        onChangeText={formik.handleChange("phone")}
        onBlur={formik.handleBlur("phone")}
        error={formik.touched.phone && formik.errors.phone}
      />
      {/* checkbox */}
      <View className="flex flex-row items-center justify-between">
        <CustomCheckbox
          label="I agree to Fresh Cart's Terms & Conditions"
          checked={formik.values.agreement}
          onChange={(value) => {
            formik.setFieldValue("agreement", value, true);
          }}
          className="bg-transparent"
          error={
            formik.touched.agreement && !formik.values.agreement
              ? formik.errors.agreement
              : ""
          }
        />
      </View>

      {/* register button */}
      <View className="flex flex-row items-center justify-center mt-4">
        <CustomButton
          title="Create Account"
          variant="primary"
          size="lg"
          className="w-full"
          loading={formik.isSubmitting}
          onPress={formik.handleSubmit}
        />
      </View>

      <View className="flex flex-row items-center justify-center mt-4">
        <Link href="/(auth)/LoginScreen/Login">
          <Text className="text-sm font-bold text-accent">
            Already have an account ? Login
          </Text>
        </Link>
      </View>
    </View>
  );
}
