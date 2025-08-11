import * as React from 'react';
import Svg, {Path} from 'react-native-svg';
const SvgComponent = props => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={18}
    height={20}
    fill="none"
    {...props}>
    <Path
      fill={props?.count > 0 ? '#3D3D3D' : '#7D7D7D'}
      d="M5 7.991v7.005h8V7.991a4.004 4.004 0 0 0-4-4.003 3.999 3.999 0 0 0-4 4.003Zm2.03-5.674A2.003 2.003 0 0 1 9.005 0a1.999 1.999 0 0 1 1.975 2.317A6 6 0 0 1 15 7.99v6.005l3 2.001v1H0v-1l3-2.001V7.99a6.007 6.007 0 0 1 4.03-5.674ZM11 17.998A2.002 2.002 0 0 1 9 20a2 2 0 0 1-2-2.002h4Z"
    />
  </Svg>
);
export {SvgComponent as NotificationDot};
