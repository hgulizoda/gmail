import { Drawer } from "expo-router/drawer";
import { StatusBar } from "react-native";
import GmailDrawer from "./components/GmailDrawer";

export default function RootLayout() {
  return (
    <>
      <StatusBar barStyle="dark-content" />

      <Drawer
        screenOptions={{
          headerStyle: {
            height: 80,
          },
          drawerStyle: {
            backgroundColor: "#1f2430",
            width: 300,
          },
        }}
        drawerContent={(props) => <GmailDrawer />}
      >
        <Drawer.Screen name="(tabs)" options={{ title: "Gmail" }} />
        <Drawer.Screen
          name="index"
          options={{ drawerItemStyle: { display: "none" } }}
        />
      </Drawer>
    </>
  );
}
