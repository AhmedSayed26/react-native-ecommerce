import { LogOut, UserRound } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";
import { useAuth } from "../contexts/Auth.Context";
import Logo from "./Logo";

export default function LogoAndUserName({ user }) {
  const { logout } = useAuth();
  const name =
    user?.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join("") || "Guest";
  return (
    <View className="w-full flex-row items-center justify-between">
      {/* Left section */}
      <View>
        <Logo />
      </View>

      {/* right section */}

      <View className="flex-row items-center gap-3">
        {/* Avatar */}
        <View className="h-8 w-8 items-center justify-center rounded-full bg-green-100 border-2 border-green-200">
          <UserRound size={18} color="#0F3B30" strokeWidth={2} />
        </View>

        {/* User Name */}
        <View className="flex-col">
          <Text className="text-sm font-bold text-gray-800">
            {name || "Guest"}
          </Text>
        </View>
        {/* Logout Button */}
        <Pressable onPress={() => logout()}>
          <LogOut size={18} color="#0F3B30" strokeWidth={2} />
        </Pressable>
      </View>
    </View>
  );
}
