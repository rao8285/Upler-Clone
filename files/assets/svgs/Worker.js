import * as React from "react"
import Svg, { Path } from "react-native-svg"
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={25}
    height={24}
    fill="none"
    {...props}
  >
    <Path
      fill={props.color ? props.color : "#49454F"}
      d="M12.333 15c-4.42 0-8 1.79-8 4v2h16v-2c0-2.21-3.58-4-8-4Zm-4-6a4 4 0 1 0 8 0m-4.5-7c-.3 0-.5.21-.5.5v3h-1V3s-2.25.86-2.25 3.75c0 0-.75.14-.75 1.25h10c-.05-1.11-.75-1.25-.75-1.25 0-2.89-2.25-3.75-2.25-3.75v2.5h-1v-3c0-.29-.19-.5-.5-.5h-1Z"
    />
  </Svg>
)
export { SvgComponent as Worker }
