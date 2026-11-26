import { Search } from "lucide-react-native";
import { TextInput, View } from "react-native";

export default function SearchBar() {
  return (
    <View className="flex-row items-center gap-3">
      <View className="flex-1 flex-row items-center bg-white rounded-xl px-4 h-12">
        <Search size={20} color="#1C8850" />

        <TextInput
          placeholder="Search products"
          placeholderTextColor="#9CA3AF"
          className="flex-1 ml-3 text-gray-800"
        />
      </View>
    </View>
  );
}
