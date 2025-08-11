import * as React from "react"
import { Path, Svg } from "react-native-svg"
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={12}
    height={15}
    fill="none"
    {...props}
  >
    <Path
      fill="#3D3C3F"
      d="m6.2 4.953-1.613-1.62h3.746v2.334h1V2.333H4.587L6.2.713 5.493 0 2.667 2.833l2.826 2.834.707-.714ZM6 8.333a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-6-2v8h12v-8m-1.333 5.334A1.333 1.333 0 0 0 9.333 13H2.667a1.333 1.333 0 0 0-1.334-1.333V9a1.333 1.333 0 0 0 1.334-1.333h6.666A1.333 1.333 0 0 0 10.667 9v2.667Z"
    />
  </Svg>
)
export { SvgComponent as TotalPayments }
