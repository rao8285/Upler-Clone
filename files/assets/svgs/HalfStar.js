import * as React from "react"
import Svg, { Path, Defs, LinearGradient, Stop } from "react-native-svg"
const SvgComponent = (props) => (
    <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={15}
    fill="none"
    {...props}>
    <Path
      fill="url(#a)"
      d="m8 0 2.586 4.44 5.022 1.088-3.423 3.832.517 5.112L8 12.4l-4.702 2.072.517-5.112L.392 5.528 5.414 4.44 8 0Z"
    />
    <Defs>
      <LinearGradient
        id="a"
        x1={0.5}
        x2={12.5}
        y1={4.5}
        y2={4.5}
        gradientUnits="userSpaceOnUse">
        <Stop offset={0.394} stopColor="#E69B17" />
        <Stop offset={0.790} stopColor="#C1C1C1" />
      </LinearGradient>
    </Defs>
  </Svg>
)
export { SvgComponent as HalfStar }