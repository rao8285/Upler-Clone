import React, {useEffect, useState} from 'react';
import {View, Text, Animated, Easing} from 'react-native';
import {COLORS, FONTS} from '../../constants';

const LoadingDotsAnimation = props => {
  const [dots, setDots] = useState('');
  const animation = new Animated.Value(0);

  useEffect(() => {
    const animateDots = () => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(animation, {
            toValue: 4,
            duration: 1000,
            easing: Easing.linear,
            useNativeDriver: false,
          }),
          Animated.timing(animation, {
            toValue: 0,
            duration: 1000,
            easing: Easing.linear,
            useNativeDriver: false,
          }),
        ]),
      ).start();
    };

    animateDots();

    // Update the number of dots based on the animation value
    animation.addListener(({value}) => {
      setDots('.'.repeat(Math.floor(value)));
    });

    return () => {
      animation.removeAllListeners();
    };
  }, []);

  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Text
        style={{
          marginTop: 10,
          fontFamily: FONTS.ROBOTO_BOLD,
          fontSize: 16,
          fontWeight: '400',
          lineHeight: 24,
          letterSpacing: 0.5,
          color: COLORS.BLACK,
          textAlign: 'center',
        }}>
        {props.text ? props.text : 'Meer leads tonen'}
        {dots}
      </Text>
    </View>
  );
};

export default LoadingDotsAnimation;
