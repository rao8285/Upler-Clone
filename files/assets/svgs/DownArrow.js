import * as React from 'react';
import {View} from 'react-native';
import Svg, {Path} from 'react-native-svg';
const SvgComponent = props => (
  <View style={{transform: [{rotate: props.rotate ? props.rotate : '0deg'}]}}>
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.w ? props.w : 24}
      height={props.h ? props.h : 24}
      fill="none"
      {...props}>
      <Path
        fill="#000"
        fillRule="evenodd"
        d="M12.707 15.707a1 1 0 0 1-1.414 0L5.636 10.05A1 1 0 1 1 7.05 8.636l4.95 4.95 4.95-4.95a1 1 0 0 1 1.414 1.414l-5.657 5.657Z"
        clipRule="evenodd"
      />
    </Svg>
  </View>
);
export {SvgComponent as DownArrow};
