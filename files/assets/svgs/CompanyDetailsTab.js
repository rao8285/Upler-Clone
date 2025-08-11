import * as React from "react"
import Svg, { Path } from "react-native-svg"
const SvgComponent = (props) => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        width={props.w ? props.w : 24}
        height={props.h ? props.h : 24}
        fill="none"
        {...props}
    >
        <Path
            fill={props.color ? props.color : "#49454F"}
            fillRule="evenodd"
            d="M13 3a2 2 0 0 1 1.995 1.85L15 5v14h1V9.5a.5.5 0 0 1 .41-.492L16.5 9H18a2 2 0 0 1 1.995 1.85L20 11v8h1a1 1 0 0 1 .117 1.993L21 21H3a1 1 0 0 1-.117-1.993L3 19h1V5a2 2 0 0 1 1.85-1.995L6 3h7Zm-2 12H8v2h3v-2Zm0-4H8v2h3v-2Zm0-4H8v2h3V7Z"
            clipRule="evenodd"
        />
    </Svg>
)
export { SvgComponent as CompanyDetailsTab }
