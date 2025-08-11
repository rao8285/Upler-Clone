import React, {FC} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TextInputProps,
  TouchableOpacity,
  Image,
  useColorScheme,
} from 'react-native';
import {COLORS, DIMENSIONS} from '../constants';
import {PLATFORM_IOS} from '../constants/DIMENSIONS';
import {useSelector} from 'react-redux';
import {replaceWithUnderscore} from '../utils';

export type Props = TextInputProps & {
  mV?: number;
  mH?: number;
  IconLeft: any;
  IconRight?: any;
  text: string;
  errors: string | undefined;
  touched: boolean | undefined;
  pasButton?: () => void;
  bgColor: string;
  bColor?: string;
  bR?: number;
  bW?: number;
  passwordInput?: boolean | false;
  passwordInputIcon?: boolean | false;
  placeholder: string;
};
const LoginInput: FC<Props> = ({...Props}) => {
  const theme = useColorScheme();
  const isDark = theme === 'dark';
  const t = useSelector((state: any) => state.getSelectedLanguageContext);

  const placeholder = replaceWithUnderscore(Props.placeholder);
  const error = Props.errors ? t[replaceWithUnderscore(Props.errors)] : '';
  return (
    <>
      <View
        style={[
          styles.input,
          {
            marginHorizontal: Props.mH,
            marginVertical: Props.mV,
            backgroundColor: Props.bgColor,
            borderColor: Props.bColor ? Props.bColor : COLORS.LIGHT_BLUE,
            borderRadius: Props.bR ? Props.bR : 50,
            borderWidth: Props.bW ? Props.bW : 0,
          },
        ]}>
        <Props.IconLeft />
        <View
          style={{
            marginHorizontal: 5,
            // width: '80%',
            justifyContent: 'center',
            height: 40,
            paddingTop: 5,
            paddingBottom: 0,
            // backgroundColor: COLORS.BLACK
          }}>
          <Text
            style={{
              fontSize: 11,
              color: COLORS.LIGHT_GREY,
              marginLeft: 5,
              // paddingTop: PLATFORM_IOS? 0 : 5,
            }}>
            {t[Props.text] == undefined ? Props.text : t[Props.text]}
          </Text>
          <TextInput
            {...Props}
            placeholder={
              t[placeholder] == undefined ? Props.placeholder : t[placeholder]
            }
            style={{
              marginBottom: 5,
              padding: 0,
              color: isDark ? COLORS.BLACK : COLORS.BLACK,
              marginLeft: 5,
            }}
          />
        </View>
        {Props.passwordInput && (
          <TouchableOpacity
            onPress={Props.pasButton}
            style={{right: 20, position: 'absolute'}}>
            {Props.passwordInputIcon ? (
              <Image source={require('../assets/images/PasswordShow.png')} />
            ) : (
              <Image source={require('../assets/images/PasswordHide.png')} />
            )}
          </TouchableOpacity>
        )}
      </View>
      {Props.errors && Props.touched && (
        <Text style={{color: 'red', fontSize: 11, textAlign: 'center'}}>
          {error}
        </Text>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  input: {
    alignItems: 'center',
    width: DIMENSIONS.SCREEN_WIDTH * 0.9,
    alignSelf: 'center',
    height: 50,
    flexDirection: 'row',
    padding: 10,
  },
});

export default LoginInput;
