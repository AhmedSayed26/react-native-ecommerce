import { Tabs } from "expo-router";
import { Heart, House, LayoutGrid, ShoppingCart } from "lucide-react-native";
import { Pressable, StyleSheet } from "react-native";

const COLORS = {
  primary: "#1C8850",
  inactive: "#94A3B8",
  background: "#FFFFFF",
  activeBackground: "#E8F5EE",
};

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        sceneStyle: {
          backgroundColor: "transparent",
        },

        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.inactive,

        tabBarStyle: styles.tabBar,

        tabBarItemStyle: styles.tabBarItem,

        tabBarLabelStyle: styles.tabBarLabel,

        tabBarHideOnKeyboard: true,
        tabBarPressColor: "transparent",
        tabBarButton: (props) => <Pressable {...props} android_ripple={null} />,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size, focused }) => (
            <House color={color} size={size} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />

      <Tabs.Screen
        name="wishlist"
        options={{
          title: "Wishlist",
          tabBarIcon: ({ color, size, focused }) => (
            <Heart color={color} size={size} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />

      <Tabs.Screen
        name="cart"
        options={{
          title: "Cart",
          tabBarIcon: ({ color, size, focused }) => (
            <ShoppingCart
              color={color}
              size={size}
              strokeWidth={focused ? 2.5 : 2}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="products"
        options={{
          title: "Products",
          tabBarIcon: ({ color, size, focused }) => (
            <LayoutGrid
              color={color}
              size={size}
              strokeWidth={focused ? 2.5 : 2}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,

    height: 70,
    paddingTop: 8,
    paddingBottom: 8,

    backgroundColor: COLORS.background,

    borderRadius: 25,
    borderTopWidth: 0,

    elevation: 0,

    shadowColor: "transparent",
    shadowOpacity: 0,
    shadowRadius: 0,
    shadowOffset: {
      width: 0,
      height: 0,
    },
  },

  tabBarItem: {
    borderRadius: 18,
  },

  tabBarLabel: {
    fontSize: 10,
    fontWeight: "600",
    marginTop: 3,
  },
});
