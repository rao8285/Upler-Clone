import * as React from "react"
import Svg, { Path } from "react-native-svg"
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={20}
    fill="none"
    {...props}
  >
    <Path
      fill="#3D3C3F"
      d="M17 4H7a5 5 0 0 0-5 5v11h18a2 2 0 0 0 2-2V9a5 5 0 0 0-5-5Zm-7 14H4V9a3 3 0 1 1 6 0v9Zm9-3h-2v-2h-4v-2h6v4ZM9 11H5V9h4v2Z"
    />
  </Svg>
)
export { SvgComponent as MailBox }
