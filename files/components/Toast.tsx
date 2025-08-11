import React, {FC} from 'react';
import {View, Text, StyleSheet, Animated, Image} from 'react-native';
import {COLORS, DIMENSIONS} from '../constants';

export type Props = {
  message: string;
  duration: number | 1500;
  onFinish?: Function;
  type?: 'info' | 'error' | 'succeess';
  w?: 'half' | 'full' | any;
  bgColor?: string;
  bColor?: string;
  bR?: number;
  bW?: number;
};

const Toast: FC<Props> = ({...Props}) => {
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.delay(Props.duration),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      if (Props.onFinish) {
        Props.onFinish();
      }
    });
  }, [Props.duration, fadeAnim, Props.onFinish]);

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        position: 'absolute',
        bottom: 30,
        // left: 20,
        // right: 20,
        backgroundColor: Props.bgColor ? Props.bgColor : COLORS.WHITE,
        borderColor: Props.bColor ? Props.bColor : COLORS.LIGHT_BLUE,
        borderRadius: Props.bR ? Props.bR : 25,
        borderWidth: Props.bW ? Props.bW : 1,
        padding: 10,
        alignItems: 'center',
        alignSelf: 'center',
        elevation: 5,
        width:
          Props.w === 'full'
            ? DIMENSIONS.SCREEN_WIDTH * 0.9
            : Props.w === 'half'
            ? DIMENSIONS.SCREEN_WIDTH * 0.4
            : Props.w,
      }}>
      <View style={styles.toastContent}>
        <Image
          source={require('../assets/images/AppLogo.png')}
          resizeMode="contain"
          style={{width: 20, height: 20}}
        />
        <Text
          style={[
            styles.toastText,
            {
              color:
                Props.type == 'succeess'
                  ? COLORS.LIGHT_GREEN
                  : Props.type == 'error'
                  ? 'red'
                  : COLORS.DARK_BLUE,
            },
          ]}>
          {Props.message}
        </Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  toastContent: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '80%',
  },
  toastText: {
    fontSize: 16,
    marginLeft: 10,
    fontWeight: '600',
  },
});

export default Toast;
