import { Aladdin } from "./Aladdin";
import React from "react";
import Svg, {
  G,
  Path,
  Ellipse,
  Circle,
  Defs,
  LinearGradient,
  RadialGradient,
  Stop,
} from "react-native-svg";

type Props = {
  peter: boolean;
  size: number;
  blink?: number;
  grin?: boolean;
  look?: number;
  pose?: number;
};
function Eyes({
  peter,
  blink,
  grin,
  look,
}: {
  peter: boolean;
  blink: number;
  grin: boolean;
  look: number;
}) {
  return (
    <>
      {[0, 1].map((i) => {
        const x = peter ? (i ? 93 : 70) : i ? 89 : 70;
        const closed = blink >= 1 || (!peter && grin && !i);
        const brow = peter ? "#913b21" : "#1c1420";
        return (
          <G
            key={i}
            transform={
              "translate(" +
              x +
              " " +
              (peter ? 51 : 45) +
              ") scale(" +
              (i ? 0.77 : 1) +
              " " +
              (peter ? 1.35 : 1.14) +
              ")"
            }
          >
            <Path
              transform={grin && !i ? "translate(0 -3)" : undefined}
              fill={brow}
              d={
                i
                  ? "M-6 -8Q2 -17 9 -9Q5 -11 -3 -6Z"
                  : "M-10 -9Q-6 -16 5 -10L7 -7Q-5 -12 -10 -9"
              }
            />
            {closed ? (
              <Path
                d="M-7 0Q0 5 7 -1"
                stroke="#432426"
                strokeWidth="1.7"
                fill="none"
              />
            ) : (
              <G
                transform={`translate(0 ${blink * 1.7}) scale(1 ${1 - blink})`}
              >
                <Path
                  d={
                    peter
                      ? "M-6 3C-7 -8 3 -9 6 1Q4 6 -6 3"
                      : "M-6 1Q-1 -9 6 0Q4 6 -6 1"
                  }
                  fill="#fff4d5"
                />
                <Path
                  d={
                    peter
                      ? "M-7 3C-7 -9 4 -10 6 1Q1 -10 -7 3"
                      : "M-7 1Q-1 -10 6 0Q0 -6 -7 1"
                  }
                  fill="#45201d"
                />
                <G
                  transform={
                    grin
                      ? "translate(-1 0)"
                      : "translate(" + look + " " + -look * 0.85 + ")"
                  }
                >
                  <Ellipse
                    cx="2"
                    cy="0"
                    rx="2.9"
                    ry={peter ? 4 : 3.2}
                    fill={peter ? "#495760" : "#583025"}
                  />
                  <Ellipse
                    cx="2.4"
                    cy=".2"
                    rx="2"
                    ry={peter ? 3 : 2.5}
                    fill="#20141a"
                  />
                  <Circle cx="1" cy="-1.4" r=".88" fill="white" />
                </G>
              </G>
            )}
          </G>
        );
      })}
    </>
  );
}
export function Character({
  peter,
  size,
  blink = 0,
  grin = false,
  pose = 0,
  look = 0,
}: Props) {
  if (!peter) return <Aladdin {...{ size, blink, pose, look }} />;
  const skin = peter ? "#f7b76c" : "#d78b46";
  const shadow = peter ? "#ba5c34" : "#ac5930";
  const id = peter ? "panSkin" : "alSkin";
  const face = "url(#" + id + ")";
  const shade = (key: string) => "url(#" + id + key + ")";
  const colors = {
    hair: peter
      ? ["#ffbe55", "#d85b1b", "#802319"]
      : ["#645048", "#28222b", "#090916"],
    hat: peter
      ? ["#bed05a", "#50762b", "#20351e"]
      : ["#ff8745", "#bd2928", "#60162a"],
    fabric: peter
      ? ["#e8c452", "#899321", "#364720"]
      : ["#c091da", "#704495", "#32204d"],
    collar: ["#ffe78e", "#bbac30", "#697524"],
    body: ["#ffdb85", skin, shadow],
  };
  const eyes = <Eyes look={look} peter={peter} blink={blink} grin={grin} />;
  return (
    <Svg width={size} height={size} viewBox="0 0 145 145">
      <Defs>
        {Object.entries(colors).map(([key, c]) => (
          <LinearGradient
            key={key}
            id={id + key}
            x1={peter ? "100%" : "0%"}
            y1="0%"
            x2={peter ? "10%" : "90%"}
            y2="78%"
          >
            <Stop offset="0" stopColor={c[0]} />
            <Stop offset=".39" stopColor={c[1]} />
            <Stop offset="1" stopColor={c[2]} />
          </LinearGradient>
        ))}
        <RadialGradient id={id} cx={peter ? "78%" : "42%"} cy="40%" r="85%">
          <Stop offset="0" stopColor={peter ? "#ffe09b" : "#ffcf84"} />
          <Stop offset=".58" stopColor={skin} />
          <Stop offset="1" stopColor={shadow} />
        </RadialGradient>
      </Defs>
      <G>
        <G transform="translate(145 0) scale(-1 1)">
          <Path
            fill={shade("fabric")}
            stroke="#434921"
            d="M14 145Q4 94 41 80L55 71L91 87L126 109L115 110Q133 117 142 145Z"
          />
          <Path fill={shade("body")} d="M49 66L83 75L79 95L70 128L51 105Z" />
          <Path fill="#bd623e" d="M53 72L85 78L79 99Q62 92 53 72" />
          <Path
            fill={shade("collar")}
            stroke="#57601e"
            strokeWidth="1.2"
            d="M48 70Q47 89 69 128Q54 103 45 116Q33 115 42 79ZM78 97L70 128L91 104L97 118L100 92L87 84Z"
          />
          <G transform={"rotate(" + pose + " 59 82)"}>
            <Path
              fill={shade("hat")}
              stroke="#234027"
              d="M32 63C29 47 16 24 6 15Q22 19 41 11Q75 -4 99 23L72 42L45 68Z"
            />
            <Path
              fill="#cf3927"
              d="M35 32Q8 25 6 4Q20 5 26 15L21 14Q32 20 35 32"
            />
            <Path
              fill={face}
              stroke="#8e452c"
              d="M45 47L53 27L94 26L101 37Q97 48 100 54Q107 61 98 69Q94 76 90 84Q86 91 80 89Q60 82 53 66Q38 68 33 43L45 50Z"
            />
            <Path fill="#d1754f" d="M37 49L47 55L46 61Q41 58 37 49" />
            <Path
              fill={shade("hair")}
              stroke="#813317"
              d="M31 42Q37 43 40 36C57 20 84 7 100 19Q112 27 107 41L102 34Q102 40 96 41L97 33Q91 43 79 45Q84 36 78 28Q63 27 54 35Q47 43 53 60L45 56L42 46L38 50Z"
            />
            <Path fill="#f78631" d="M53 29Q81 10 98 21Q81 17 53 29" />
            <Path
              fill="#813918"
              opacity=".27"
              d="M52 45Q53 22 85 28L81 49Q77 26 56 39ZM54 64Q65 78 86 87Q76 91 54 64"
            />
            <Path
              fill="none"
              stroke="#ffe096"
              strokeWidth="1.1"
              d="M44 34Q77 9 97 19M53 12Q72 7 87 15"
            />
            {eyes}
            <Path
              d="M87 52Q92 57 94 57Q96 61 89 62L84 61"
              fill="none"
              stroke="#ad5938"
              strokeWidth="1.2"
            />
            <Path
              fill="#562129"
              d={
                grin
                  ? "M68 64Q80 69 96 65Q89 84 84 83Q77 83 68 64"
                  : "M69 65Q81 70 95 65Q90 77 85 77Q78 77 69 65"
              }
            />
            <Path fill="#ffefc6" d="M71 66Q83 70 94 66L91 69Q81 72 74 68Z" />
            <Path
              fill="#e58275"
              d={
                grin
                  ? "M79 79Q84 75 91 78Q87 83 79 79"
                  : "M80 74Q85 72 89 74Q86 78 80 74"
              }
            />
          </G>
        </G>
      </G>
    </Svg>
  );
}
