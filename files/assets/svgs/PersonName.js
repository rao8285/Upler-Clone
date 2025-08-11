import * as React from "react"
import Svg, { Path } from "react-native-svg"
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={14}
    height={12}
    fill="none"
    {...props}
  >
    <Path
      fill="#3D3C3F"
      d="M11 8H9.667v1.333H11m0-4H9.667v1.334H11m1.334 4H7V9.333h1.334V8H7V6.667h1.334V5.333H7V4h5.334M5.667 2.667H4.334V1.333h1.333m0 4H4.334V4h1.333m0 4H4.334V6.667h1.333m0 4H4.334V9.333h1.333M3 2.667H1.667V1.333H3m0 4H1.667V4H3m0 4H1.667V6.667H3m0 4H1.667V9.333H3m4-6.666V0H.333v12h13.334V2.667H7Z"
    />
  </Svg>
)
export { SvgComponent as PersonName }
