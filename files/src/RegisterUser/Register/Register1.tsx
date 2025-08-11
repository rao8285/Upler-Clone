/* eslint-disable prettier/prettier */
import React, {useCallback, useEffect, useRef, useState} from 'react';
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
  Keyboard,
  ScrollView,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Logo from '../../../assets/svgs/logoSmall.js';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants/index';
import * as yup from 'yup';
import Header from '../../../components/Header';
import TopTabs from './TopTabs';
import {Formik, useFormik} from 'formik';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import {HeaderQ} from '../../../assets/svgs/HeaderQ.js';
import HorizontalLine from '../../../components/HorizontalLine';
import axios from 'axios';
import ActivityLoader from '../../../components/ActivityLoader';
import RequestAPI from '../../../api/RequestAPI';
import {API} from '../../../api/api';
import {useDispatch, useSelector} from 'react-redux';
import {setBelgiumPosCode} from '../../../redux/actions';
import {PLATFORM_IOS} from '../../../constants/DIMENSIONS.js';
import Toast from 'react-native-toast-message';

const ValidateSchema = yup.object().shape({
  email: yup
    .string()
    .email('E-mailadres vereist')
    .required('E-mailadres vereist'),
  companyName: yup
    .string()
    .required('Vul hier uw bedrijfsnaam in')
    .matches(/^[A-Za-z].*/, 'Voornaam moet beginnen met een teken')
    .min(3, 'Bedrijfsnaam moet minimaal 3 tekens bevatten'),
  firstName: yup
    .string()
    .required('Vul uw naam in')
    .matches(/^[A-Za-z]{3}[A-Za-z0-9]*$/, 'Voornaam mag alleen letters bevatten')
    .min(3, 'Voornaam moet minimaal 3 tekens bevatten'),
  lastName: yup
    .string()
    .required('Vul uw achternaam in')
    .matches(/^[A-Za-z]{3}[A-Za-z0-9]*$/, 'Voornaam mag alleen letters bevatten')
    .min(3, 'Achternaam moet minimaal 3 tekens bevatten'),
});

const inputs = Array(6).fill(0);
// create a component
const Register1 = (props: any) => {
  const {navigation} = props;
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const {belgiumPostCodes} = useSelector((state: any) => state);
  const [otpValue, setOtpValue] = useState([]);
  const [firstDigit, setFirstDigit] = useState('');
  const [secondDigit, setsecondDigit] = useState('');
  const [thirdDigit, setthirdDigit] = useState('');
  const [forthDigit, setforthDigit] = useState('');
  const [fifthDigit, setfifthDigit] = useState('');
  const [sixthDigit, setsixthDigit] = useState('');
  const [email, setEmail] = useState('');
  const [sendOTP, setSendOTP] = useState(false);
  const [showOPT, setShowOPT] = useState(false);
  const [loader, setLoader] = useState(false);
  const [data, setData] = useState([]);
  const [clicked, setClicked] = useState(false);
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

  useEffect(() => {
    let interval = null;

    if (showOPT) {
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
  }, [showOPT]);

  useEffect(() => {
    if (belgiumPostCodes.length < 1) getPostCodes();
    // console.log('belgi', otp1.current.focus());
  }, []);
  const getPostCodes = async () => {
    try {
      RequestAPI.makeRequest(API.BELGIUM_POSTCODES, '', {}, (res: any) => {
        if (!res.error) {
          console.log('DATA', res.data);
          dispatch(setBelgiumPosCode(res.data));
        } else {
          console.log('DATA', res.error);
        }
      });
    } catch (error) {
      console.log('DATA', error);
    }
  };
  const dummyDATA = async () => {
    try {
      fetch('https://dummyjson.com/posts/add', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          title: 'I am in love with someone.',
          userId: 5,
          /* other post data */
        }),
      })
        .then(res => res.json())
        .then(console.log);
    } catch (error) {}
  };

  const getIsVisible = () => {
    return showOPT;
  };

  const setIsVisible = (value: boolean) => {
    setShowOPT(value);
  };

  const SendEmail = async (values: any) => {
    try {
      console.log(API.SEND_EMAIL_OTP + values.email);
      setLoader(true);
      const res = await axios.get(
        `${
          API.SEND_EMAIL_OTP + values.email
        }&key=63S5k2adGPj1x9FQX9bQgLPMWgJWxJTJ`,
      );

      if (res.data.message === 'Email ID already exist in our system') {
        setLoader(false);
        Toast.show({
          type: 'iPhone',
          text1: 'Dit mailadres zit reeds in ons systeem',
        });
        // : ToastAndroid.show(
        //     'Dit mailadres zit reeds in ons systeem',
        //     ToastAndroid.LONG,
        //   );

        // return navigation.navigate('Login');

        setIsVisible(false);
        // return;
      }
      // setShowOPT(true);
      if (res.data.message != 'Email ID already exist in our system') {
        setLoader(false);
        setEmail(values.email);
        setSendOTP(!sendOTP);
        console.log('data---------', res.data);
        setFirstDigit('');
        setsecondDigit('');
        setthirdDigit('');
        setforthDigit('');
        setfifthDigit('');
        setsixthDigit('');
        setOtpValue([]);
        setData(values);
        Toast.show({
          type: 'iPhone',
          text1:
            'We hebben een OTP verzonden om uw e-mail te verifiëren Controleer alstublieft!!!',
          props: {numberLines: 2},
        });
        // : ToastAndroid.show(
        //     'We hebben een OTP verzonden om uw e-mail te verifiëren Controleer alstublieft!!!',
        //     ToastAndroid.LONG,
        //   );
        setIsVisible(true);
        // otp1.current.focus();
        inputRef[0].current.focus();
        setOtpTimer(59);
        setShowResend(true);
        setResendDisabled(true); // Stop the timer
      }
    } catch (error) {
      console.log('ERROR EMAIL', error);
      setLoader(false);
    }
  };

  const VERIFY_OTP = async () => {
    const otp = otpValue.join('');
    try {
      console.log(
        `${API.VERIFY_OTP}?email=${email}&otp=${otp}&key=63S5k2adGPj1x9FQX9bQgLPMWgJWxJTJ`,
      );
      // console.log(
      //   firstDigit,
      //   secondDigit,
      //   thirdDigit,
      //   forthDigit,
      //   fifthDigit,
      //   sixthDigit,
      // );
      setLoader(true);
      const res = await axios({
        url: `${API.VERIFY_OTP}?email=${email}&otp=${otp}&key=63S5k2adGPj1x9FQX9bQgLPMWgJWxJTJ`,
      });
      if (res.data == 1) {
        setLoader(false);
        Toast.show({
          type: 'iPhone',
          text1: 'Otp is met succes geverifieerd',
        });
        // : ToastAndroid.show(
        //     'Otp is met succes geverifieerd',
        //     ToastAndroid.SHORT,
        //   );
        navigation.navigate('Register2', {data: data});
      } else {
        setLoader(false);
        console.log('AXIOSERR', res.data);
        Toast.show({
          type: 'iPhone',
          text1: 'Verkeerde OTP',
        });
        // : ToastAndroid.show('Verkeerde OTP', ToastAndroid.SHORT);
      }
    } catch (error) {
      setLoader(false);
      Toast.show({
        type: 'iPhone',
        text1: 'Verkeerde OTP',
      });
      // : ToastAndroid.show('Verkeerde OTP', ToastAndroid.SHORT);
      console.log('ERROR OTP', error);
    }
  };

  const Tabs = [
    {
      id: 1,
      name: 'Contactinformatie',
      active: true,
      completed: false,
    },
    {
      id: 2,
      name: 'Wachtwoord',
      active: false,
      completed: false,
    },
    {
      id: 3,
      name: `Bedrijfsgegevens`,
      active: false,
      completed: false,
    },
  ];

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
      // console.log('DASJKdOIQad', valueCopy, valueCopy.join('').length);
      setOtpValue(valueCopy);
    },
    [otpValue],
  );

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <StatusBar />
      <Header showRightButton={false} headerName="Vrijblijvend inschrijven" />
      <TopTabs data={Tabs} onPress={() => {}} activeOpacity={1} />
      <View style={{marginTop: 30}} />

      <ActivityLoader visible={loader} />
      <KeyboardAvoidingView
        style={{flex: 1, backgroundColor: 'white'}}
        behavior={PLATFORM_IOS ? 'padding' : undefined}>
        <ScrollView
          keyboardDismissMode="interactive"
          showsVerticalScrollIndicator={false}
          // shouldRasterizeIOS
          keyboardShouldPersistTaps="handled">
          <Formik
            initialValues={{
              email: '',
              companyName: '',
              firstName: '',
              lastName: '',
            }}
            validationSchema={ValidateSchema}
            onSubmit={(values, action) => {
              console.log('VALUES', values);
              SendEmail(values);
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
              status,
            }) => {
              if (!isValid) setShowOPT(false);
              return (
                <View style={{flex: 1}}>
                  <Input
                    IconLeft={null}
                    autoFocus
                    bgColor={showOPT ? COLORS.BREAK : COLORS.WHITE}
                    IconRight={() => (
                      <Image
                        source={require('../../../assets/images/Building.png')}
                        style={{
                          width: 35,
                          height: 35,
                        }}
                      />
                    )}
                    editable={!showOPT}
                    bR={5}
                    bW={1}
                    bColor={COLORS.BORDER_COLOR}
                    text="Bedrijfsnaam"
                    mV={7}
                    textWidth={'35%'}
                    value={values.companyName}
                    onChangeText={handleChange('companyName')}
                    onBlur={handleBlur('companyName')}
                    placeholder="Vul hier uw bedrijfsnaam in "
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.companyName}
                    touched={touched.companyName}
                    // importantForAutofill='yes'
                    // autoComplete='organization-title'
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                    // editable={!sendOTP}
                  />
                  <Input
                    IconLeft={null}
                    bgColor={showOPT ? COLORS.BREAK : COLORS.WHITE}
                    IconRight={() => (
                      <Image
                        source={require('../../../assets/images/UserLight.png')}
                        style={{
                          width: 35,
                          height: 35,
                        }}
                      />
                    )}
                    editable={!showOPT}
                    bR={5}
                    bW={1}
                    textWidth={'30%'}
                    bColor={COLORS.BORDER_COLOR}
                    text="Voornaam"
                    mV={7}
                    value={values.firstName}
                    onChangeText={handleChange('firstName')}
                    onBlur={handleBlur('firstName')}
                    placeholder="Vul uw naam in "
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.firstName}
                    touched={touched.firstName}
                    importantForAutofill="yes"
                    autoComplete="name-given"
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                    // editable={!sendOTP}
                  />
                  <Input
                    IconLeft={null}
                    bgColor={showOPT ? COLORS.BREAK : COLORS.WHITE}
                    IconRight={() => (
                      <Image
                        source={require('../../../assets/images/UserLight.png')}
                        style={{
                          width: 35,
                          height: 35,
                        }}
                      />
                    )}
                    editable={!showOPT}
                    bR={5}
                    bW={1}
                    bColor={COLORS.BORDER_COLOR}
                    text="Achternaam"
                    mV={7}
                    textWidth={'35%'}
                    value={values.lastName}
                    onChangeText={handleChange('lastName')}
                    onBlur={handleBlur('lastName')}
                    placeholder="Vul uw achternaam in "
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.lastName}
                    touched={touched.lastName}
                    importantForAutofill="yes"
                    autoComplete="name-family"
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                    // editable={!sendOTP}
                  />
                  <Input
                    IconLeft={null}
                    bgColor={showOPT ? COLORS.BREAK : COLORS.WHITE}
                    IconRight={() => (
                      <TouchableOpacity
                        onPress={() => {
                          setShowOPT(false);
                          setResendDisabled(false);
                        }}>
                        {showOPT ? (
                          <Image
                            source={require('../../../assets/images/Edit.png')}
                            style={{
                              width: 20,
                              height: 20,
                            }}
                          />
                        ) : (
                          <Image
                            source={require('../../../assets/images/@light.png')}
                            style={{
                              width: 35,
                              height: 35,
                            }}
                          />
                        )}
                      </TouchableOpacity>
                    )}
                    editable={!showOPT}
                    bR={5}
                    bW={1}
                    textWidth={'30%'}
                    bColor={COLORS.BORDER_COLOR}
                    text="Mailadres"
                    keyboardType="email-address"
                    placeholder="Vul je e-mailadres in "
                    mV={7}
                    value={values.email}
                    onChangeText={handleChange('email')}
                    onBlur={handleBlur('email')}
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    importantForAutofill="yes"
                    autoComplete="email"
                    errors={errors.email}
                    touched={touched.email}
                    // autoComplete='email'
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                    // editable={!sendOTP}
                  />
                  {/* <Input
                    IconLeft={null}
                    bgColor={sendOTP ? COLORS.BREAK : COLORS.WHITE}
                    IconRight={() => (
                      <Image
                        source={require('../../../assets/images/CallLight.png')}
                      />
                    )}
                    bR={5}
                    bW={1}
                    bColor={COLORS.BORDER_COLOR}
                    text="Telefoonnummer"
                    mV={7}
                    maxLength={10}
                    value={values.phoneNumber}
                    keyboardType="numeric"
                    onChangeText={handleChange('phoneNumber')}
                    onBlur={handleBlur('phoneNumber')}
                    placeholder="GSM of telefoonnummer"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.phoneNumber}
                    textWidth={'50%'}
                    touched={touched.phoneNumber}
                    importantForAutofill="yes"
                    autoComplete="tel"
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                    // editable={!sendOTP}
                  /> */}
                  <Text
                    style={{
                      width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                      color: COLORS.INACTIVE,
                      fontFamily: FONTS.ROBOTO_MEDIUM,
                      fontWeight: '400',
                      lineHeight: 14,
                      fontSize: 12,
                      textAlign: 'left',
                      alignSelf: 'center',
                      marginVertical: 5,
                    }}>
                    Vooraleer we een account aanmaken, moet je je mailadres
                    verifiëren. Klik op 'Verifieer uw mail' en u ontvangt van
                    ons een mail met daarin een code die u in het veld hieronder
                    moet opgeven. Klik vervolgens op 'code verifiëren'.
                  </Text>
                  <View
                    style={{
                      width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                      alignSelf: 'center',
                      justifyContent: 'space-between',
                      flexDirection: 'row',
                      marginRight: 15,
                    }}>
                    <Button
                      bColor={!showOPT && isValid ? COLORS.DARK_BLUE : COLORS.DARK_BLUE}
                      bgColor={!showOPT && isValid ? COLORS.DARK_BLUE : COLORS.WHITE}
                      textColor={!showOPT && isValid ? COLORS.WHITE : COLORS.DARK_BLUE}
                      bW={1}
                      text={'Verifieer uw mail'}
                      // onPress={() => handleSubmit() }
                      // setIsVisible(true);}
                      onPress={() => {
                        handleSubmit();
                      }}
                      disabled={!isValid}
                      textSize={15}
                      w={DIMENSIONS.SCREEN_WIDTH * 0.4}
                      bR={30}
                      pH={1}
                      // pV={10}
                    />
                    {showOPT && (
                      <TouchableOpacity
                        disabled={resendDisabled}
                        onPress={() => handleSubmit()}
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
              );
            }}
          </Formik>
          {showOPT && (
            <>
              <HorizontalLine
                width={DIMENSIONS.SCREEN_WIDTH * 0.9}
                mV={20}
                height={2}
              />
              <View>
                <Text
                  style={{
                    fontFamily: FONTS.ROBOTO_REGULAR,
                    fontSize: 12,
                    color: COLORS.INACTIVE,
                    marginLeft: 25,
                    marginBottom: 10,
                  }}>
                  Vul hier de code in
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
                <Button
                  onPress={() => VERIFY_OTP()}
                  bgColor={COLORS.DARK_BLUE}
                  // text={'Verifieer uw mail'}
                  text={'Code verifiëren'}
                  textColor={COLORS.WHITE}
                  textSize={15}
                  w={DIMENSIONS.SCREEN_WIDTH * 0.4}
                  bR={30}
                  pH={20}
                  pV={10}
                  alignSelf="flex-start"
                  mH={20}
                />
              </View>
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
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
export default Register1;
