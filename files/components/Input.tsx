import React, {FC, memo, useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  // TextInput,
  StyleSheet,
  // TextInputProps,
  TouchableOpacity,
  Image,
  TextStyle,
  StyleProp,
  useColorScheme,
} from 'react-native';
import {COLORS, DIMENSIONS} from '../constants';
import {PLATFORM_IOS} from '../constants/DIMENSIONS';
import {TextInput, TextInputProps} from 'react-native-paper';

export type Props = TextInputProps & {
  mV?: number;
  mH?: number;
  IconLeft: any;
  IconRight?: any;
  text: string;
  errors: any | undefined;
  touched: any | undefined;
  pasButton?: () => void;
  bgColor: string;
  bColor?: string;
  bR?: number;
  bW?: number;
  passwordInput?: boolean | false;
  netherland_vat?: boolean | false;
  passwordInputIcon?: boolean | false;
  textWidth?: any;
  labelW?: any;
  w?: 'half' | 'full' | '2/3';
  mobile?: boolean | false;
  country?: 'Belgium' | 'Netherlands';
  loader?: boolean | false;
  loaderButton?: () => void;
};
const Input: FC<Props> = ({...Props}) => {
  const theme = useColorScheme();
  const isDark = theme === 'dark';
  const [labelWidth, setLabelWidth] = useState(0);

  // useEffect(() => {
  //   const label = Props.text.trim();
  //   const averageCharWidth = label.length > 25 ? 6 : 8; // Adjust this value according to your font and styling
  //   const textWidth = label.length * averageCharWidth;
  //   // console.log('averageCharWidth', textWidth, 'MLasds', Props.text.length);
  //   setLabelWidth(textWidth);
  // }, [Props.text]);
  return (
    <>
      <View
        style={{
          // flex: 1,
          alignSelf: 'center',
          width:
            Props.w === 'full'
              ? DIMENSIONS.SCREEN_WIDTH * 0.9
              : Props.w === 'half'
              ? DIMENSIONS.SCREEN_WIDTH * 0.35
              : Props.w === '2/3'
              ? DIMENSIONS.SCREEN_WIDTH * 0.7
              : DIMENSIONS.SCREEN_WIDTH * 0.9,
              marginVertical:5
        }}>
        {/* {Props.IconLeft && <Props.IconLeft />} */}
        {/* <View
          style={
            Props.text.length > 0
              ? {
                  marginHorizontal: 5,
                  width: '80%',
                  justifyContent: PLATFORM_IOS ? 'center' : 'flex-end',
                  height: 50,
                  paddingTop: 5,
                  paddingBottom: PLATFORM_IOS ? 25 : 0,
                }
              : {
                  marginHorizontal: 5,
                  width: '80%',
                  justifyContent: PLATFORM_IOS ? 'center' : 'flex-end',
                  height: 50,
                }
          }> */}
        {/* {Props.text.length > 0 && (
            <Text
              style={{
                left: 10,
                right: 0,
                alignItems: 'center',
                fontSize: 12,
                color: COLORS.LIGHT_GREY,
                position: 'relative',
                top: PLATFORM_IOS ? -5 : 3,
                backgroundColor: COLORS.WHITE,
                // backgroundColor: '#FFFBFE',
                borderWidth: 1,
                borderColor: COLORS.WHITE,
                borderRadius: Props.bgColor != COLORS.WHITE ? 10 : 0,
                marginHorizontal: 5,
                width: Props.labelW ? Props.labelW : labelWidth,
                // maxWidth: Props.labelW ? Props.labelW : labelWidth+20,
                // width: 'auto',
                textAlign: 'center',
              }}>
              {Props.text}
            </Text>
          )} */}
        {Props.netherland_vat ? (
          // <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <TextInput
            {...Props}
            importantForAutofill="no"
            mode="outlined"
            scrollEnabled={false}
            activeOutlineColor={Props.bColor ? Props.bColor : COLORS.LIGHT_BLUE}
            left={
              <TextInput.Icon
                icon={() => (
                  <Text
                    style={{
                      color: isDark ? COLORS.BLACK : COLORS.BLACK,
                      marginRight: 5,
                    }}>
                    {Props.mobile
                      ? Props.country == 'Belgium'
                        ? '+32'
                        : '+31'
                      : 'BE'}
                  </Text>
                )}
              />
            }
            placeholderTextColor={Props.bColor}
            outlineStyle={{
              borderRadius: Props.bR ? Props.bR : 50,
              borderColor: Props.bColor ? Props.bColor : COLORS.LIGHT_BLUE,
              borderWidth: Props.bW ? Props.bW : 0,
            }}
            label={Props.text}
            // dense
            right={
              Props.IconRight ? (
                <TouchableOpacity activeOpacity={1}>
                  <TextInput.Icon icon={() => <Props.IconRight />} />
                </TouchableOpacity>
              ) : (
                Props.passwordInput && (
                  <TextInput.Icon
                    icon={() => (
                      <TouchableOpacity onPress={Props.pasButton}>
                        {Props.passwordInputIcon ? (
                          <Image
                            source={require('../assets/images/PasswordShow.png')}
                          />
                        ) : (
                          <Image
                            source={require('../assets/images/PasswordHide.png')}
                          />
                        )}
                      </TouchableOpacity>
                    )}
                  />
                )
              )
            }
            style={[
              styles.input,
              {
                // height: 30,
                marginHorizontal: Props.mH,
                backgroundColor: Props.bgColor,
                // borderColor: Props.bColor ? Props.bColor : COLORS.LIGHT_BLUE,
                // borderRadius: Props.bR ? Props.bR : 50,
                // borderWidth: Props.bW ? Props.bW : 0,
                color: COLORS.BLACK,
                // flex: 1,
                // marginVertical: Props.mV,
                width: '100%',
              },
            ]}
          />
        ) : (
          <TextInput
            {...Props}
            importantForAutofill="no"
            scrollEnabled={false}
            // scrollEnabled={false}
            // onScroll={undefined}
            mode="outlined"
            activeOutlineColor={Props.bColor ? Props.bColor : COLORS.LIGHT_BLUE}
            placeholderTextColor={Props.bColor}
            outlineStyle={{
              borderRadius: Props.bR ? Props.bR : 50,
              borderColor: Props.bColor ? Props.bColor : COLORS.LIGHT_BLUE,
              borderWidth: Props.bW ? Props.bW : 0,
            }}
            label={Props.text}
            // dense
            right={
              Props.IconRight ? (
                <TextInput.Icon icon={() => <Props.IconRight />} />
              ) : (
                Props.passwordInput && (
                  <TextInput.Icon
                    icon={() => (
                      <TouchableOpacity onPress={Props.pasButton}>
                        {Props.passwordInputIcon ? (
                          <Image
                            source={require('../assets/images/PasswordShow.png')}
                          />
                        ) : (
                          <Image
                            source={require('../assets/images/PasswordHide.png')}
                          />
                        )}
                      </TouchableOpacity>
                    )}
                  />
                )
              )
            }
            style={[
              styles.input,
              {
                // height: 30,
                marginHorizontal: Props.mH,
                backgroundColor: Props.bgColor,
                // borderColor: Props.bColor ? Props.bColor : COLORS.LIGHT_BLUE,
                // borderRadius: Props.bR ? Props.bR : 50,
                // borderWidth: Props.bW ? Props.bW : 0,
                color: COLORS.BLACK,
                // flex: 1,
                // marginVertical: Props.mV,
                width: '100%',
              },
            ]}
          />
        )}
        {/* </View> */}
        {/* <View style={{width: '20%', alignItems: 'center', paddingLeft: 30}}>
          {Props.IconRight && <Props.IconRight />}
          {Props.passwordInput && (
            <TouchableOpacity onPress={Props.pasButton}>
              {Props.passwordInputIcon ? (
                <Image source={require('../assets/images/PasswordShow.png')} />
              ) : (
                <Image source={require('../assets/images/PasswordHide.png')} />
              )}
            </TouchableOpacity>
          )}
          {Props.loader && (
            <TouchableOpacity onPress={Props.loaderButton}>
              <Image source={require('../assets/images/reload.png')} />
            </TouchableOpacity>
          )}
        </View> */}
        {/* {Props.loader && (
          <Animated.View
            style={{
              backgroundColor: COLORS.LIGHT_GREY2,
              padding: 2,
              paddingHorizontal: 5,
              borderRadius: 10,
              borderWidth: 1,
              borderColor: COLORS.LIGHT_GREY2,
              elevation: 1,
              position: 'absolute',
              right: 7,
              top: 40,
              display: Props.timeout ? 'flex': 'none'
            }}>
            <Text
              style={{
                color: isDark ? COLORS.BLACK : COLORS.BLACK,
                fontSize: 10,
              }}>
              reload
            </Text>
          </Animated.View>
        )} */}
        {Props.errors && Props.touched && (
          <Text style={{color: 'red', fontSize: 11, textAlign: 'center'}}>
            {Props.errors}
          </Text>
        )}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: '#F8F9F9',
   // width: DeviceWidth * 0.9,
    alignSelf: 'center',
    // height: 50,
    fontFamily: 'Poppins',
  },
});

export default memo(Input);
