import React from "react";
import { StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Defs, RadialGradient, Ellipse, Stop } from "react-native-svg";

// Keep the light field behind the content, including the live camera preview.
export function Backdrop({ home = false }: { home?: boolean }) {
  const prefix = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const lights = [
    { x: 23, y: 0, w: 75, h: 59, color: "#8175ed", opacity: 0.34 },
    { x: 94, y: 39, w: 65, h: 54, color: "#995ab0", opacity: 0.19 },
    {
      x: 50,
      y: home ? 101 : 86,
      w: 83,
      h: home ? 43 : 53,
      color: "#ffac68",
      opacity: home ? 0.48 : 0.17,
    },
  ];
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <LinearGradient
        style={StyleSheet.absoluteFill}
        colors={["#252047", "#171736", "#181630", home ? "#492846" : "#231d3d"]}
        locations={[0, 0.42, 0.66, 1]}
      />
      <Svg
        style={StyleSheet.absoluteFill}
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {lights.map(({ x, y, w, h, color, opacity }, i) => {
          const id = "light" + prefix + i;
          return (
            <React.Fragment key={id}>
              <Defs>
                <RadialGradient id={id} cx="50%" cy="50%" r="50%">
                  <Stop offset="0" stopColor={color} stopOpacity={opacity} />
                  <Stop
                    offset=".54"
                    stopColor={color}
                    stopOpacity={opacity * 0.43}
                  />
                  <Stop offset="1" stopColor={color} stopOpacity="0" />
                </RadialGradient>
              </Defs>
              <Ellipse cx={x} cy={y} rx={w} ry={h} fill={"url(#" + id + ")"} />
            </React.Fragment>
          );
        })}
      </Svg>
    </View>
  );
}
