import { Text, View } from "react-native";

export default function Description({ description }) {
  if (!description) return null;

  const lines = String(description).split("\n").filter(Boolean);

  return (
    <View className="mt-4 rounded-3xl bg-white p-4">
      <Text className="text-base font-bold text-green">About this product</Text>
      {lines.some((line) => line.includes("\t")) ? (
        <View className="mt-3 gap-2">
          {lines.map((line) => {
            const [label, value] = line.split("\t");
            return (
              <View
                key={line}
                className="flex-row items-center justify-between rounded-2xl bg-cream px-3 py-2.5"
              >
                <Text className="text-sm text-muted">{label}</Text>
                <Text className="text-sm font-semibold text-green">
                  {value}
                </Text>
              </View>
            );
          })}
        </View>
      ) : (
        <Text className="mt-2 text-sm leading-6 text-muted">{description}</Text>
      )}
    </View>
  );
}
