import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Toast from "react-native-toast-message";
import { Provider, useDispatch } from "react-redux";
import "../../global.css";
import { AuthProvider, useAuth } from "../contexts/Auth.Context";
import {
  clearWishlist,
  GetAllWishList,
} from "../feature/wishList/wishListSlice";
import { store } from "../store/store";

SplashScreen.preventAutoHideAsync();

const rootScreenOptions = {
  headerShown: false,
  contentStyle: { backgroundColor: "transparent" },
};

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <AuthProvider>
          <SplashScreenController />
          <RootNavigator />
          <Toast />
        </AuthProvider>
      </Provider>
    </GestureHandlerRootView>
  );
}

function SplashScreenController() {
  const { isRestoring } = useAuth();

  useEffect(() => {
    if (!isRestoring) {
      SplashScreen.hide();
    }
  }, [isRestoring]);

  return null;
}

function RootNavigator() {
  const { isAuthenticated } = useAuth();
  const dispatch = useDispatch();

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(GetAllWishList());
    } else {
      dispatch(clearWishlist());
    }
  }, [dispatch, isAuthenticated]);

  return (
    <Stack screenOptions={rootScreenOptions}>
      <Stack.Protected guard={isAuthenticated} redirectTo="/">
        <Stack.Screen name="(app)" />
      </Stack.Protected>

      <Stack.Protected guard={!isAuthenticated} redirectTo="/home">
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
}
