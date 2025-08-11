import React, {useRef, useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ToastAndroid,
  Pressable,
  StatusBar,
  Image,
  TextInput,
  ScrollView,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Logo from '../assets/svgs/logoSmall.js';
import {COLORS, DIMENSIONS, FONTS} from '../constants/index';
import {LoginID} from '../assets/svgs/LoginID.js';
import Button from '../components/Button';
import LoginInput from '../components/LoginInput';
import {Lock} from '../assets/svgs/Lock.js';
import {Formik} from 'formik';
import * as yup from 'yup';
import {Lock2} from '../assets/svgs/Lock2.js';
import HorizontalLine from '../components/HorizontalLine';
import {
  setIsAuthorized,
  setBelgiumPosCode,
  setServices,
} from '../redux/actions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RequestAPI from '../api/RequestAPI';
import {API} from '../api/api';
import {useDispatch, useSelector} from 'react-redux';
import DropDownPicker from 'react-native-dropdown-picker';
import axios from 'axios';
import Config from 'react-native-config';
import {PLATFORM_IOS} from '../constants/DIMENSIONS.js';
import Login from '../src/RegisterUser/Login/Login';
import ResetPassword from './ResetPassword';
import {navigationRef} from '../../App';
import {useNavigation} from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import {HeaderQ} from '../assets/svgs/HeaderQ.js';

const ValidateSchema = yup.object().shape({
  id: yup.string().email('E-mailadres vereist').required('E-mailadres vereist'),
});

const inputs = Array(6).fill(0);
// create a component
const ForgotPassword = (props: any) => {
  const {navigation} = props;
  const [showPassword, setShowPassword] = useState(true);
  const dispatch = useDispatch();
  const [otpValue, setOtpValue] = useState([]);
  const [firstDigit, setFirstDigit] = useState('');
  const [secondDigit, setsecondDigit] = useState('');
  const [thirdDigit, setthirdDigit] = useState('');
  const [forthDigit, setforthDigit] = useState('');
  const [fifthDigit, setfifthDigit] = useState('');
  const [sixthDigit, setsixthDigit] = useState('');
  const [email, setEmail] = useState('');
  // const [sendOTP, setSendOTP] = useState(false);
  const [showOPT, setShowOPT] = useState(false);
  const [loader, setLoader] = useState(false);
  // const [data, setData] = useState([]);
  const [clicked, setClicked] = useState(false);
  const [resetPassword, setResetPassword] = useState(false);
  const [otpTimer, setOtpTimer] = useState(10);
  const [showResend, setShowResend] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(true);

  const inputRef: any = inputs.map(x => useRef(null));
  const otp1 = useRef<any>(null);
  const otp2 = useRef<any>(null);
  const otp3 = useRef<any>(null);
  const otp4 = useRef<any>(null);
  const otp5 = useRef<any>(null);
  const otp6 = useRef<any>(null);

  const ForgetPWD = async (values: any, resetForm: Function) => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      let payload = new FormData();
      payload.append('email', values.id);
      // payload.append('key', '63S5k2adGPj1x9FQX9bQgLPMWgJWxJTJ');
      payload.append('key', Config.REACT_APP_API_KEY);

      // axios.defaults.params = {
      //   key: Config.REACT_APP_API_KEY,
      // };
      const res = await axios({
        url: API.FORGOT_PASSWORD,
        data: payload,
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (res.data.message == 'Email ID does not exist in our system') {
        resetForm();
        Toast.show({
              text1: 'E-mail-ID bestaat niet in ons systeem',
              type: 'iPhone',
            })
          // : ToastAndroid.show(
          //     'E-mail-ID bestaat niet in ons systeem',
          //     ToastAndroid.SHORT,
          //   );
      } else if (res.data) {
       Toast.show({
              text1:
                'Verificatiecode verzonden naar uw geregistreerde e-mail-ID',
              type: 'iPhone',
              props:{
                numberLines: 2
              }
            })
          // : ToastAndroid.show(
          //     'Verificatiecode verzonden naar uw geregistreerde e-mail-ID',
          //     ToastAndroid.SHORT,
          //   );
        console.log('DATA', res.data);
        // dispatch(resetpassword(values));
        // console.log(values.id)
        setEmail(values.id);
        setIsVisible(true);
        inputRef[0].current.focus();
        setOtpValue([]);
        setOtpTimer(59);
        setShowResend(true);
        setResendDisabled(true); // Stop the timer
      }
    } catch (error) {
      console.log('DATA EE', error);
    }
  };
  const getIsVisible = () => {
    return showOPT;
  };

  const setIsVisible = (value: boolean) => {
    setShowOPT(value);
  };
  //   try {
  //     console.log(API.SEND_EMAIL_OTP + values.email);
  //     // setLoader(true);
  //     const res = await axios.get(
  //       `${
  //         API.SEND_EMAIL_OTP + values.email
  //       }&key=63S5k2adGPj1x9FQX9bQgLPMWgJWxJTJ`,
  //     );
  //     setShowOPT(true)
  //     if (res.data) {
  //       setLoader(false);
  //       // setEmail(values.email);
  //       setSendOTP(!sendOTP);
  //      console.log('data', res.data);
  //       setFirstDigit('');
  //       setsecondDigit('');
  //       setthirdDigit('');
  //       setforthDigit('');
  //       setfifthDigit('');
  //       setsixthDigit('');
  //       setData(values);
  //       ToastAndroid.show(
  //         'We hebben een OTP verzonden om uw e-mail te verifiëren Controleer alstublieft!!!',
  //         ToastAndroid.LONG,
  //       );
  //       otp1.current.focus();
  //     }
  //   } catch (error) {
  //     console.log('ERROR EMAIL', error);
  //     setLoader(false);
  //   }
  // };
  const VERIFY_OTP = async () => {
    // const otp =
    //   firstDigit +
    //   secondDigit +
    //   thirdDigit +
    //   forthDigit +
    //   fifthDigit +
    //   sixthDigit;
    const otp = otpValue.join('');
    try {
      setLoader(true);
      const res = await axios({
        url: `${API.VERIFY_OTP}?email=${email}&otp=${otp}&key=63S5k2adGPj1x9FQX9bQgLPMWgJWxJTJ`,
      });
      if (res.data == 1) {
        setLoader(false);
       Toast.show({
              type: 'iPhone',
              text1: 'Otp is met succes geverifieerd',
            })
          // : ToastAndroid.show(
          //     'Otp is met succes geverifieerd',
          //     ToastAndroid.SHORT,
          //   );
        // console.log("data",{email})
        navigation.navigate('ResetPassword', {email: email});

        // handleResetPassword();
        //  navigation.navigate(<ResetPassword />);
      } else {
        setLoader(false);
        console.log('AXIOSERR', res.data);
         Toast.show({type: 'iPhone', text1: 'Verkeerde Otp'})
          // : ToastAndroid.show('Verkeerde OTP', ToastAndroid.SHORT);
        setFirstDigit('');
        setsecondDigit('');
        setthirdDigit('');
        setforthDigit('');
        setfifthDigit('');
        setsixthDigit('');
        otp1.current.focus();
      }
    } catch (error) {
      setLoader(false);
       Toast.show({type: 'iPhone', text1: 'Verkeerde Otp'})
      console.log('ERROR OTP', error);
      setFirstDigit('');
      setsecondDigit('');
      setthirdDigit('');
      setforthDigit('');
      setfifthDigit('');
      setsixthDigit('');
      otp1.current.focus();
    }
  };

  useEffect(() => {
    let interval = null;

    if (showResend) {
      interval = setInterval(() => {
        {
          setOtpTimer(prevTimer => {
            if (prevTimer === 1) {
              setResendDisabled(false); // Stop the timer
              return 0;
            }
            return prevTimer - 1;
          });
        }
      }, 1000);
    } else {
      clearInterval(interval);
    }

    // Clear interval when the component is unmounted
    return () => clearInterval(interval);
  }, [showResend]);
  const focusPrevious = useCallback(
    (key: string, index: number) => {
      if (key === '.') {
        inputRef[index].current.clear();
        return;
      }

      if (key === 'Backspace' && index !== 0) {
        const valueCopy: any = [...otpValue];
        if (valueCopy[index]) {
          inputRef[index].current.focus();
          valueCopy[index] = '';
        } else {
          inputRef[index - 1].current.focus();
          if (index > -1) {
            valueCopy[index - 1] = '';
          }
        }
        setOtpValue(valueCopy);
      }
    },
    [otpValue],
  );

  const focusNext = useCallback(
    (index: number, val: any) => {
      // if (Utility.testSpecialChar(val)) {
      //     return;
      // }

      if (val === '.') {
        inputRef[index].current.clear();
        return;
      }
      const valueCopy: any = [...otpValue];
      valueCopy[index] = val;

      if (index < inputRef.length - 1 && val) {
        inputRef[index + 1].current.focus();
      }

      if (index === inputRef.length - 1 && val) {
        inputRef[index].current.blur();
      }

      // if (valueCopy.join("").length == 6) {
      //   VERIFY_OTP()
      // }
      setOtpValue(valueCopy);
    },
    [otpValue],
  );

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <ScrollView showsVerticalScrollIndicator={false} shouldRasterizeIOS>
        <StatusBar />
        <View
          style={{
            height: DIMENSIONS.SCREEN_HEIGHT * 0.2,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 30,
          }}>
          <Image
            source={require('../assets/images/image.png')}
            resizeMode="contain"
            style={{width: DIMENSIONS.SCREEN_WIDTH * 0.6, alignSelf: 'center'}}
          />
        </View>
        <Formik
          initialValues={{id: ''}}
          validationSchema={ValidateSchema}
          onSubmit={(values, action) => {
            console.log('VALUES', values);
            ForgetPWD(values, action.resetForm);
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
              <>
                <Text
                  style={{
                    color: COLORS.BLACK,
                    fontSize: 18,
                    textAlign: 'center',
                    marginVertical: 5,
                    fontWeight: 'bold',
                  }}>
                  Wachtwoord resetten
                </Text>
                <LoginInput
                  IconLeft={LoginID}
                  bgColor={COLORS.LIGHT_BLUE}
                  bR={50}
                  mV={7}
                  text="Mailadres"
                  keyboardType="email-address"
                  placeholder="Bv. jan@mijnwebsite.com"
                  value={values.id}
                  onChangeText={handleChange('id')}
                  onBlur={handleBlur('id')}
                  placeholderTextColor={COLORS.PLACEHOLDER}
                  errors={errors.id}
                  touched={touched.id}
                  importantForAutofill="yes"
                  autoComplete="email"
                  style={{
                    color: COLORS.BLACK,
                    fontFamily: FONTS.ROBOTO_BLACK,
                    fontWeight: '500',
                  }}
                />
                <Button
                  bgColor={showOPT ? COLORS.WHITE : COLORS.DARK_BLUE}
                  bColor={showOPT ? COLORS.DARK_BLUE : COLORS.DARK_BLUE}
                  text={'Verstuur otp om wachtwoord te resetten'}
                  onPress={() => {
                    handleSubmit();
                  }}
                  disabled={!isValid}
                  textColor={showOPT ? COLORS.DARK_BLUE : COLORS.WHITE}
                  textSize={15}
                  bW={1}
                  w={'full'}
                  bR={30}
                  pH={20}
                  pV={15}
                />
              </>
            );
          }}
        </Formik>
        {getIsVisible() && (
          <View>
            <Text
              style={{
                fontFamily: FONTS.ROBOTO_REGULAR,
                fontSize: 12,
                color: COLORS.INACTIVE,
                marginLeft: 25,
                marginTop: 25,
                marginBottom: 10,
              }}>
              Voer otp in verzonden naar uw e-mailadres
            </Text>

            <View
              style={{
                // width: '30%',
                flexDirection: 'row',
                marginBottom: 10,
                marginHorizontal: 20,
              }}>
              {inputs.map((d, i) => {
                return (
                  <TextInput
                    key={i}
                    importantForAutofill="noExcludeDescendants"
                    ref={inputRef[i]}
                    value={otpValue[i] ? `*` : ''}
                    onChangeText={v => focusNext(i, v)}
                    onKeyPress={e => focusPrevious(e.nativeEvent.key, i)}
                    keyboardType={'numeric'}
                    maxLength={1}
                    style={styles.otp}
                    onSubmitEditing={() =>
                      otpValue.length == 6 ? VERIFY_OTP() : ''
                    }
                  />
                );
              })}
            </View>
            {/* <View
                  style={{
                    // width: '30%',
                    flexDirection: 'row',
                    marginBottom: 10,
                    marginHorizontal: 20,
                  }}>
                  <TextInput
                    maxLength={1}
                    keyboardType="numeric"
                    style={styles.otp}
                    secureTextEntry={showPassword}
                    onPressIn={() => setClicked(true)}
                    ref={otp1}
                    onChangeText={(value: any) => {
                      setFirstDigit(value);
                      value != '' && otp2.current.focus() 
                      // : setFirstDigit('');
                    }}
                    onKeyPress={event => {
                      if (event.nativeEvent.key == 'Backspace') {
                        console.log(event.nativeEvent.key)
                        setFirstDigit('');
                      }
                    }}
                  />
                  <TextInput
                    maxLength={1}
                    keyboardType="numeric"
                    style={styles.otp}
                    secureTextEntry={showPassword}
                    ref={otp2}
                    onChangeText={value => {
                      setsecondDigit(value);
                      value != '' && otp3.current.focus() 
                      // : otp1.current.focus();
                    }}
                    onKeyPress={event => {
                      if (event.nativeEvent.key == 'Backspace') {
                        console.log(event.nativeEvent.key)
                        otp1.current.focus();
                        setFirstDigit('');
                      }
                    }}
                  />
                  <TextInput
                    maxLength={1}
                    keyboardType="numeric"
                    style={styles.otp}
                    secureTextEntry={showPassword}
                    ref={otp3}
                    onChangeText={value => {
                      setthirdDigit(value);
                      value != '' && otp4.current.focus() 
                      // : otp2.current.focus();
                    }}
                    onKeyPress={event => {
                      if (event.nativeEvent.key === 'Backspace') {
                        otp2.current.focus();
                        setsecondDigit('');
                      }
                    }}
                  />
                  <TextInput
                    maxLength={1}
                    keyboardType="numeric"
                    style={styles.otp}
                    secureTextEntry={showPassword}
                    ref={otp4}
                    onChangeText={value => {
                      setforthDigit(value);
                      value != '' && otp5.current.focus() 
                      // : otp3.current.focus();
                    }}
                    onKeyPress={event => {
                      if (event.nativeEvent.key === 'Backspace') {
                        otp3.current.focus();
                        setthirdDigit('');
                      }
                    }}
                  />
                  <TextInput
                    maxLength={1}
                    keyboardType="numeric"
                    style={styles.otp}
                    secureTextEntry={showPassword}
                    ref={otp5}
                    onChangeText={value => {
                      setfifthDigit(value);
                      value != '' && otp6.current.focus() 
                      // : otp4.current.focus();
                    }}
                    onKeyPress={event => {
                      if (event.nativeEvent.key === 'Backspace') {
                        otp4.current.focus();
                        setforthDigit('');
                      }
                    }}
                  />
                  <TextInput
                    maxLength={1}
                    keyboardType="numeric"
                    style={styles.otp}
                    secureTextEntry={showPassword}
                    ref={otp6}
                    onSubmitEditing={() => VERIFY_OTP()}
                    onChangeText={value => {
                      setsixthDigit(value);
                    }}
                    onKeyPress={event => {
                      if (event.nativeEvent.key === 'Backspace') {
                        otp5.current.focus();
                        setfifthDigit('');
                      }
                      console.log(fifthDigit)
                    }}
                  />
                </View> */}
            <View
              style={{
                width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                alignSelf: 'center',
                justifyContent: 'space-between',
                flexDirection: 'row',
                marginRight: 15,
              }}>
              <Button
                // onPress={() => {VERIFY_OTP(); handleResetPassword()}}
                onPress={() => VERIFY_OTP()}
                bgColor={COLORS.DARK_BLUE}
                // text={'Verifieer uw mail'}
                text={'Verifiëren'}
                textColor={COLORS.WHITE}
                textSize={15}
                w={DIMENSIONS.SCREEN_WIDTH * 0.4}
                bR={30}
                pH={20}
                pV={10}
                alignSelf="flex-start"
                // mH={20}
              />
              {showResend && (
                <TouchableOpacity
                  disabled={resendDisabled}
                  onPress={() => ForgetPWD(email, () => {})}
                  style={{
                    width: DIMENSIONS.SCREEN_WIDTH * 0.45,
                    alignSelf: 'center',
                    // justifyContent: 'space-between',
                    flexDirection: 'row',
                    marginLeft: 10,
                    // marginTop: 'auto',
                  }}>
                  <HeaderQ />
                  <Text
                    style={{
                      fontFamily: FONTS.ROBOTO_REGULAR,
                      fontSize: 12,
                      color: COLORS.INACTIVE,
                      textAlign: 'center',
                      marginLeft: 5,
                    }}>
                    {otpTimer >= 0
                      ? 'Onze mail niet ontvangen? Opnieuw versturen'
                      : 'Opnieuw versturen'}{' '}
                    {otpTimer >= 0 ? otpTimer + 's' : ''}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}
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
        <View style={{alignItems: 'center'}}>
          <Text
            style={{
              color: COLORS.LIGHT_GREY,
              fontSize: 13,
              fontFamily: FONTS.ROBOTO_MEDIUM,
              marginBottom: 10,
            }}>
            Heb je nog geen account? Registreer je bedrijf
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
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.WHITE,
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
  otp: {
    width: 30,
    height: 30,
    color: COLORS.BLACK,
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 14,
    textAlign: 'center',
    backgroundColor: COLORS.WHITE,
    borderRadius: 4,
    marginHorizontal: 4,
    elevation: 1,
    borderWidth: 1,
    borderColor: '#DFE9F7',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
  },
});

//make this component available to the app
export default ForgotPassword;
