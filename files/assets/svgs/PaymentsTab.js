import * as React from "react"
import Svg, { Path } from "react-native-svg"
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={23}
    height={22}
    fill="none"
    {...props}
  >
    <Path
      fill="#000"
      fillRule="evenodd"
      d="M.8 11c0-6.075 4.925-11 11-11s11 4.925 11 11-4.925 11-11 11-11-4.925-11-11Zm8 0c0-.17.01-.336.03-.5h2.97a1 1 0 0 0 0-2H9.677A3.994 3.994 0 0 1 12.8 7c.902 0 1.73.297 2.4.8a1 1 0 0 0 1.2-1.6 6.001 6.001 0 0 0-9.057 2.3H6.8a1 1 0 0 0 0 2h.02a6.082 6.082 0 0 0 0 1H6.8a1 1 0 0 0 0 2h.544a6.001 6.001 0 0 0 9.057 2.3 1 1 0 1 0-1.201-1.6c-.67.503-1.498.8-2.4.8a3.993 3.993 0 0 1-3.123-1.5H11.8a1 1 0 0 0 0-2H8.83a4.042 4.042 0 0 1-.03-.5Z"
      clipRule="evenodd"
    />
  </Svg>
)
export {SvgComponent as PaymentsTab}
