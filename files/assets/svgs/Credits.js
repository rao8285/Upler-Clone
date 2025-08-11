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
      fillRule="evenodd"
      d="M.667 8a7.333 7.333 0 1 1 14.667 0A7.333 7.333 0 0 1 .667 8ZM6 8c0-.114.007-.224.02-.333H8a.667.667 0 1 0 0-1.334H6.585a2.662 2.662 0 0 1 2.082-1 2.65 2.65 0 0 1 1.6.534.667.667 0 1 0 .8-1.067 4 4 0 0 0-6.038 1.533h-.362a.667.667 0 0 0 0 1.333h.013a4.055 4.055 0 0 0 0 .667h-.013a.667.667 0 0 0 0 1.333h.362a4 4 0 0 0 6.038 1.534.667.667 0 1 0-.8-1.067 2.65 2.65 0 0 1-1.6.534 2.66 2.66 0 0 1-2.082-1H8a.667.667 0 1 0 0-1.334H6.02A2.694 2.694 0 0 1 6 8Z"
      clipRule="evenodd"
    />
  </Svg>
)
export { SvgComponent as Credits }
