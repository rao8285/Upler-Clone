import * as React from 'react';
import {Path, Svg} from 'react-native-svg';
const SvgComponent = props => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.w ? props.w : 18}
    height={props.h ? props.h : 20}
    fill="none"
    {...props}>
    <Path
      fill={props.color}
      d="M8.667 0a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm0 10c4.42 0 8 1.79 8 4v2h-16v-2c0-2.21 3.58-4 8-4Z"
    />
  </Svg>
);
export {SvgComponent as PersonalDetails};
