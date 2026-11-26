import { Eye, EyeOff, Lock, Mail, Phone, UserRound } from "lucide-react-native";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

export default function CustomInput({
  placeholder,
  type = "email",
  className = "bg-white",
  error,
  ...rest
}) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password" || type === "confirmPassword";

  const Icon =
    type === "name"
      ? UserRound
      : isPassword
        ? Lock
        : type === "phone"
          ? Phone
          : Mail;

  return (
    <View className="mb-4 w-full">
      <View
        className={`h-[60px] w-full flex-row items-center rounded-[14px] border px-4 ${
          error ? "border-red-500" : "border-[#D9E0E5]"
        } ${className}`}
      >
        <Icon size={22} color="#758795" strokeWidth={2.2} />

        <TextInput
          className="ml-5 h-full flex-1 text-[14px] text-[#263746]"
          placeholder={placeholder}
          placeholderTextColor="#8A9AAA"
          secureTextEntry={isPassword && !showPassword}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType={type === "email" ? "email-address" : "default"}
          textContentType={
            isPassword ? "password" : type === "email" ? "emailAddress" : "none"
          }
          {...rest}
        />

        {isPassword && (
          <Pressable
            onPress={() => setShowPassword(!showPassword)}
            hitSlop={10}
          >
            {showPassword ? (
              <Eye size={20} color="#8A9AAA" />
            ) : (
              <EyeOff size={20} color="#8A9AAA" />
            )}
          </Pressable>
        )}
      </View>

      {error ? (
        <Text className="mt-1 text-xs text-red-500">{error}</Text>
      ) : null}
    </View>
  );
}
