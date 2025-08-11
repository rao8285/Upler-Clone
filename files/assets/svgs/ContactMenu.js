import * as React from "react"
import Svg, { Path } from "react-native-svg"
import { memo } from "react"
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={19}
    fill="none"
    {...props}
  >
    <Path
      fill={props.color?props.color:"#49454F"}
      d="M21.453.98H2.036A1.942 1.942 0 0 0 .094 2.923v13.593a1.942 1.942 0 0 0 1.942 1.941h19.417a1.942 1.942 0 0 0 1.942-1.941V2.922A1.941 1.941 0 0 0 21.453.981ZM7.861 3.894a2.913 2.913 0 1 1 0 5.826 2.913 2.913 0 0 1 0-5.826Zm5.825 11.65H2.036v-.97c0-1.942 3.883-3.01 5.825-3.01 1.942 0 5.825 1.068 5.825 3.01v.97Zm3.738-3.883h1.602l1.456 1.942-1.941 1.942A7.43 7.43 0 0 1 15.9 11.66a7.158 7.158 0 0 1-.272-1.942c0-.67.097-1.32.272-1.941a7.392 7.392 0 0 1 2.64-3.884l1.942 1.942-1.456 1.942h-1.602a5.872 5.872 0 0 0-.34 1.941c0 .68.126 1.33.34 1.942Z"
    />
  </Svg>
)
const Memo = memo(SvgComponent)
export { Memo as ContactMenu }
