import * as React from "react"
import Svg, { Path } from "react-native-svg"
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={21}
    height={21}
    fill="none"
    {...props}
  >
    <Path
      stroke="#000"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12 20 1M9 12l3.5 7a.55.55 0 0 0 1 0L20 1M9 12 2 8.5a.55.55 0 0 1 0-1L20 1"
    />
  </Svg>
)
export { SvgComponent as SendButton }
