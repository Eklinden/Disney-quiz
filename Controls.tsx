import React from "react";
import { Platform, Pressable, StyleSheet as S, Text } from "react-native";
import * as H from "expo-haptics";
export const gold = "#ffdc91",
  white = "#fff8ee",
  muted = "#e1dcee";
export const styles = S.create({
  page: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 18,
    gap: 16,
    width: "100%",
    maxWidth: 470,
    alignSelf: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  tag: {
    color: gold,
    fontWeight: "800",
    letterSpacing: 2,
    fontSize: 11,
    textAlign: "center",
  },
  title: {
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
    color: white,
  },
  copy: { textAlign: "center", fontSize: 16, lineHeight: 23, color: muted },
  panel: {
    padding: 22,
    gap: 14,
    backgroundColor: "#17142e73",
    borderWidth: 1,
    borderColor: "#ece4ff38",
    borderRadius: 30,
  },
  bar: {
    height: 6,
    borderRadius: 6,
    backgroundColor: "#ffffff20",
    overflow: "hidden",
  },
  button: {
    padding: 17,
    borderRadius: 21,
    alignItems: "center",
    backgroundColor: gold,
    borderTopWidth: 1,
    borderTopColor: "#fff1c8",
    boxShadow: "0 6px 20px rgba(11, 7, 29, 0.22)",
  },
  secondary: {
    backgroundColor: "#ffffff0e",
    borderWidth: 1,
    borderColor: "#ffffff25",
  },
});
const T = styles;
export function Button({
  label,
  run,
  soft = false,
}: {
  label: string;
  run: () => void;
  soft?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        H.selectionAsync().catch(() => {});
        run();
      }}
      style={({ pressed }) => [
        T.button,
        soft && T.secondary,
        pressed && { opacity: 0.76, transform: [{ scale: 0.98 }] },
      ]}
    >
      <Text
        style={{
          color: soft ? white : "#271839",
          fontWeight: "700",
          fontSize: 17,
          textAlign: "center",
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
