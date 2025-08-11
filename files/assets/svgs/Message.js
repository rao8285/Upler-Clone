import * as React from "react"
import { Path, Svg } from "react-native-svg"
const SvgComponent = (props) => (
    <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={16}
    fill="none"
    {...props}
    >
        <Path
          fill="#3D3C3F"
          d="m18 4-8 5-8-5V2l8 5 8-5m0-2H2C.89 0 0 .89 0 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Z"
        />
    </Svg>
)
export { SvgComponent as Message }

