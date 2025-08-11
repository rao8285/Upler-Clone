import React from 'react';
import {View} from 'react-native';
import {COLORS, DIMENSIONS} from '../constants';

const HorizontalLine = (props: any) => {
  return (
    <View
      style={{
        height: props.height ? props.height : 1,
        alignSelf: 'center',
        backgroundColor: COLORS.BREAK,
        width: props.width ? props.width : DIMENSIONS.SCREEN_WIDTH * 0.8,
        marginVertical: props.mV ? props.mV :30,
      }}></View>
  );
};

export default HorizontalLine;
