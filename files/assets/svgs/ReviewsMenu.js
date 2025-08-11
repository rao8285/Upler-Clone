import * as React from "react"
import Svg, { Path } from "react-native-svg"
import { memo } from "react"
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={21}
    fill="none"
    {...props}
  >
    <Path
      fill="#49454F"
      d="M17.767.874H2.233A1.947 1.947 0 0 0 .291 2.816V20.29l3.884-3.883h13.592a1.947 1.947 0 0 0 1.942-1.942V2.816A1.947 1.947 0 0 0 17.767.874Zm-6.243 9.291L10 13.495l-1.524-3.33-3.33-1.524 3.33-1.524L10 3.787l1.524 3.33 3.33 1.524-3.33 1.524Z"
    />
  </Svg>
)
const Memo = memo(SvgComponent)
export { Memo as ReviewsMenu }
