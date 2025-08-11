import * as React from 'react';
import {
  Defs,
  Image,
  Path,
  Pattern,
  Svg,
  Stop,
  LinearGradient,
} from 'react-native-svg';
const SvgComponent = props => (
    <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={15}
    fill="none"
    {...props}
  >
    <Path
      fill="url(#a)"
      d="m8 0 2.586 4.44 5.022 1.088-3.423 3.832.517 5.112L8 12.4l-4.702 2.072.517-5.112L.392 5.528 5.414 4.44 8 0Z"
    />
    <Defs>
      <LinearGradient
        id="a"
        x1={8}
        x2={8}
        y1={0}
        y2={16}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FFDC91" />
        <Stop offset={1} stopColor="#E69B17" />
      </LinearGradient>
    </Defs>
  </Svg>
);
export {SvgComponent as Star};
