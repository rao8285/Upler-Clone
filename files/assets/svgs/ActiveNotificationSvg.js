import * as React from "react"
import Svg, { Rect, Path } from "react-native-svg"
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={40}
    height={40}
    fill="none"
    {...props}
  >
    <Rect width={40} height={40} fill="#BED3EE" rx={20} />
    <Path
      fill="#154D8F"
      d="M18 29h4c0 1.1-.9 2-2 2s-2-.9-2-2Zm11-2v1H11v-1l2-2v-6c0-3.1 2-5.8 5-6.7V12c0-1.1.9-2 2-2s2 .9 2 2v.3c3 .9 5 3.6 5 6.7v6l2 2Zm-4-8c0-2.8-2.2-5-5-5s-5 2.2-5 5v7h10v-7Z"
    />
  </Svg>
)
export { SvgComponent as ActiveNotificationSvg }
