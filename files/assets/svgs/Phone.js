import * as React from "react"
import { Path, Svg } from "react-native-svg"
const SvgComponent = (props) => (
    <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={18}
    height={18}
    fill="none"
    {...props}
    >
        <Path
          fill="#3D3C3F"
          d="m18 12.46-5.27-.61-2.52 2.52a15.045 15.045 0 0 1-6.59-6.59l2.53-2.53L5.54 0H.03C-.55 10.18 7.82 18.55 18 17.97v-5.51Z"
         />
    </Svg>
)
export { SvgComponent as Phone }

