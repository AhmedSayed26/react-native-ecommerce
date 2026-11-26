import { Image } from "expo-image";
import { router } from "expo-router";
import { ChevronLeft, Share2 } from "lucide-react-native";
import { useMemo, useState } from "react";
import {
  Pressable,
  Share,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { Carousel } from "react-native-reanimated-carousel";
import AddAndRemoveWishList from "../../../../../components/AddAndRemoveWishList";

export default function Gallery({ product, productId }) {
  const { width } = useWindowDimensions();
  const [index, setIndex] = useState(0);
  const [saved, setSaved] = useState(false);

  const slides = useMemo(
    () => [product.imageCover, ...(product.images ?? [])].filter(Boolean),
    [product.imageCover, product.images],
  );

  if (!slides.length) {
    return (
      <View className="h-80 items-center justify-center rounded-3xl bg-white">
        <Text className="text-sm text-muted">No images available</Text>
      </View>
    );
  }

  return (
    <View
      className="overflow-hidden rounded-3xl bg-white"
      style={{ height: 320 }}
    >
      <Carousel
        style={{
          width: width - 40,
          height: 320,
        }}
        data={slides}
        defaultIndex={0}
        loop={true}
        autoplay={true}
        autoPlayInterval={2000}
        keyExtractor={(item) => item}
        onSnapToItem={(i) => {
          setIndex(i);
        }}
        renderItem={({ item }) => (
          <Image
            source={{ uri: item }}
            style={{
              width: width - 40,
              height: 320,
            }}
            contentFit="contain"
          />
        )}
      />

      <View className="absolute left-3 right-3 top-3 flex-row items-center justify-between">
        <Pressable
          onPress={() => router.back()}
          className="h-10 w-10 items-center justify-center rounded-full bg-white"
        >
          <ChevronLeft size={22} color="#0F3B30" />
        </Pressable>

        <View className="flex-row gap-2">
          <Pressable
            onPress={() =>
              Share.share({ message: product.title }).catch(() => {})
            }
            className="h-10 w-10 items-center justify-center rounded-full bg-white"
          >
            <Share2 size={18} color="#0F3B30" />
          </Pressable>

          <AddAndRemoveWishList productId={productId} />
        </View>
      </View>

      {slides.length > 1 ? (
        <View className="absolute bottom-3 w-full flex-row justify-center gap-1.5">
          {slides.map((uri, i) => (
            <View
              key={uri}
              className={`h-1.5 rounded-full ${i === index ? "w-6 bg-cta" : "w-1.5 bg-blob-green"}`}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
}
