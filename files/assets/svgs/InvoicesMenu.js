import * as React from "react"
import Svg, { Path } from "react-native-svg"
import { memo } from "react"
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={18}
    fill="none"
    {...props}
  >
    <Path
      fill="#49454F"
      fillRule="evenodd"
      d="M16.54 17.806H3.92A3.398 3.398 0 0 1 .52 14.408V1.73C.521.695 1.546.038 2.448.351c.13.044.256.11.376.196l.17.121A2.437 2.437 0 0 0 5.82.663a3.417 3.417 0 0 1 3.963 0 2.437 2.437 0 0 0 2.827.005l.17-.121c.964-.69 2.303 0 2.303 1.184v7.337h3.398a.728.728 0 0 1 .728.728v5.34a2.67 2.67 0 0 1-2.67 2.67Zm-1.213-7.282v4.612a1.214 1.214 0 1 0 2.427 0v-4.612h-2.427ZM11.2 6.398a.728.728 0 0 0-.729-.728H4.647a.728.728 0 1 0 0 1.456h5.825a.728.728 0 0 0 .729-.728Zm-.971 2.913a.728.728 0 0 0-.728-.728H4.647a.728.728 0 1 0 0 1.456h4.855a.728.728 0 0 0 .728-.728Zm.242 2.184a.728.728 0 0 1 0 1.457H4.647a.728.728 0 1 1 0-1.457h5.825Z"
      clipRule="evenodd"
    />
  </Svg>
)
const Memo = memo(SvgComponent)
export { Memo as InvoicesMenu }
