import { createContext, useContext, useEffect, useState } from "react";
import Toast from "react-native-toast-message";
import {
  deleteAccessToken,
  getAccessToken,
  setAccessToken,
} from "../lib/tokenStorage";
import AuthServices from "../services/auth/auth";

export const AuthContext = createContext(null);
// export const useAuth = () => useContext(AuthContext);
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isRestoring, setIsRestoring] = useState(true);

  //   restoreSession function to restore the session
  useEffect(() => {
    async function restoreSession() {
      try {
        const token = await getAccessToken();

        if (!token) {
          return;
        }

        const data = await AuthServices.VerifyToken();

        setUser(data.user ?? data.decoded ?? null);
        setIsAuthenticated(true);
      } catch {
        await deleteAccessToken();
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setIsRestoring(false);
      }
    }

    restoreSession();
  }, []);

  //   login function to login a user
  async function login(data) {
    try {
      const response = await AuthServices.SignIn(data);
      const token = response.token;

      if (!token) {
        throw new Error("No token returned from server");
      }

      await setAccessToken(token);

      setUser(response.user);
      setIsAuthenticated(true);

      Toast.show({
        type: "success",
        text1: "Login successful",
      });

      return response;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong. Please try again.";

      Toast.show({
        type: "error",
        text1: "Login failed",
        text2: errorMessage,
      });
      console.error("Login failed:", error);
      throw error;
    }
  }

  //   register function to register a new user
  async function register(data) {
    try {
      const response = await AuthServices.SignUp(data);
      const token = response.token;

      if (!token) {
        throw new Error("No token returned from server");
      }

      await setAccessToken(token);

      setUser(response.user);
      setIsAuthenticated(true);

      Toast.show({
        type: "success",
        text1: "Registration successful",
      });

      return response;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong. Please try again.";

      Toast.show({
        type: "error",
        text1: "Registration failed",
        text2: errorMessage,
      });
      console.error("Registration failed:", error);
      throw error;
    }
  }

  //   Forgot password function to send a reset password email
  async function forgotPassword(data) {
    try {
      const response = await AuthServices.ForgetPassword(data);

      Toast.show({
        type: "success",
        text1: "Code sent successfully",
      });

      return response;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong. Please try again.";

      Toast.show({
        type: "error",
        text1: "Code sending failed",
        text2: errorMessage,
      });
      console.error("Code sending failed:", error);
      throw error;
    }
  }

  // Enter code function to verify the reset code
  async function enterCode(data) {
    try {
      const response = await AuthServices.VerifyResetCode(data);

      Toast.show({
        type: "success",
        text1: "Code verified successfully",
      });

      return response;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong. Please try again.";

      Toast.show({
        type: "error",
        text1: "Code verification failed",
        text2: errorMessage,
      });

      console.error("Code verification failed:", error);
      throw error;
    }
  }

  async function ResetPassword(data) {
    try {
      const response = await AuthServices.ResetPassword(data);

      Toast.show({
        type: "success",
        text1: "Password reset successfully",
      });

      return response;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong. Please try again.";

      Toast.show({
        type: "error",
        text1: "Password reset failed",
        text2: errorMessage,
      });
      console.error("Password reset failed:", error);
      throw error;
    }
  }

  async function logout() {
    await deleteAccessToken();

    setUser(null);
    setIsAuthenticated(false);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isRestoring,
        login,
        register,
        forgotPassword,
        enterCode,
        ResetPassword,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
