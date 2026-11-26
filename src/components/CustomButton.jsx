import { ArrowRight } from "lucide-react-native";
import { ActivityIndicator, Pressable, Text } from "react-native";

const variants = {
  primary: {
    container: "bg-cta",
    text: "text-white",
  },
  secondary: {
    container: "bg-white border border-gray-200",
    text: "text-gray-800",
  },
  outline: {
    container: "bg-transparent border-2 border-cta",
    text: "text-cta",
  },
  ghost: {
    container: "bg-transparent",
    text: "text-cta",
  },
  danger: {
    container: "bg-red-600",
    text: "text-white",
  },
};

const sizes = {
  sm: "h-10 px-4",
  md: "h-12 px-5",
  lg: "h-14 px-6",
};

export default function CustomButton({
  title,
  variant = "primary",
  size = "lg",
  icon: Icon = ArrowRight,
  showIcon = true,
  iconPosition = "right",
  loading = false,
  disabled = false,
  fullWidth = false,
  className = "",
  textClassName = "",
  onPress,
}) {
  const currentVariant = variants[variant] ?? variants.primary;
  const currentSize = sizes[size] ?? sizes.lg;
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityState={{
        disabled: isDisabled,
        busy: loading,
      }}
      className={`
        flex-row items-center justify-center gap-2
        rounded-full shadow-lg
        active:opacity-90
        ${currentVariant.container}
        ${currentSize}
        ${fullWidth ? "w-full" : ""}
        ${isDisabled ? "opacity-50" : ""}
        ${className}
      `}
    >
      {loading ? (
        <ActivityIndicator
          color={
            variant === "secondary" ||
            variant === "ghost" ||
            variant === "outline"
              ? "#16834A"
              : "#FFFFFF"
          }
        />
      ) : (
        <>
          {showIcon && iconPosition === "left" && Icon && (
            <Icon
              size={20}
              color={
                variant === "secondary" ||
                variant === "ghost" ||
                variant === "outline"
                  ? "#16834A"
                  : "#FFFFFF"
              }
              strokeWidth={2.4}
            />
          )}

          <Text
            className={`text-[17px] font-semibold ${currentVariant.text} ${textClassName}`}
          >
            {title}
          </Text>

          {showIcon && iconPosition === "right" && Icon && (
            <Icon
              size={20}
              color={
                variant === "secondary" ||
                variant === "ghost" ||
                variant === "outline"
                  ? "#16834A"
                  : "#FFFFFF"
              }
              strokeWidth={2.4}
            />
          )}
        </>
      )}
    </Pressable>
  );
}
