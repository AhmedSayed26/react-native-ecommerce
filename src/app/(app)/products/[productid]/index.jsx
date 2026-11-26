import { useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";

import Footer from "../../../../components/Footer";
import ProductsServices from "../../../../services/products/products";
import Description from "./components/Description";
import Gallery from "./components/Gallery";
import Info from "./components/Info";
import Meta from "./components/Meta";
import Reviews from "./components/Reviews";
import Skeleton from "./components/Skeleton";

export default function ProductDetails() {
  const { productid } = useLocalSearchParams();

  const id = Array.isArray(productid) ? productid[0] : productid;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const getProduct = async () => {
      try {
        setLoading(true);
        setProduct(null);

        const response = await ProductsServices.getSpecificProduct(id);

        if (!cancelled) {
          setProduct(response.data);
        }
      } catch (error) {
        if (!cancelled) {
          console.error(error);
          setProduct(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    getProduct();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <View className="flex-1">
        <StatusBar style="dark" />
        <Skeleton />
      </View>
    );
  }

  if (!product) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-green">Could not load this product.</Text>
      </View>
    );
  }

  const maxQuantity = product.quantity ?? 0;

  return (
    <View className="flex-1">
      <StatusBar style="dark" />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <Gallery key={id} product={product} productId={id} />
        <Info product={product} />
        <Meta product={product} />
        <Description description={product.description} />
        <Reviews reviews={product.reviews} />
      </ScrollView>

      <Footer
        productId={id}
        maxQuantity={maxQuantity}
        disabled={maxQuantity <= 0}
        showAddToCart
      />
    </View>
  );
}
