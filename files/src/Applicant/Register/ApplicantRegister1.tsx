import React, {useRef, useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ToastAndroid,
  Pressable,
  StatusBar,
  Image,
  ActivityIndicator,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Logo from '../../../assets/svgs/logoSmall.js';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants/index';
import {LoginID} from '../../../assets/svgs/LoginID.js';
import Button from '../../../components/Button';
import LoginInput from '../../../components/LoginInput';
import {Lock} from '../../../assets/svgs/Lock.js';
import {Formik} from 'formik';
import * as yup from 'yup';
import {Lock2} from '../../../assets/svgs/Lock2.js';
import HorizontalLine from '../../../components/HorizontalLine';
import {
  setIsAuthorized,
  setBelgiumPosCode,
  setServices,
  setUserID,
  setProfileDetails,
  setCountry,
  setWebsiteLink,
  setAccountEnable,
  setFilters,
  setLeadsData,
  setUserType,
  setMainCategories,
  setCompanyList,
  setApplicantProfileDetails,
  setCategoriesList,
} from '../../../redux/actions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RequestAPI from '../../../api/RequestAPI';
import {API, APPLICANT_API} from '../../../api/api';
import {useDispatch, useSelector} from 'react-redux';
import DropDownPicker from 'react-native-dropdown-picker';
import axios from 'axios';
import Config from 'react-native-config';
import {PLATFORM_IOS} from '../../../constants/DIMENSIONS.js';
import Toast from 'react-native-toast-message';
import CheckBox from '../../../components/CheckBox';

const PasswordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
const ValidateSchema = yup.object().shape({
  id: yup.string().email('E-mailadres vereist').required('E-mailadres vereist'),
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
const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
// create a component
const ApplicantRegister1 = (props: any) => {
  const {navigation, route} = props;
  const [showPassword, setShowPassword] = useState(true);
  const [showConfirmPassword, setShowConfirmPassword] = useState(true);
  const {userID, belgiumPostCodes} = useSelector((state): any => state);
  const dispatch = useDispatch();
  const [loader, setLoader] = useState(false);
  const [privacyPolicy, setPrivacyPolicy] = useState(false);

  useEffect(() => {
    fcmtoken();
  }, []);
  const fcmtoken = async () => {
    const fcmToken = await AsyncStorage.getItem('fcmToken');
    console.log(fcmToken);
  };

  const setLogin = async (values: string) => {
    // const data = JSON.stringify({...values});
    console.log('data+userID', userID);
    await AsyncStorage.setItem('isAuthorized', values.toString());
    // getProfileDetails();
    getApplicantProfileDetails(userID);
  };

  const sendData = async (values: any, action: any) => {
    try {
      setLoader(true);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      let payload = new FormData();
      payload.append('email', values.id);
      payload.append('key', Config.REACT_APP_API_KEY);
      payload.append('password', values.password);

      const res = await axios({
        url: APPLICANT_API.REGISTER,
        data: payload,
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log(res.data);
      if (res.data.email == 'Dit mailadres zit reeds in ons systeem') {
        setLoader(false);
        Toast.show({
          type: 'iPhone',
          text1:
            'Dit e-mailadres staat al in ons systeem. Log alsjeblieft in!!!',
          props: {numberLines: 2},
        });
        return;
      }
      if (res.data.message == 'Not permited') {
        setLoader(false);
        Toast.show({
          type: 'iPhone',
          text1: 'Inloggegevens komen niet overeen',
        });
        action.resetForm();
        return;
      }
      if (res.data) {
        console.log('DATA', res.data);
        dispatch(setUserID(res.data.user_id));
        dispatch(setAccountEnable(res.data.disable == 0 ? true : false));
        await AsyncStorage.setItem('userID', res.data.user_id.toString());
        setLogin(res.data.user_id);
        // Pass the response data to the payment page
        // dispatch(loginSuccess(res.data));
      }
    } catch (error) {
      console.log('DATA EE', error);
      setLoader(false);
      // ToastAndroid.show('ERROR', ToastAndroid.SHORT);
    }
  };

  const showCompanies = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: APPLICANT_API.SET_FILTERS,
        method: 'POST',
      });
      if (res) {
        // dispatch(setCompanyList(res.data));
        showCategories();
      }
    } catch (error) {
      showCategories();
      console.log('ERRRR', error);
    }
  };
  const showCategories = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: APPLICANT_API.SHOW_FILTERS,
        method: 'GET',
      });
      if (res.data) {
        dispatch(setCategoriesList(res.data));
        getMainCategories();
      }
    } catch (error) {
      getMainCategories();
      console.log('ERRRR', error);
    }
  };
  const getMainCategories = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: APPLICANT_API.GET_MAIN_CATEGORIES,
        method: 'GET',
      });
      if (res) {
        // const newData: any = Object.entries(res.data.main_category_list).map(
        //   ([key, value]) => ({
        //     label: key,
        //     value: value,
        //   }),
        // );
        dispatch(setMainCategories(res.data.main_category_list));
        dispatch(setIsAuthorized(true));
        dispatch(setUserType('APPLICANT'));
        Toast.show({type: 'iPhone', text1: 'Welkom'});
        // getLeads();
      }
    } catch (error) {
      console.log('ERRRR', error);
    }
  };

  const getApplicantProfileDetails = async (user_id: string) => {
    try {
      // const user_id = await AsyncStorage.getItem('userID');
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: APPLICANT_API.APPLICANT_PROFILE + '/' + user_id,
        method: 'GET',
      });
      if (res.data) {
        console.log('Applicant Profile');
        dispatch(setApplicantProfileDetails(res.data));
        dispatch(setCountry(res.data?.user_details?.country_type));
        (res.data?.user_details?.website != null ||
          res.data?.user_details?.website != undefined ||
          res.data?.user_details?.website != '') &&
          dispatch(setWebsiteLink('https://vakmangids.com/'));
        showCompanies();
      }
    } catch (error) {
      showCompanies();
      console.log('ERRRR', error);
    }
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <StatusBar />
      <View
        style={{
          height: DIMENSIONS.SCREEN_HEIGHT * 0.15,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Logo width={180} height={54} />
      </View>
      <Formik
        initialValues={{id: '', password: '', confirmPassword: ''}}
        validationSchema={ValidateSchema}
        onSubmit={(values, action) => {
          console.log('VALUES', values);
          if (privacyPolicy) {
            sendData(values, action);
          } else {
            Toast.show({type: 'iPhone', text1: 'Voer ons privacybeleid in'});
            action.resetForm();
          }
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
                  marginVertical: 10,
                  marginHorizontal: 25,
                }}>
                Maak gratis een account om uw aanvraag zelf te beheren.
              </Text>
              <LoginInput
                IconLeft={LoginID}
                bgColor={COLORS.LIGHT_BLUE}
                bR={50}
                mV={7}
                text="Mailadres"
                keyboardType="email-address"
                placeholder="Vul je e-mailadres in"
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
              <LoginInput
                importantForAutofill="yes"
                autoComplete="password"
                IconLeft={Lock}
                bgColor={COLORS.LIGHT_BLUE}
                bR={50}
                passwordInputIcon={showPassword}
                passwordInput={true}
                pasButton={() => setShowPassword(!showPassword)}
                text="Wachtwoord kiezen"
                mV={7}
                secureTextEntry={showPassword}
                value={values.password}
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                placeholder="Voer uw wachtwoord in"
                placeholderTextColor={COLORS.PLACEHOLDER}
                errors={errors.password}
                touched={touched.password}
                style={{
                  color: COLORS.BLACK,
                  fontFamily: FONTS.ROBOTO_BLACK,
                  fontWeight: '500',
                }}
              />
              <LoginInput
                importantForAutofill="yes"
                autoComplete="password"
                IconLeft={Lock}
                bgColor={COLORS.LIGHT_BLUE}
                bR={50}
                passwordInputIcon={showConfirmPassword}
                passwordInput={true}
                pasButton={() => setShowConfirmPassword(!showConfirmPassword)}
                text="Wachtwoord bevestigen"
                mV={7}
                secureTextEntry={showConfirmPassword}
                value={values.confirmPassword}
                onChangeText={handleChange('confirmPassword')}
                onBlur={handleBlur('confirmPassword')}
                placeholder="Voer uw wachtwoord in"
                placeholderTextColor={COLORS.PLACEHOLDER}
                errors={errors.confirmPassword}
                touched={touched.confirmPassword}
                style={{
                  color: COLORS.BLACK,
                  fontFamily: FONTS.ROBOTO_BLACK,
                  fontWeight: '500',
                }}
              />

              <CheckBox
                errors={'Controleer het privacybeleid om door te gaan'}
                radioColor={COLORS.DARK_BLUE}
                selected={privacyPolicy}
                setSelected={(value: any) => setPrivacyPolicy(value)}
                textSize={12}
                pH={0}
                value="Door dit formulier te gebruiken, gaat u akkoord met onze privacy- en cookiebeleid en algemene voorwaarden."
              />
              <View
                style={{
                  width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                  alignSelf: 'center',
                  justifyContent: 'space-between',
                  flexDirection: 'row',
                }}>
                <View style={{flexDirection: 'row'}}>
                  <Button
                    bgColor={COLORS.DARK_BLUE}
                    text={'Account aanmaken'}
                    onPress={() => handleSubmit()}
                    disabled={!isValid}
                    textColor={COLORS.WHITE}
                    textSize={15}
                    w={DIMENSIONS.SCREEN_WIDTH * 0.5}
                    bR={30}
                    pH={20}
                    pV={10}
                  />
                  {loader && (
                    <ActivityIndicator
                      color={COLORS.DARK_BLUE}
                      size={'small'}
                    />
                  )}
                </View>
              </View>
            </>
          );
        }}
      </Formik>
      <HorizontalLine />
      <View style={{alignItems: 'center'}}>
        <Text
          style={{
            color: COLORS.LIGHT_GREY,
            fontSize: 13,
            fontFamily: FONTS.ROBOTO_MEDIUM,
            marginBottom: 10,
          }}>
          Heeft u al een account?
        </Text>

        <Button
          bColor={COLORS.DARK_BLUE}
          bgColor={COLORS.WHITE}
          textColor={COLORS.DARK_BLUE}
          text={'Inloggen'}
          onPress={() => navigation.navigate('Login')}
          w={DIMENSIONS.SCREEN_WIDTH * 0.6}
          bR={30}
          pH={20}
          pV={10}
          bW={1}
        />
      </View>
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
});

//make this component available to the app
export default ApplicantRegister1;
