import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { Platform, StyleSheet } from "react-native";
import { operations } from "@/constants/theme";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: "#ffffff",
        tabBarInactiveTintColor: "rgba(255,255,255,0.45)",
        tabBarStyle: styles.tabBar,
        tabBarBackground: () => (
          <BlurView intensity={50} tint="dark" style={StyleSheet.absoluteFill} />
        ),
      }}
    >
      <Tabs.Screen
        name="soma"
        options={{
          title: operations.soma.label,
          tabBarIcon: ({ color, size }) => <Ionicons name="add" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="subtracao"
        options={{
          title: operations.subtracao.label,
          tabBarIcon: ({ color, size }) => <Ionicons name="remove" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="multiplicacao"
        options={{
          title: operations.multiplicacao.label,
          tabBarIcon: ({ color, size }) => <Ionicons name="close" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="divisao"
        options={{
          title: operations.divisao.label,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="ellipsis-horizontal" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    borderTopWidth: 0,
    elevation: 0,
    backgroundColor: "transparent",
    height: Platform.OS === "ios" ? 88 : 68,
  },
});
