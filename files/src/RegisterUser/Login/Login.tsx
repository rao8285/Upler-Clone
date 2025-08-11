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
  Platform,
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
  setApplicantProfileDetails,
  setApplicantLeads,
  setCompanyList,
  setCategoriesList,
  setSubscriptionPlans,
  setCurrentSubscription,
  setDowngradeSubscription,
  setApplicantEmail,
  setEmail,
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
import {useIsFocused} from '@react-navigation/native';
import {requestUserPermission} from '../../../../index.js';

const ValidateSchema = yup.object().shape({
  id: yup.string().email('E-mailadres vereist').required('E-mailadres vereist'),
  password: yup.string().required('Voer uw wachtwoord in'),
});
const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
// create a component
const Login = (props: any) => {
  const {navigation, route} = props;

  const t = useSelector((state: any) => state.getSelectedLanguageContext);
  const [showPassword, setShowPassword] = useState(true);
  // const {userID, belgiumPostCodes} = useSelector((state): any => state);
  const userID = useSelector((state: any) => state.userID);
const belgiumPostCodes = useSelector((state: any) => state.belgiumPostCodes);

  const dispatch = useDispatch();
  const [loader, setLoader] = useState(false);
  const [token, setToken] = useState('');
  let fcmToken: any = '';
  const setLogin = async (values: string, userType: string) => {
    // const data = JSON.stringify({...values});
    console.log('data+userID', userID);
    await AsyncStorage.setItem('isAuthorized', values.toString());
    userType == 'applicant'
      ? getMainCategories(values)
      : getProfileDetails(values);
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
        dispatch(setIsAuthorized(true));
        navigation.navigate('ApplicantBottomTabs');
        Toast.show({type: 'iPhone', text1: 'Welkom'});
      }
    } catch (error) {
      console.log('ERRRR', error);
    }
  };
  const Focused = useIsFocused();
  useEffect(() => {
    if (Focused) requestUserPermission();
  }, [Focused]);
  const getApplicantLeads = async (user_id: string) => {
    try {
      // const user_id = await AsyncStorage.getItem('userID');
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: APPLICANT_API.MY_LEADS + '/' + user_id,
        method: 'GET',
      });
      if (res.data?.message != 'You have not entered any lead') {
        const sortedData = res.data?.lead_details.sort(
          (a: any, b: any) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
        );
        console.log('HAS Applicant LEADS');
        dispatch(setApplicantLeads(sortedData));
        getApplicantProfileDetails(user_id);
      } else {
        dispatch(setApplicantLeads([]));
        getApplicantProfileDetails(user_id);
      }
    } catch (error) {
      getApplicantProfileDetails(user_id);
      console.log('ERRRR APPLICANT LEADS', error);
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
      }
    } catch (error) {
      console.log('ERRRR', error);
    }
  };

  const getPlans = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.GET_PLANS + `/${userID}`,
        method: 'GET',
      });
      if (res.data) {
        console.log('PLANSSS==============================', res.data.length);
        dispatch(setSubscriptionPlans(res.data?.subscription_plan));
        if (res.data?.current_subscription_plan != null) {
          dispatch(setCurrentSubscription(res.data?.current_subscription_plan));
        } else {
          dispatch(setCurrentSubscription([]));
        }
      }
    } catch (error) {
      console.log('PALNSSSSSS ERRR', error);
    }
  };

  const getMainCategories = async (user_id: string) => {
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
        console.log('MAIN_CATEGORIES');
        dispatch(setMainCategories(res.data.main_category_list));
        // showCompanies();
        showCategories();
        getApplicantLeads(user_id);
      }
    } catch (error) {
      console.log('ERRRR', error);
    }
  };

  const login = async (values: any) => {
    try {
      fcmToken = await AsyncStorage.getItem('fcmToken');
      console.log('TOKEN ON LOGIN', fcmToken);
      setLoader(true);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      let payload = new FormData();
      payload.append('email', values.id);
      payload.append('key', Config.REACT_APP_API_KEY);
      payload.append('password', values.password);
      payload.append('firebase_token', fcmToken);
      payload.append('application_platform', Platform.OS);

      const res = await axios({
        url: API.LOGIN,
        data: payload,
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (res.data.message == 'Credentials not matched') {
        setLoader(false);
        Toast.show({
          type: 'iPhone',
          text1: 'Inloggegevens komen niet overeen',
        });
        // : ToastAndroid.show(
        //     'Inloggegevens komen niet overeen',
        //     ToastAndroid.SHORT,
        //   );
        return;
      }
      if (res.data) {
        console.log('DATA', res.data);
        dispatch(setUserID(res.data.user_id));
        dispatch(setApplicantEmail(values.id));
        dispatch(setAccountEnable(res.data.disable == 0 ? true : false));
        dispatch(
          setUserType(
            res.data.user_type == 'applicant'
              ? 'APPLICANT'
              : res.data.user_type == 'admin'
              ? 'ADMIN'
              : 'REG_USER',
          ),
        );
        res.data.user_type != 'applicant' &&
          res.data.user_type != 'admin' &&
          dispatch(setEmail(res.data?.email));
        await AsyncStorage.setItem('userID', res.data.user_id.toString());
        res.data.user_type == 'admin'
          ? navigation.navigate('AdminBottomTabs')
          : setLogin(res.data.user_id, res.data.user_type);
        res.data.user_type == 'admin' && dispatch(setIsAuthorized(true));
        // Pass the response data to the payment page
        // dispatch(loginSuccess(res.data));
      }
    } catch (error) {
      console.log('DATA EE', error);
      setLoader(false);
      // ToastAndroid.show('ERROR', ToastAndroid.SHORT);
    }
  };

  const getProfileDetails = async (user_id: string) => {
    try {
      // const user_id = await AsyncStorage.getItem('userID');
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.PROFILE + '/' + user_id,
        method: 'GET',
      });
      if (res) {
        dispatch(setProfileDetails(res.data));
        dispatch(setCountry(res.data?.user_details?.country_type));
        (res.data?.user_details?.website != null ||
          res.data?.user_details?.website != undefined ||
          res.data?.user_details?.website != '') &&
          dispatch(setWebsiteLink('https://vakmangids.com/'));
        Toast.show({type: 'iPhone', text1: t['Welkom']});
        // : ToastAndroid.show('Welkom', ToastAndroid.SHORT);

        
        getFilters();
        getPlans();
      }
    } catch (error) {
      
        getFilters();
        getPlans();
      console.log('ERRRR', error);
    }
  };

  const getLeads = async () => {
    try {
      console.log('sLEads', userID);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        // url: API.GET_LEADS  + '/' + userID,
        url: API.GET_LEADS + '/' + userID,
        method: 'GET',
      });
      if (res) {
        dispatch(setLeadsData(res.data?.leads));
        console.log('DATA LEADS');
        if (res.data?.current_subscription_plan != null) {
          dispatch(setCurrentSubscription(res.data?.current_subscription_plan));
        } else {
          dispatch(setCurrentSubscription([]));
        }
        if (res.data?.future_subscription_plan != null) {
          dispatch(
            setDowngradeSubscription(res.data?.future_subscription_plan),
          );
        } else {
          dispatch(setDowngradeSubscription([]));
        }
        getFilters();
        getPlans();
      }
    } catch (error) {
      getPlans();
      getFilters();
      console.log('ERRRR LEADS', error);
    }
  };
  const getFilters = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.FILTERS + `?user_id=${userID}`,
        // url: API.FILTERS  + '/' + userID,
        method: 'GET',
      });
      if (res) {
        console.log('HAS FILTERS DATA');
        dispatch(setFilters(res.data));
        setLoader(false);
        navigation.navigate('BottomTabs');
        dispatch(setIsAuthorized(true));
      }
    } catch (error) {
      console.log('ERRRR Filters', error);
      setLoader(false);
    }
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <StatusBar />
      <View
        style={{
          height: DIMENSIONS.SCREEN_HEIGHT * 0.25,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Image
          source={require('../../../assets/images/image.png')}
          resizeMode="contain"
          style={{width: DIMENSIONS.SCREEN_WIDTH * 0.6, alignSelf: 'center'}}
        />
      </View>
      <Formik
        initialValues={{id: '', password: ''}}
        validationSchema={ValidateSchema}
        onSubmit={values => {
          console.log('VALUES', values);
          login(values);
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
                }}>
                {t['Inloggen']}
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
                placeholderTextColor={COLORS.LIGHT_GREY}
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
                text="Wachtwoord"
                mV={7}
                secureTextEntry={showPassword}
                value={values.password}
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                placeholder="Voer uw wachtwoord in"
                placeholderTextColor={COLORS.LIGHT_GREY}
                errors={errors.password}
                touched={touched.password}
                style={{
                  color: COLORS.BLACK,
                  fontFamily: FONTS.ROBOTO_BLACK,
                  fontWeight: '500',
                }}
              />
              {/* <Recaptcha
                ref={recaptcha}
                siteKey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"
                baseUrl="testcrm.vakmangids.be"
                onVerify={onVerify}
                onExpire={onExpire}
                size="normal"
              />
              <Pressable onPress={send}>
                <Text style={{textAlign: 'center'}}>RECAPTCHA</Text>
              </Pressable> */}
              <View
                style={{
                  width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                  alignSelf: 'center',
                  justifyContent: 'space-between',
                  flexDirection: 'row',
                }}>
                <View
                  style={{
                    flexDirection: 'row',
                    width: DIMENSIONS.SCREEN_WIDTH * 0.5,
                  }}>
                  <Button
                    bgColor={COLORS.DARK_BLUE}
                    text={'Inloggen'}
                    onPress={() => handleSubmit()}
                    disabled={!isValid}
                    textColor={COLORS.WHITE}
                    textSize={15}
                    w={DIMENSIONS.SCREEN_WIDTH * 0.3}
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
                {/* <Text>{token}</Text> */}
                <TouchableOpacity
                  onPress={() => navigation.navigate('ForgotPassword')}
                  style={{
                    width: DIMENSIONS.SCREEN_WIDTH * 0.4,
                    alignSelf: 'center',
                    justifyContent: 'center',
                    flexDirection: 'row',
                  }}>
                  <Lock2 />
                  <Text
                    style={{
                      color: COLORS.INACTIVE,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      marginLeft: 5,
                      marginVertical: 2,
                    }}>
                    {/* {t['']} */}
                    Wachtwoord resetten
                  </Text>
                </TouchableOpacity>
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
          {/* {t['Heb_je_nog_geen_account_Registreer_je_bedrijf']} */}
          Heb je nog geen account? Registreer je bedrijf
        </Text>

        <Button
          bColor={COLORS.DARK_BLUE}
          bgColor={COLORS.WHITE}
          textColor={COLORS.DARK_BLUE}
          text={'Uw bedrijf registreren'}
          // onPress={() => navigation.navigate('Register3')}
          onPress={() => navigation.navigate('Register1')}
          // onPress={() => navigation.navigate('AdminRefunds')}
          w={DIMENSIONS.SCREEN_WIDTH * 0.6}
          bR={30}
          pH={20}
          pV={10}
          bW={1}
        />
      </View>
      {/* <Text
        selectable={true}
        style={{
          color: 'black',
          fontSize: 14,
          marginHorizontal: 50,
          marginTop: 10,
        }}>
        {token ? token : ''}
      </Text> */}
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
export default Login;
