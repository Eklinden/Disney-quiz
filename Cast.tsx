import { Character } from "./Character";
import React, { useState, useEffect, useRef, useId } from "react";
import {
  Platform,
  Pressable,
  Easing,
  AccessibilityInfo,
  Animated,
  View,
  useWindowDimensions,
} from "react-native";
import Svg, { Image, Defs, ClipPath, Path } from "react-native-svg";

const sheet = require("./assets/portraits.png");
const simba = require("./assets/simba.png");
const friends = require("./assets/friends.png");

// Coordinates stay in the original stills so the contours scale with the layout.
type Cutout = [source: number, box: string, outline: string];
const cast: Record<string, Cutout> = {
  Lejonkungen: [
    simba,
    "6 4 206 222",
    "M110 67C72 79 65 -9 117 18L125 23Q154 2 181 27L188 29C210 16 215 61 193 72L185 91Q180 98 165 97Q182 125 171 150L170 217Q158 229 142 224L135 187L109 198L114 219L65 219L71 179L65 192L49 201L35 193L45 179L57 152L64 142Q71 134 99 118L114 91Z",
  ],
  "Timon & Pumbaa": [
    friends,
    "41 0 166 130",
    "M44 83L65 58Q82 0 110 5Q126 -3 130 9L143 33L137 35L143 56L155 58L166 75L173 74L161 81L184 99L203 105L194 128H46Z",
  ],
  Mulan: [
    sheet,
    "0 134 166 138",
    "M1 232L27 207L30 198L48 197L59 190L52 142Q82 127 90 148L95 167L90 190L102 200L135 210L133 220L165 270Q80 252 1 270Z",
  ],
  Tarzan: [
    sheet,
    "280 134 122 138",
    "M282 210Q286 174 312 179L322 166L341 159L373 135L383 154L395 171L394 176L400 190L382 189L375 201Q397 207 391 239L398 271H382L369 250L341 265L340 271H294L291 255L310 232L308 216L300 224L298 201Z",
  ],
  Herkules: [
    sheet,
    "0 273 120 134",
    "M7 406Q0 383 16 366L33 330L29 326L41 291L41 282L56 274H97L102 293L91 295L78 334L75 335L77 352L115 383L119 405Z",
  ],
  Trassel: [
    sheet,
    "280 273 95 135",
    "M281 397L294 343L315 324L312 297L326 274H346L359 287L346 322L362 326L373 407H281Z",
  ],
  "Ringaren i Notre Dame": [
    sheet,
    "280 414 92 116",
    "M281 415L320 425L346 427L361 444L366 462L355 473L371 500L342 527H281Z",
  ],
};

function Figure({
  name,
  size,
  blink = false,
}: {
  name: string;
  size: number;
  blink?: boolean;
}) {
  const id = "mask" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const [source, box, d] = cast[name];
  const [width, height] =
    source === sheet ? [556, 541] : source === simba ? [239, 265] : [238, 132];
  return (
    <Svg
      width={size}
      height={size}
      viewBox={box}
      preserveAspectRatio="xMidYMax meet"
    >
      <Defs>
        <ClipPath id={id}>
          <Path d={d} />
        </ClipPath>
      </Defs>
      <Image
        href={source}
        width={width}
        height={height}
        clipPath={`url(#${id})`}
      />
      {blink && (
        <>
          <Path
            fill="#d4882d"
            d="M125 44Q128 12 151 32L153 47ZM176 46Q178 25 187 38L189 49Z"
          />
          <Path
            d="M129 39Q139 48 150 41M178 42Q183 48 188 44"
            stroke="#4a201c"
            strokeWidth="2.5"
            fill="none"
          />
        </>
      )}
    </Svg>
  );
}

function Actor({
  cue,
  onSimba,
  index,
  size,
  moving,
  turn,
  unit,
}: {
  cue: number;
  onSimba: () => void;
  index: number;
  size: number;
  moving: boolean;
  turn: Animated.Value;
  unit: number;
}) {
  const lion = index === 2,
    peter = index === 1;
  const [blink, setBlink] = useState(0);
  const [reacting, react] = useState(false);
  const breath = useRef(new Animated.Value(0)).current;
  const tail = useRef(new Animated.Value(0)).current;
  const tap = useRef(new Animated.Value(0)).current;
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => {
    let next: ReturnType<typeof setTimeout>;
    function schedule() {
      next = setTimeout(
        () => {
          // Close quickly, hold briefly, then ease the lid back up.
          const lids = [0.35, 0.78, 1, 1, 0.7, 0.35, 0.12, 0];
          function frame(i: number) {
            setBlink(lids[i]);
            if (i + 1 < lids.length) next = setTimeout(() => frame(i + 1), 24);
            else schedule();
          }
          frame(0);
        },
        2200 + Math.random() * 3700,
      );
    }
    function sway(value: Animated.Value, duration: number) {
      return Animated.loop(
        Animated.sequence(
          [1, 0].map((toValue) =>
            Animated.timing(value, {
              toValue,
              duration,
              easing: Easing.inOut(Easing.sin),
              useNativeDriver: false,
            }),
          ),
        ),
      );
    }
    const idle = sway(breath, 2100 + index * 270);
    const swish = sway(tail, 1680);
    if (moving) {
      schedule();
      idle.start();
      if (lion) swish.start();
    } else {
      setBlink(0);
      react(false);
      breath.setValue(0);
      tail.setValue(0);
      tap.setValue(0);
    }
    return () => {
      clearTimeout(next);
      clearTimeout(timer.current);
      idle.stop();
      swish.stop();
      tap.stopAnimation();
    };
  }, [moving, breath, tail, tap, index, lion]);
  const [pose, setPose] = useState(0);
  useEffect(() => {
    if (lion || !moving) {
      setPose(0);
      return;
    }
    const listener = tap.addListener(({ value }) =>
      setPose(Math.round(value * (peter ? -9 : 8) * 10) / 10),
    );
    return () => tap.removeListener(listener);
  }, [tap, peter, lion, moving]);
  const [look, setLook] = useState(0);
  useEffect(() => {
    if (!cue || lion || !moving) {
      setLook(0);
      return;
    }
    const glance = new Animated.Value(0);
    const listener = glance.addListener(({ value }) =>
      setLook(Math.round(value * 20) / 20),
    );
    const sequence = Animated.sequence([
      Animated.delay(peter ? 110 : 220),
      Animated.timing(glance, {
        toValue: 1,
        duration: 210,
        useNativeDriver: false,
      }),
      Animated.delay(peter ? 550 : 430),
      Animated.timing(glance, {
        toValue: 0,
        duration: 390,
        useNativeDriver: false,
      }),
    ]);
    sequence.start();
    return () => {
      sequence.stop();
      glance.removeListener(listener);
    };
  }, [cue, moving, peter, lion]);
  function greet() {
    if (lion && moving) onSimba();
    clearTimeout(timer.current);
    react(true);
    timer.current = setTimeout(() => react(false), peter ? 550 : 450);
    if (!moving) return;
    tap.setValue(0);
    Animated.sequence([
      Animated.timing(tap, {
        toValue: 1,
        duration: peter ? 220 : lion ? 260 : 320,
        useNativeDriver: false,
      }),
      Animated.spring(tap, {
        toValue: 0,
        damping: 10,
        stiffness: 110,
        useNativeDriver: false,
      }),
    ]).start();
  }
  const response = Animated.add(
    Animated.multiply(breath, peter ? -5 : -1.6),
    Animated.multiply(tap, peter ? -13 : lion ? -5 : 5),
  );
  return (
    <Animated.View
      pointerEvents="box-none"
      style={{
        position: "absolute",
        ...(lion
          ? { alignSelf: "center" }
          : peter
            ? { right: -19 * unit }
            : { left: -9 * unit }),
        bottom: -(lion ? 24 : peter ? 32 : 20) * unit,
        transform: [
          { perspective: 700 },
          { translateX: Animated.multiply(turn, (lion ? 10 : -4) * unit) },
          { translateY: Animated.multiply(response, unit) },
          {
            rotateY: turn.interpolate({
              inputRange: [-1, 1],
              outputRange: ["-7deg", "7deg"],
            }),
          },
          {
            rotate: tap.interpolate({
              inputRange: [0, 1],
              outputRange: ["0deg", index === 0 ? "-3deg" : "-4deg"],
            }),
          },
          {
            scale: Animated.add(
              1,
              Animated.add(
                Animated.multiply(breath, 0.012),
                Animated.multiply(tap, lion ? 0.07 : 0.02),
              ),
            ),
          },
        ],
      }}
    >
      {lion && (
        <Animated.View
          pointerEvents="none"
          style={{
            position: "absolute",
            width: size,
            height: size,
            transformOrigin: "31% 65%",
            transform: [
              {
                rotate: Animated.add(
                  tail,
                  Animated.multiply(tap, 1.3),
                ).interpolate({
                  inputRange: [0, 1],
                  outputRange: ["-9deg", "9deg"],
                }),
              },
            ],
          }}
        >
          <Svg width={size} height={size} viewBox="6 4 206 222">
            <Path
              d="M75 143C26 174 19 88 50 91"
              stroke="#ad5724"
              strokeWidth="7"
              fill="none"
            />
            <Path
              d="M75 142C26 173 19 87 50 90"
              stroke="#efac49"
              strokeWidth="4"
              fill="none"
            />
            <Path
              d="M43 92Q49 80 61 87Q68 92 75 84Q70 98 43 92"
              fill="#984622"
            />
          </Svg>
        </Animated.View>
      )}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={
          "Hälsa på " + (lion ? "Simba" : peter ? "Peter Pan" : "Aladdin")
        }
        onPress={greet}
        style={{
          width: lion ? size * 0.67 : size,
          marginLeft: lion ? size * 0.25 : 0,
          height: size,
        }}
      >
        {" "}
        {lion ? (
          <View
            pointerEvents="none"
            style={{ marginLeft: -size * 0.25, width: size }}
          >
            <Figure
              name="Lejonkungen"
              size={size}
              blink={blink >= 0.7 || reacting}
            />
          </View>
        ) : (
          <Character
            peter={peter}
            size={size}
            pose={pose - look * (peter ? 6 : 5)}
            look={look}
            blink={!moving && reacting && !peter ? 1 : reacting ? 0 : blink}
            grin={reacting}
          />
        )}{" "}
      </Pressable>
    </Animated.View>
  );
}

export function Cast() {
  const { width, height } = useWindowDimensions();
  const unit = Math.min(width / 360, Math.max(168, height - 328) / 208);
  const turn = useRef(new Animated.Value(0)).current;

  const [cue, signal] = useState(0);
  const [moving, move] = useState(false);
  useEffect(() => {
    let active = true;
    function update(reduced: boolean) {
      if (!active) return;
      move(!reduced);
      if (reduced) turn.setValue(0);
    }
    AccessibilityInfo.isReduceMotionEnabled().then(update);
    const sub = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      update,
    );
    return () => {
      active = false;
      sub.remove();
      turn.stopAnimation();
    };
  }, [turn]);
  function aim(value: number) {
    if (moving)
      Animated.spring(turn, {
        toValue: Math.max(-1, Math.min(1, value)),
        useNativeDriver: false,
        damping: 20,
        stiffness: 150,
      }).start();
  }
  return (
    <View
      style={{
        width: "100%",
        // Prevent browser focus from scrolling the cropped artwork inside its frame.
        overflow: Platform.OS === "web" ? ("clip" as "hidden") : "hidden",
        height: 184 * unit,
        alignSelf: "center",
      }}
      onPointerMove={(e) =>
        aim((e.nativeEvent.clientX - width / 2) / (width / 2))
      }
      onPointerLeave={() => aim(0)}
      onPointerUp={() => aim(0)}
      onPointerDown={(e) =>
        aim((e.nativeEvent.clientX - width / 2) / (width / 2))
      }
    >
      <View pointerEvents="box-none" style={{ flex: 1 }}>
        {[150, 161, 189].map((size, index) => (
          <Actor
            key={index}
            index={index}
            cue={cue}
            onSimba={() => signal((previous) => previous + 1)}
            size={size * unit}
            moving={moving}
            turn={turn}
            unit={unit}
          />
        ))}
      </View>
    </View>
  );
}
export function MoviePortrait({
  movie,
  fallback,
}: {
  movie: string;
  fallback: React.ReactNode;
}) {
  if (movie === "Aladdin" || movie === "Peter Pan")
    return (
      <View style={{ alignSelf: "center" }}>
        <Character peter={movie === "Peter Pan"} size={110} />
      </View>
    );
  return cast[movie] ? (
    <View style={{ alignSelf: "center" }}>
      <Figure
        name={movie === "Lejonkungen" ? "Timon & Pumbaa" : movie}
        size={110}
      />
    </View>
  ) : (
    fallback
  );
}
