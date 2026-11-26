import { ChevronLeft, ChevronRight } from "lucide-react-native";
import { useCallback, useEffect, useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import ProductsServices from "../services/products/products";
import Card from "./Card";
import ProductsSkeleton from "./ProductsSkeleton";

export default function HomeRenderCard() {
  const [products, setProducts] = useState([]);
  const [metaData, setMetaData] = useState({});
  const [loading, setLoading] = useState(true);
  const [limit, setLimit] = useState(12);
  const [currentPage, setCurrentPage] = useState(1);
  let NumberOfPages = metaData?.numberOfPages ?? 1;

  const getProducts = useCallback(
    async (signal) => {
      setLoading(true);
      try {
        const response = await ProductsServices.getProducts({
          page: currentPage,
          limit,
          signal,
        });
        setProducts(response.data ?? []);
        setMetaData(response.metadata ?? {});
        console.log(response.data);
      } catch (error) {
        if (error.code !== "ERR_CANCELED") {
          console.error(error);
        }
      } finally {
        if (!signal.aborted) {
          setLoading(false);
        }
      }
    },
    [limit, currentPage],
  );

  useEffect(() => {
    const abortController = new AbortController();
    getProducts(abortController.signal);

    return () => {
      abortController.abort();
    };
  }, [getProducts]);

  if (loading && products.length === 0) {
    return (
      <View className="flex-1 items-center justify-center py-8">
        <ProductsSkeleton />
      </View>
    );
  }

  function renderNumbers(numberOfPages) {
    const numbers = [];
    for (let i = 1; i <= numberOfPages; i++) {
      numbers.push(
        <Pressable key={i} onPress={() => setCurrentPage(i)}>
          <Text
            className={`text-green ${i === currentPage ? "font-bold text-light-green" : ""} `}
          >
            {i}
          </Text>
        </Pressable>,
      );
    }
    return numbers;
  }

  return (
    <>
      <View className="flex-1 w-full">
        <Text className="my-4 text-lg font-bold text-green">Best Sellers</Text>

        <FlatList
          data={products}
          keyExtractor={(item) => item._id ?? item.id}
          numColumns={2}
          columnWrapperClassName="gap-3"
          contentContainerClassName="gap-3 pb-4"
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => <Card product={item} metaData={metaData} />}
          ListEmptyComponent={
            <Text className="py-8 text-center text-sm text-muted">
              No products available right now.
            </Text>
          }
        />
      </View>

      <View className="mt-5 flex-row items-center justify-center gap-2 pb-30">
        {/* Previous */}
        <Pressable
          onPress={() => setCurrentPage((prev) => prev - 1)}
          disabled={currentPage === 1}
          className={`h-8 w-8 items-center justify-center rounded-sm ${
            currentPage === 1 ? "bg-gray-100" : "bg-cta"
          }`}
        >
          <Text>
            <ChevronLeft color={currentPage === 1 ? "gray" : "white"} />
          </Text>
        </Pressable>

        {/* Page Numbers */}
        {renderNumbers(NumberOfPages)}

        {/* Next */}
        <Pressable
          onPress={() => setCurrentPage((prev) => prev + 1)}
          disabled={currentPage === NumberOfPages}
          className={`h-8 w-8 items-center justify-center rounded-sm ${
            currentPage === NumberOfPages ? "bg-gray-100" : "bg-cta "
          }`}
        >
          <Text>
            <ChevronRight
              color={currentPage === NumberOfPages ? "gray" : "white"}
            />
          </Text>
        </Pressable>
      </View>
    </>
  );
}
