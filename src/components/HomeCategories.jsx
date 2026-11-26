import { useEffect, useState } from "react";
import { Image, Text, View } from "react-native";
import { Carousel } from "react-native-reanimated-carousel";
import CategoriesServices from "../services/categories/categories";

export default function HomeCategories() {
    const [categories, setCategories] = useState([]);

    async function getCategories() {
        try {
            const response = await CategoriesServices.getCategories();
            setCategories(response.data ?? []);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        getCategories();
    }, []);

    return (
        <View>
            <Text className="my-4 text-lg font-bold text-green">
                Shop by Categories
            </Text>
            <Carousel
                style={{ width: "100%", height: 110 }}
                itemSize={88}
                data={categories}
                loop
                autoplay
                autoplayInterval={3500}
                renderItem={({ item }) => (
                    <View className="items-center">
                        <Image
                            source={{ uri: item.image }}
                            className="h-16 w-16"
                            resizeMode="contain"
                        />
                        <Text className="mt-2 text-xs text-green" numberOfLines={1}>
                            {item.name}
                        </Text>
                    </View>
                )}
            />
        </View>
    );
}
