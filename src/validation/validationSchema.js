import * as Yup from "yup";

export const LoginValidationSchema = Yup.object({
  email: Yup.string().required("Email is required"),

  password: Yup.string().required("Password is required"),
});

export const RegisterValidationSchema = Yup.object({
  name: Yup.string()
    .required("Name is required")
    .min(3, "Name must be at least 3 characters"),

  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),

  phone: Yup.string()
    .matches(/^[0-9]+$/, "Phone must contain only numbers")
    .min(8, "Phone number must be at least 8 digits")
    .required("Phone number is required"),

  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),

  rePassword: Yup.string()
    .required("Confirm Password is required")
    .oneOf([Yup.ref("password")], "Passwords must match"),

  agreement: Yup.boolean()
    .oneOf([true], "You must accept the terms and conditions")
    .required("Please accept the terms and conditions"),
});

export const ForgotPasswordValidationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
});

export const EnterCodeValidationSchema = Yup.object({
  resetCode: Yup.string()
    .matches(/^[0-9]+$/, "Code must contain only numbers")
    .min(6, "Code must be at least 6 digits")
    .required("Code is required"),
});

export const ResetPasswordValidationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),

  newPassword: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
});
