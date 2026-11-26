import { StyleSheet } from "react-native";
import Svg, { Path } from "react-native-svg";
export default function BackgroundDesign() {
  return (
    <Svg
      style={StyleSheet.absoluteFill}
      width="100%"
      height="100%"
      viewBox="0 0 1024 1536"
      preserveAspectRatio="none"
    >
      <Path
        d="M0 0H340C350 110 260 150 190 220C130 280 70 305 0 290Z"
        fill="#E6F0E9"
      />
      <Path
        d="M0 1228C80 1250 115 1335 145 1425C170 1485 220 1520 320 1536H0Z"
        fill="#FCE8A0"
      />
      <Path
        d="M0 1368C85 1380 125 1445 155 1536"
        stroke="#2E9B5B"
        strokeWidth={2}
        fill="none"
      />
      <Path
        d="M1024 1105C990 1180 965 1300 935 1400C905 1475 825 1505 700 1536H1024Z"
        fill="#E3F1E3"
      />
      <Path
        d="M1024 1310C960 1335 925 1425 885 1485C855 1525 790 1536 730 1536H1024Z"
        fill="#6DB57C"
      />
    </Svg>
  );
}
