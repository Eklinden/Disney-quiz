import React from "react";
import Svg, {
  G,
  Path,
  Ellipse,
  Circle,
  ClipPath,
  Defs,
  LinearGradient,
  Stop,
} from "react-native-svg";

type Props = {
  size: number;
  blink: number;

  pose: number;
  look: number;
};

// Local coordinates follow the head. The far eye foreshortens on a turn.
function Eye({
  far,
  lid,
  look,
  smile,
}: {
  far: boolean;
  lid: number;
  look: number;
  smile: number;
}) {
  const clip = "lid" + React.useId().replace(/\W/g, "");
  const aperture = "M-9 0C-5 -6 3 -8 8 1Q1 8 -9 0";
  const x = far ? 110.5 + look * 1.4 : 85 + look * 5;
  const y = (far ? 48 : 49) - look * 1.2;
  const lift = far ? 0 : smile + 0.6 * look;
  return (
    <G
      transform={`translate(${x} ${y}) scale(${far ? 0.76 - 0.1 * look : 1} 1)`}
    >
      <Path
        transform={`translate(0 ${-lift})`}
        fill="#20141a"
        d={
          far
            ? "M-8 -8C-5 -12 3 -18 9 -10Q4 -13 -4 -6Q-7 -4 -8 -8"
            : "M-12 -7Q-8 -15 4 -10Q9 -8 7 -6Q6 -5 1 -7Q-7 -11 -12 -7"
        }
      />
      {lid > 0.94 ? (
        <Path fill="#42201d" d="M-10 0Q-2 4 8 -1Q2 7 -7 2L-10 3Z" />
      ) : (
        <G transform={`translate(0 ${lid * 2}) scale(1 ${1 - lid})`}>
          <Defs>
            <ClipPath id={clip}>
              <Path d={aperture} />
            </ClipPath>
          </Defs>
          <Path fill="#fff3d4" d={aperture} />
          <G clipPath={"url(#" + clip + ")"}>
            <G
              transform={`translate(${(far ? 1.8 : 2.2) + look * 1.1 - smile * 2} ${-0.9 * look})`}
            >
              <Ellipse rx="4.25" ry="4.8" fill="#773c24" />
              <Ellipse cy="-.45" rx="3.1" ry="3.8" fill="#22141b" />
              <Circle cx="-1.3" cy="-2" r="1.1" fill="#fff9eb" />
            </G>
          </G>
          <Path
            fill="#301921"
            d="M-11 -1L-9 -1C-5 -8 4 -8 8 1C3 -5 -4 -5 -8 .8L-11 -1"
          />
          <Path fill="#9c5133" d="M-6 3Q0 6 6 2Q1 7 -6 3" />
        </G>
      )}
    </G>
  );
}

export function Aladdin({ size, blink, pose, look }: Props) {
  const id = "al" + React.useId().replace(/\W/g, "");
  const skin = "url(#" + id + ")";
  // The head leads the grin and the eyelid closes at the peak of the nod.
  const smile = Math.min(1, Math.max(0, (pose + look * 5) / 8));
  const wink = Math.min(1, Math.max(0, (smile - 0.25) * 2));
  const turn = look * 3 - Math.max(0, pose) * 0.33;
  return (
    <Svg width={size} height={size} viewBox="0 0 160 160">
      <Defs>
        <LinearGradient id={id} x1="0%" y1="68%" x2="95%" y2="22%">
          <Stop offset="0" stopColor="#d68149" />
          <Stop offset=".54" stopColor="#eaa062" />
          <Stop offset="1" stopColor="#ffca82" />
        </LinearGradient>
      </Defs>
      <G strokeLinejoin="round" strokeLinecap="round">
        <Path
          fill={skin}
          stroke="#743220"
          d="M-4 153Q13 136 21 118Q29 104 50 101Q68 94 71 87L72 61L102 72Q97 86 103 91Q126 95 137 108L165 134L156 155L127 131L128 162H-4Z"
        />
        <Path
          fill="#b45a38"
          d="M72 66L101 77L100 94Q84 88 72 72M0 152Q21 145 41 125L38 162H0M120 111L141 141L126 132L125 156Z"
        />
        <Path
          d="M67 99Q77 97 89 102M94 102Q99 99 104 101M66 141Q88 145 96 138"
          stroke="#ae603b"
          fill="none"
          strokeWidth="1.2"
        />
        <Path
          fill="#734790"
          stroke="#371d4e"
          strokeWidth="1.3"
          d="M37 163Q44 125 36 107Q51 99 72 88Q58 108 60 162ZM101 90Q115 103 115 162H138Q135 128 119 98Z"
        />
        <Path
          fill="#46285f"
          d="M37 107Q51 122 44 160H37Q44 124 37 107M101 90Q122 113 123 161H115Q116 108 101 90"
        />
        <Path
          stroke="#ffd28c"
          strokeWidth="1.6"
          d="M1 146Q11 135 22 117Q27 109 36 107M40 104L66 91"
          fill="none"
        />
        <G transform={`rotate(${pose - 4} 85 81)`}>
          <Path
            fill="#151423"
            d="M70 84Q53 88 44 77L50 78Q33 69 44 42L67 25L118 23Q139 36 118 58L104 78L106 84Q93 80 82 66L72 69Z"
          />
          <Path
            fill={skin}
            stroke="#683328"
            strokeWidth="1.2"
            d="M66 46L74 28Q93 21 110 24Q123 30 119 49L117 59Q118 65 113 72L106 84Q102 90 96 89Q88 89 78 79L68 62Q59 64 56 52Q55 43 61 44Z"
          />
          <Path
            fill="#bb623d"
            d="M60 49Q65 47 66 58L62 55L63 52ZM68 61Q80 80 98 88Q85 90 77 78Z"
          />
          <Path
            fill="#b35b37"
            opacity=".58"
            d="M64 44L71 28L109 23L119 39L108 29Q94 39 74 37L70 53Z"
          />
          <Path
            fill="#af2029"
            stroke="#591626"
            d="M54 31L55 13Q69 6 84 14L84 23Z"
          />
          <Path fill="#f35a37" d="M55 14Q65 7 82 14Q68 12 55 18Z" />
          <Path
            fill="#11111e"
            d="M51 70C34 58 34 39 49 29Q51 24 61 21Q71 13 83 16C99 2 127 4 121 23Q140 34 119 51Q122 36 111 26Q103 33 91 35L97 28Q89 35 80 35L83 31Q77 35 72 34L68 55L63 45Q54 41 56 54Q57 63 65 67Q57 67 52 61Z"
          />
          <Path
            fill="#393646"
            d="M45 45Q49 29 73 21Q56 30 45 45M69 31Q80 15 96 13Q84 16 77 28ZM86 30Q95 13 111 12Q100 15 94 27ZM118 25Q130 31 125 40Q126 34 118 25"
          />
          <Path
            fill="none"
            stroke="#f4b770"
            strokeWidth="1.25"
            d="M39 48Q40 35 53 27M55 22L55 14Q62 10 69 11M84 16Q99 6 111 10"
          />
          <Eye
            far={false}
            lid={Math.max(wink, blink)}
            look={look}
            smile={smile}
          />
          <Eye far lid={blink} look={look} smile={smile} />
          <G transform={`translate(${turn} ${-look})`}>
            <Path
              fill="#c57546"
              d="M99 48Q101 54 105 59L100 63L95 61L101 59Z"
            />
            <Path
              fill="none"
              stroke="#7b3928"
              strokeWidth="1.2"
              d="M101 54Q103 57 105 59Q104 62 100 62L97 61"
            />
            <Path
              fill="#6c2926"
              d={`M${83 - 3 * smile} ${64 - smile} Q94 ${69 + smile} ${108 + 3 * smile} ${65 - smile} Q99 ${79 + 7 * smile} ${83 - 3 * smile} ${64 - smile}`}
            />
            <Path
              fill="#fff2d6"
              d={`M${85 - 3 * smile} ${65 - smile} Q96 ${69 + smile} ${107 + 3 * smile} ${66 - smile} Q98 ${74 + 4 * smile} ${85 - 3 * smile} ${65 - smile}`}
            />
            <Path
              stroke="#ac5835"
              strokeWidth="1.2"
              fill="none"
              d="M81 66Q81 63 84 63M94 76Q97 75 101 76"
            />
          </G>
        </G>
      </G>
    </Svg>
  );
}
