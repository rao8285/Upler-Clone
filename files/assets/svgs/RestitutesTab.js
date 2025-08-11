import * as React from "react"
import Svg, { Path } from "react-native-svg"
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={19}
    height={22}
    fill="none"
    {...props}
  >
    <Path
      fill={props.color}
      d="M9.633 7.93 7.213 5.5h5.62V9h1.5V4h-7.12l2.42-2.43L8.573.5l-4.24 4.25L8.573 9l1.06-1.07Zm-.3 5.07a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-9-3v12h18V10m-2 8a2 2 0 0 0-2 2h-10a2 2 0 0 0-2-2v-4a2 2 0 0 0 2-2h10a2 2 0 0 0 2 2v4Z"
    />
  </Svg>
)
export { SvgComponent as RestitutesTab }
