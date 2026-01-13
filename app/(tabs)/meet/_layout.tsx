import { Stack } from "expo-router";
import React from "react";

const LayoutGmail = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
    </Stack>
  );
};

export default LayoutGmail;
