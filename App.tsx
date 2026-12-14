import CardCamera from "./CardCamera";
import Svg, { Path, Circle } from "react-native-svg";
import React, { useEffect, useRef, useState } from "react";
import {
  AccessibilityInfo,
  Alert,
  Animated,
  AppState,
  Linking,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import * as H from "expo-haptics";
import songs from "./songs.json";

import { Button, styles as T, gold } from "./Controls";
function Star() {
  const scale = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled().then((reduced) => {
      if (active && !reduced) {
        scale.setValue(0.65);
        Animated.spring(scale, {
          toValue: 1,
          friction: 5,
          useNativeDriver: Platform.OS !== "web",
        }).start();
      }
    });
    return () => {
      active = false;
      scale.stopAnimation();
    };
  }, []);
  return (
    <Animated.View style={{ alignSelf: "center", transform: [{ scale }] }}>
      <Svg width={92} height={82} viewBox="0 0 100 90">
        <Path
          fill="#ffce76"
          d="M43 10Q50 -2 57 10L66 27L88 30Q100 32 91 43L76 58L79 77Q80 90 68 84L50 75L32 84Q20 90 21 77L24 58L9 43Q0 32 12 30L34 27Z"
        />
        <Path
          stroke="#311938"
          strokeWidth={4}
          strokeLinecap="round"
          fill="none"
          d="M36 42v5m28-5v5M44 53q6 8 12 0"
        />
        <Circle cx={29} cy={52} r={4} fill="#fc9167" />
        <Circle cx={71} cy={52} r={4} fill="#fc9167" />
      </Svg>
    </Animated.View>
  );
}
function Fox() {
  const bob = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence(
        [0, -7].reverse().map((toValue) =>
          Animated.timing(bob, {
            toValue,
            duration: 1900,
            useNativeDriver: Platform.OS !== "web",
          }),
        ),
      ),
    );
    let alive = true;
    function update(reduce: boolean) {
      if (alive) {
        if (reduce) loop.stop();
        else loop.start();
      }
    }
    AccessibilityInfo.isReduceMotionEnabled().then(update);
    const sub = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      update,
    );
    return () => {
      alive = false;
      sub.remove();
      loop.stop();
    };
  }, []);
  return (
    <Animated.Image
      accessible={false}
      resizeMode="contain"
      source={require("./assets/fox.png")}
      style={{ width: "100%", height: 195, transform: [{ translateY: bob }] }}
    />
  );
}
function Scanner({ pick }: { pick: (i: number) => void }) {
  const [error, setError] = useState("");
  const locked = useRef(false);
  return (
    <>
      <View
        style={{
          aspectRatio: 1,
          borderRadius: 32,
          overflow: "hidden",
          borderColor: gold,
          borderWidth: 2,
        }}
      >
        <CardCamera
          fail={setError}
          read={(data) => {
            if (locked.current) return;
            const id =
              /^https:\/\/open\.spotify\.com\/track\/([a-zA-Z0-9]{22})(?:[?#].*)?$/.exec(
                data.trim(),
              )?.[1];
            const i = songs.findIndex((t) => t.id === id);
            if (i < 0) {
              setError("Kortet finns inte i Disney-leken. Prova ett annat.");
              return;
            }
            locked.current = true;
            pick(i);
          }}
        />
      </View>
      <Text accessibilityLiveRegion="polite" style={T.copy}>
        {error || "Håll hela QR-koden innanför ramen."}
      </Text>
    </>
  );
}
const trackUrl = (id: string) => "https://open.spotify.com/track/" + id;
// iPadOS can report a desktop Mac user agent. Keep Android's working HTTPS links.
const iosWeb =
  Platform.OS === "web" &&
  typeof navigator !== "undefined" &&
  (/iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));
const webTrackLink = (id: string) =>
  iosWeb ? "spotify:track:" + id : trackUrl(id);

// Keep the round on this history entry if the browser opens Spotify in this tab.
function returningRound() {
  if (Platform.OS !== "web") return -1;
  return songs.findIndex(song => song.id === window.history.state?.quizTrack);
}

async function openTrack(id: string) {
  if (Platform.OS === "web") {
    try {
      if (!iosWeb) {
        window.history.replaceState({ ...window.history.state, quizTrack: id }, "");
      }
      window.location.assign(webTrackLink(id));
    } catch {
      /* use the link below */
    }
    return;
  }
  try {
    await Linking.openURL("spotify:track:" + id);
  } catch {
    try {
      await Linking.openURL(trackUrl(id));
    } catch {
      Alert.alert("Kunde inte öppna Spotify");
    }
  }
}
function Countdown({ finish }: { finish: (open: boolean) => void }) {
  const [left, setLeft] = useState(3);
  const pulse = useRef(new Animated.Value(0)).current;
  const ended = useRef(false);
  const done = useRef(finish);
  done.current = finish;
  function stop(open: boolean) {
    if (ended.current) return;
    ended.current = true;
    done.current(open);
  }
  useEffect(() => {
    let motion = false,
      live = true;
    AccessibilityInfo.isReduceMotionEnabled().then((v) => {
      motion = !v;
    });
    const sub = AppState.addEventListener("change", (s) => {
      if (s !== "active") stop(false);
    });
    const timers = [1, 2, 3].map((sec) =>
      setTimeout(() => {
        if (!live || ended.current) return;
        if (sec === 3) {
          stop(AppState.currentState === "active");
          return;
        }
        setLeft(3 - sec);
        H.selectionAsync().catch(() => {});
        if (motion) {
          pulse.setValue(1);
          Animated.timing(pulse, {
            toValue: 0,
            duration: 740,
            useNativeDriver: Platform.OS !== "web",
          }).start();
        }
      }, sec * 1000),
    );
    return () => {
      live = false;
      timers.forEach(clearTimeout);
      sub.remove();
      pulse.stopAnimation();
    };
  }, []);
  return (
    <Modal
      visible
      animationType="fade"
      onRequestClose={() => stop(false)}
      statusBarTranslucent
    >
      <LinearGradient
        colors={["#512977", "#30205b", "#100e25"]}
        style={{ flex: 1, justifyContent: "center", padding: 32, gap: 24 }}
      >
        {Array.from({ length: 24 }, (_, i) => (
          <Animated.Text
            key={i}
            style={{
              position: "absolute",
              left: (((i * 37) % 95) + "%") as any,
              top: (((i * 23) % 98) + "%") as any,
              color: gold,
              fontSize: 10 + (i % 4) * 5,
              opacity: pulse.interpolate({
                inputRange: [0, 1],
                outputRange: [0.22, 0.75],
              }),
              transform: [{ translateY: Animated.multiply(pulse, 18) }],
            }}
          >
            ✦
          </Animated.Text>
        ))}
        <Text style={T.tag}>✦ SPOTIFY ÖPPNAS OM ✦</Text>
        <Animated.View
          style={{
            alignSelf: "center",
            width: 172,
            height: 172,
            borderRadius: 86,
            borderWidth: 2,
            borderColor: gold,
            backgroundColor: "#ffffff0b",
            justifyContent: "center",
            transform: [
              { scale: Animated.add(1, Animated.multiply(pulse, 0.14)) },
            ],
          }}
        >
          <Text
            accessibilityLiveRegion="polite"
            style={[T.title, { fontSize: 94, color: gold }]}
          >
            {left}
          </Text>
        </Animated.View>
        <Text style={T.title}>Vänd på mobilen!</Text>
        <Text style={T.copy}>
          Lägg skärmen nedåt så att ingen ser titeln. Om Spotify inte öppnas,
          tryck på Spela i Spotify.
        </Text>
        <Button soft label="Avbryt" run={() => stop(false)} />
      </LinearGradient>
    </Modal>
  );
}
function Player({ index, scan }: { index: number; scan: () => void }) {
  const song = songs[index];
  const [answer, reveal] = useState(false);
  const [count, show] = useState(() => returningRound() !== index);
  useEffect(() => () => {
    if (Platform.OS === "web" && window.history.state?.quizTrack) {
      const { quizTrack, ...rest } = window.history.state;
      window.history.replaceState(rest, "");
    }
  }, []);
  return (
    <>
      <View style={T.panel}>
        <Text style={T.tag}>
          {answer ? song.movie.toUpperCase() : "✦   HEMLIG LÅT   ✦"}
        </Text>
        {answer ? (
          <>
            <Star />
            <Text style={[T.title, { fontSize: 62, color: gold }]}>
              {song.year}
            </Text>
            <Text style={[T.title, { fontSize: 25 }]}>{song.title}</Text>
            <Text style={T.copy}>{song.artist}</Text>
          </>
        ) : (
          <>
            <Text style={T.title}>Vilket år?</Text>
            <Text style={T.copy}>
              Gissa när filmen eller serien hade premiär.
            </Text>
          </>
        )}
        {!count &&
          (Platform.OS === "web" ? (
            <a
              href={webTrackLink(song.id)}
              target={iosWeb ? "_self" : "_blank"}
              rel="noopener noreferrer"
              style={{
                backgroundColor: gold,
                color: "#271839",
                padding: 16,
                borderRadius: 18,
                textAlign: "center",
                fontFamily: "sans-serif",
                fontWeight: 700,
                fontSize: 17,
                textDecoration: "none",
              }}
            >
              Spela i Spotify
            </a>
          ) : (
            <Button
              label="Spela i Spotify"
              run={() => void openTrack(song.id)}
            />
          ))}
        {count && (
          <Countdown
            finish={(open) => {
              show(false);
              if (open) void openTrack(song.id);
            }}
          />
        )}
      </View>
      {!answer && <Button label="Visa facit" run={() => reveal(true)} />}
      <Button label="Skanna nästa kort" run={scan} />
    </>
  );
}
export default function App() {
  const [index, setIndex] = useState(returningRound);
  return (
    <SafeAreaProvider>
      <LinearGradient
        colors={["#30235b", "#191634", "#100f23"]}
        style={{ flex: 1 }}
      >
        <StatusBar style="light" />
        <SafeAreaView style={{ flex: 1 }}>
          <View
            style={[
              T.row,
              {
                paddingHorizontal: 16,
                paddingTop: 8,
                paddingBottom: 8,
                minHeight: 68,
              },
            ]}
          >
            {index === -1 ? (
              <Text style={T.tag}>✦ DISNEYMAGI</Text>
            ) : (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Gå till startsidan"
                style={({ pressed }) => ({
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 9,
                  minHeight: 52,
                  paddingHorizontal: 19,
                  borderRadius: 18,
                  backgroundColor: pressed ? "#efb862" : gold,
                })}
                onPress={() => setIndex(-1)}
              >
                <Svg width={25} height={25} viewBox="0 0 24 24">
                  <Path
                    d="M2 11L12 2L22 11M5 9V21H10V14H14V21H19V9"
                    fill="none"
                    stroke="#271839"
                    strokeWidth={2.2}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                </Svg>
                <Text
                  style={{ fontWeight: "800", fontSize: 19, color: "#271839" }}
                >
                  Hem
                </Text>
              </Pressable>
            )}
          </View>
          <ScrollView key={index} contentContainerStyle={T.page}>
            {index === -1 ? (
              <>
                <Fox />
                <Text style={T.title}>Musikens magi</Text>
                <Text style={T.copy}>
                  Lyssna och gissa premiäråret tillsammans.
                </Text>
                <View style={T.panel}>
                  <Button label="Skanna ett kort" run={() => setIndex(-2)} />
                </View>
              </>
            ) : index === -2 ? (
              <>
                <Text style={T.title}>Skanna kortet</Text>
                <Scanner pick={setIndex} />
              </>
            ) : (
              <Player index={index} scan={() => setIndex(-2)} />
            )}
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>
    </SafeAreaProvider>
  );
}
