import * as React from "react"
import { Path, Svg } from "react-native-svg"
const SvgComponent = (props) => (
    <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={17}
    height={12}
    fill="none"
    {...props}
    >
        <Path
           fill="#000"
           d="M16.28 4.8H.92C.258 4.8.2 5.336.2 6c0 .664.058 1.2.72 1.2h15.36c.662 0 .72-.536.72-1.2 0-.664-.058-1.2-.72-1.2Zm0 4.8H.92c-.662 0-.72.536-.72 1.2 0 .664.058 1.2.72 1.2h15.36c.662 0 .72-.536.72-1.2 0-.664-.058-1.2-.72-1.2ZM.92 2.4h15.36c.662 0 .72-.536.72-1.2 0-.664-.058-1.2-.72-1.2H.92C.258 0 .2.536.2 1.2c0 .664.058 1.2.72 1.2Z"
         />
    </Svg>
)

export { SvgComponent as MenuTab }


