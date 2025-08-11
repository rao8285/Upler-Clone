import * as React from "react"
import Svg, { Path } from "react-native-svg"
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={16}
    fill="none"
    {...props}
  >
    <Path
      fill="#3D3C3F"
      d="M8 2.667A2.667 2.667 0 1 1 8 8a2.667 2.667 0 0 1 0-5.333ZM8 4a1.333 1.333 0 1 0 0 2.666A1.333 1.333 0 0 0 8 4Zm0 4.666c1.78 0 5.333.887 5.333 2.667v2H2.667v-2c0-1.78 3.553-2.667 5.333-2.667Zm0 1.267c-1.98 0-4.067.973-4.067 1.4v.733h8.134v-.733c0-.427-2.087-1.4-4.067-1.4Z"
    />
  </Svg>
)
export { SvgComponent as CompanyName }
