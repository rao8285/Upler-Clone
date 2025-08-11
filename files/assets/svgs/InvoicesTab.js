import * as React from "react"
import Svg, { Path } from "react-native-svg"
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={19}
    fill="none"
    {...props}
  >
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M16.667 18.5h-13a3.5 3.5 0 0 1-3.5-3.5V1.943C.167.876 1.223.199 2.152.521c.133.046.263.113.387.202l.175.125A2.51 2.51 0 0 0 5.626.843a3.52 3.52 0 0 1 4.082 0 2.51 2.51 0 0 0 2.912.005l.175-.125c.993-.71 2.372 0 2.372 1.22V9.5h3.5a.75.75 0 0 1 .75.75v5.5a2.75 2.75 0 0 1-2.75 2.75Zm-1.25-7.5v4.75a1.25 1.25 0 1 0 2.5 0V11h-2.5Zm-4.25-4.25a.75.75 0 0 0-.75-.75h-6a.75.75 0 1 0 0 1.5h6a.75.75 0 0 0 .75-.75Zm-1 3a.75.75 0 0 0-.75-.75h-5a.75.75 0 1 0 0 1.5h5a.75.75 0 0 0 .75-.75Zm.25 2.25a.75.75 0 0 1 0 1.5h-6a.75.75 0 1 1 0-1.5h6Z"
      clipRule="evenodd"
    />
  </Svg>
)
export { SvgComponent as InvoicesTab }
