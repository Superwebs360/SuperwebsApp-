import React, { useState, useEffect } from "react";
import { Stack } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ActivityIndicator, View } from "react-native";
import Login from "../components/Login";

export default function RootLayout() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const token = await AsyncStorage.getItem("token");
        setIsLoggedIn(!!token); // agar token mila to true, nahi mila to false
      } catch (error) {
        console.error("Token check error:", error);
        setIsLoggedIn(false);
      } finally {
        setLoading(false);
      }
    };

    checkLogin();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#6200ee" />
      </View>
    );
  }

  return (
    <>
      {isLoggedIn ? (
        <Stack
          screenOptions={{ headerStyle: { backgroundColor: "#6200ee" }, headerTintColor: "#fff" }}
        >
          {/* Home / Tabs screen ke liye */}
          <Stack.Screen
            name="(tabs)"
            options={{ headerShown: false }}
          
          />
        </Stack>
      ) : (
          
        <Login />
      )}
    </>
  );
}
