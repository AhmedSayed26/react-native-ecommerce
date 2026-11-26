import { View } from "react-native";

export default function Skeleton() {
  return (
    <View className="flex-1 p-1">
      <View className="h-80 rounded-3xl bg-gray-200" />
      <View className="mt-4 rounded-3xl bg-white p-4">
        <View className="h-3 w-24 rounded-md bg-gray-200" />
        <View className="mt-3 h-6 w-11/12 rounded-md bg-gray-200" />
        <View className="mt-2 h-6 w-2/3 rounded-md bg-gray-200" />
        <View className="mt-5 h-8 w-32 rounded-md bg-gray-200" />
      </View>
    </View>
  );
}
