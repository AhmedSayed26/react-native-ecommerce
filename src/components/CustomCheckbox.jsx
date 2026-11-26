import { Check } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

export default function CustomCheckbox({
  label,
  checked = false,
  onChange,
  className = "",
  error,
  ...rest
}) {
  return (
    <Pressable
      onPress={() => onChange?.(!checked)}
      className={`flex-row items-center gap-2 ${className}`}
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked }}
      accessibilityHint="Double tap to toggle agreement"
      {...rest}
    >
      <View
        className={`h-4 w-4 items-center justify-center rounded border ${
          checked ? "border-accent bg-accent" : "border-gray-400 bg-transparent"
        }`}
      >
        {checked && <Check size={14} color="#FFFFFF" strokeWidth={3} />}
      </View>

      <View className="gap-0.5">
        {label && <Text className="text-sm text-gray-600">{label}</Text>}

        {!!error && <Text className="text-sm text-red-500">{error}</Text>}
      </View>
    </Pressable>
  );
}
