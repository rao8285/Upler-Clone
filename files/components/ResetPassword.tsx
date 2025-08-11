import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ToastAndroid,
  TextInput,
  StatusBar,
  Image,
  KeyboardAvoidingView,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Logo from '../assets/svgs/logoSmall.js';
import {COLORS, DIMENSIONS, FONTS} from '../constants/index';
import * as yup from 'yup';
import Header from './Header';
import {Formik} from 'formik';
import Input from './Input';
import Button from './Button';
import {HeaderQ} from '../assets/svgs/HeaderQ.js';
import HorizontalLine from './HorizontalLine';
import {ScrollView} from 'react-native-gesture-handler';
import {Lock} from '../assets/svgs/Lock.js';
import axios from 'axios';
import Config from 'react-native-config';
import {API} from '../api/api';
import {useSelector} from 'react-redux';
import {navigationRef} from '../../App';
import Login from '../src/RegisterUser/Login/Login';
import {useNavigation} from '@react-navigation/native';
import {PLATFORM_IOS} from '../constants/DIMENSIONS.js';
import Toast from 'react-native-toast-message';

const PasswordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
const ValidateSchema = yup.object().shape({
  password: yup
    .string()
    .matches(
      PasswordRegex,
      'Wachtwoord moet 1 hoofdletter en 1 kleine letter bevatten, 1 cijfer en 1 speciaal teken, en de lengte moet minimaal 8 zijn',
    )
    .required('Voer uw wachtwoord in'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), ''], 'wachtwoorden moeten overeenkomen')
    .required('Voer je wachtwoord opnieuw in'),
});

const ResetPassword = (props: any) => {
  const {route, navigation} = props;
  const {email} = route?.params;
  const [showPassword, setShowPassword] = useState(true);
  const [showConfirmPassword, setShowConfirmPassword] = useState(true);

  const ResetPWD = async (values: any) => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      let payload = new FormData();
      payload.append('email', email);
      // console.log('email', data_email);
      // payload.append('key', '63S5k2adGPj1x9FQX9bQgLPMWgJWxJTJ');
      // payload.append('key', Config.REACT_APP_API_KEY)
      payload.append('password', values.password);
      console.log(payload);
      // axios.defaults.params = {
      //   key: Config.REACT_APP_API_KEY,
      // };
      const res = await axios({
        url: API.RESET_PASSWORD,
        data: payload,
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (res.data) {
        console.log('PassWord Reset Successfully', res.data);
        Toast.show({type: 'iPhone', text1: 'wachtwoord opnieuw ingesteld'})
          // : ToastAndroid.show(
          //     'wachtwoord opnieuw ingesteld',
          //     ToastAndroid.SHORT,
          //   );
        navigation.navigate('Login');
      }
    } catch (error) {
      console.log('DATA EE', error);
      // ToastAndroid.show('ERROR', ToastAndroid.SHORT);
    }
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <StatusBar />
      <View
        style={{
          height: DIMENSIONS.SCREEN_HEIGHT * 0.13,
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: 2,
        }}>
        <Logo width={180} height={54} />
      </View>
      <Formik
        initialValues={{confirmPassword: '', password: ''}}
        validationSchema={ValidateSchema}
        onSubmit={values => {
          console.log('VALUES', values);
          let newData = {};
          Object.assign(newData, {password: values.password});
          console.log('VALUES', newData);
          ResetPWD(newData);
        }}
        enableReinitialize>
        {({
          errors,
          touched,
          values,
          handleChange,
          handleBlur,
          handleSubmit,
          isValid,
        }) => {
          return (
            <View style={{marginTop: 50}}>
              <Text
                style={{
                  color: COLORS.BLACK,
                  fontSize: 18,
                  textAlign: 'center',
                  marginVertical: 30,
                  fontWeight: 'bold',
                }}>
                Wachtwoord resetten
              </Text>
              <Input
                IconLeft={null}
                bgColor={COLORS.WHITE}
                autoFocus
                passwordInput={true}
                pasButton={() => setShowPassword(!showPassword)}
                bR={5}
                bW={1}
                bColor={COLORS.BORDER_COLOR}
                text="Nieuw wachtwoord instellen"
                mV={7}
                value={values.password}
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                placeholder="*****************"
                placeholderTextColor={COLORS.LIGHT_GREY}
                importantForAutofill="yes"
                autoComplete="password-new"
                errors={errors.password}
                touched={touched.password}
                secureTextEntry={showPassword}
                passwordInputIcon={showPassword}
                textWidth={'65%'}
                style={{
                  color: COLORS.BLACK,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontWeight: '500',
                }}
              />
              <Input
                IconLeft={null}
                bgColor={COLORS.WHITE}
                bR={5}
                bW={1}
                bColor={COLORS.BORDER_COLOR}
                text="Wachtwoord bevestigen"
                mV={7}
                passwordInput={true}
                passwordInputIcon={showConfirmPassword}
                secureTextEntry={showConfirmPassword}
                pasButton={() => setShowConfirmPassword(!showConfirmPassword)}
                value={values.confirmPassword}
                onChangeText={handleChange('confirmPassword')}
                onBlur={handleBlur('confirmPassword')}
                placeholder="*****************"
                placeholderTextColor={COLORS.LIGHT_GREY}
                errors={errors.confirmPassword}
                touched={touched.confirmPassword}
                textWidth={'60%'}
                style={{
                  color: COLORS.BLACK,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontWeight: '500',
                }}
              />
              {touched.password && (
                <Text
                  style={{
                    marginVertical: 10,
                    color: COLORS.LIGHT_BLACK,
                    fontWeight: '400',
                    lineHeight: 16,
                    marginHorizontal: 20,
                  }}>
                  Wachtwoord moet 1 hoofdletter en 1 kleine letter bevatten, 1
                  cijfer en 1 speciaal teken, en de lengte moet minimaal 8 zijn
                </Text>
              )}
              <View
                style={{
                  width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                  alignSelf: 'center',
                  justifyContent: 'space-between',
                  flexDirection: 'row',
                }}>
                <Button
                  bColor={isValid ? COLORS.WHITE : COLORS.DARK_BLUE}
                  bgColor={isValid ? COLORS.DARK_BLUE : COLORS.WHITE}
                  textColor={isValid ? COLORS.WHITE : COLORS.DARK_BLUE}
                  bW={1}
                  text={'Verander wachtwoord'}
                  onPress={() => handleSubmit()}
                  disabled={!isValid}
                  textSize={15}
                  w={DIMENSIONS.SCREEN_WIDTH * 0.5}
                  bR={30}
                  pH={20}
                  pV={10}
                />
              </View>
            </View>
          );
        }}
      </Formik>
      <HorizontalLine />
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Text
          style={{
            color: COLORS.LIGHT_GREY,
            fontSize: 13,
            fontFamily: FONTS.ROBOTO_MEDIUM,
            marginBottom: 10,
          }}>
          Heb je al een account?{' '}
        </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text
            style={{
              color: COLORS.DARK_BLUE,
              fontSize: 13,
              fontFamily: FONTS.ROBOTO_MEDIUM,
              marginBottom: 10,
              fontWeight: '600',
            }}>
            Inloggen
          </Text>
        </TouchableOpacity>
      </View>
      {/* <View style={{alignItems: 'center'}}>
        <Text
          style={{
            color: COLORS.LIGHT_GREY,
            fontSize: 13,
            fontFamily: FONTS.ROBOTO_MEDIUM,
            marginBottom: 10,
          }}>
          Heb je geen account? Uw bedrijf registreren.
        </Text>

        <Button
          bColor={COLORS.DARK_BLUE}
          bgColor={COLORS.WHITE}
          textColor={COLORS.DARK_BLUE}
          text={'Uw bedrijf registreren'}
          // onPress={() => navigation.navigate('Register3', {data: 'DATA'})}
          onPress={() => navigation.navigate('Register1')}
          // onPress={() => ToastAndroid.show('HELL', ToastAndroid.SHORT)}
          // textSize={15}
          w={DIMENSIONS.SCREEN_WIDTH * 0.6}
          bR={30}
          pH={20}
          pV={10}
          bW={1}
        />
      </View> */}
    </SafeAreaView>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2c3e50',
  },
  input: {
    alignItems: 'center',
    backgroundColor: COLORS.LIGHT_BLUE,
    borderColor: COLORS.LIGHT_BLUE,
    borderRadius: 50,
    width: DIMENSIONS.SCREEN_WIDTH * 0.8,
    alignSelf: 'center',
    height: 55,
    flexDirection: 'row',
    padding: 10,
    marginVertical: 5,
  },
});

//make this component available to the app
export default ResetPassword;
