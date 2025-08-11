import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ToastAndroid,
  TextInput,
  ScrollView,
  Image,
  LogBox,
  useColorScheme,
  KeyboardAvoidingView,
  StatusBar,
  Platform,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants/index';
import * as yup from 'yup';
import Header from '../../../components/Header';
import TopTabs from './TopTabs';
import {Formik, useFormik, useFormikContext, withFormik} from 'formik';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import {HeaderQ} from '../../../assets/svgs/HeaderQ.js';
import HorizontalLine from '../../../components/HorizontalLine';
import Radio from '../../../components/Radio';
import {Dropdown, MultiSelect} from 'react-native-element-dropdown';
import CheckBox from '../../../components/CheckBox';
import RequestAPI from '../../../api/RequestAPI';
import {API} from '../../../api/api';
import ActivityLoader from '../../../components/ActivityLoader';
import {useDispatch, useSelector} from 'react-redux';
import Accordian from '../../../components/Accordian';
import axios from 'axios';
import Config from 'react-native-config';
import {
  setCountry,
  setCurrentSubscription,
  setDowngradeSubscription,
  setFilters,
  setIsAuthorized,
  setLeadsData,
  setProfileDetails,
  setServices,
  setSubscriptionPlans,
  setUserID,
  setUserType,
} from '../../../redux/actions';
import DropDownPicker from 'react-native-dropdown-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {PLATFORM_IOS} from '../../../constants/DIMENSIONS';
import Toast from 'react-native-toast-message';
// import Multiselect from 'multiselect-react-dropdown';
LogBox.ignoreLogs(['VirtualizedList']);
const ValidateSchema = yup.object().shape({
  radio: yup.string().required('Selecteer 1 optie'),
  country: yup.string().required('Selecteer 1 optie'),
  postCode: yup.string().required('vul a.u.b. uw postcode in'),
  street: yup.string().required('Vul uw straatnaam in'),
  houseNumber: yup.string().required('Vul hier uw bedrijfsnaam in'),
  radius: yup.string().required('Vul uw achternaam in'),
  // vat: yup
  //   .string()
  //   // .matches(/^(BE)(\d{10}$)|(NL)(\d{9}B\d{2})/, 'Vul a.u.b. uw btw-nummer in')
  //   .required('vul uw  cijfers van uw BTW nummer in'),
  phoneNumber: yup
    .string()
    // .min(10, 'De lengte van het telefoonnummer moet > 10 zijn')
    .required('GSM of telefoonnummer'),
});
// services: yup.array().required('Vul hier uw bedrijfsnaam in'),
// localAuthority: yup.string().required('Kies uw lokale autoriteit'),
// website: yup.string(),
// create a component
// interface MyFormik {
//   postCode: string
// }
const translation = {
  SEARCH_PLACEHOLDER: 'Zoeken...',
  SELECTED_ITEMS_COUNT_TEXT: {
    1: '1 selectie',
    n: `{count} selecties`,
  },
};
let fcmToken: any = '';
const inputs = Array(6).fill(0);
const Register3 = (props: any) => {
  const theme = useColorScheme();
  const isDark = theme === 'dark';
  const Bref = useRef(null);

  const {navigation, route} = props;
  const {data} = route?.params;
  const dispatch = useDispatch();
  const [loader, setLoader] = useState(false);
  const {belgiumPostCodes, services, userID} = useSelector(
    (state: any) => state,
  );
  const [websiteEditable, setWebsiteEditable] = useState(false);
  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  const [privacyPolicy, setPrivacyPolicy] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(false);
  const [wNotifications, setWNotifications] = useState(false);
  const [postCodes, setPostCodes] = useState([]);
  const [allServices, setAllServices] = useState([]);
  const [activities, setActivities] = useState([]);
  const [local, setLocal] = useState('');
  const [prevData, setPrevData] = useState<any>([]);
  const [website, setWebsite] = useState('');
  const [open, setOpen] = useState(false);
  const flatListRef = useRef(null);
  const [showBelgium, setShowBelgium] = useState<boolean>();
  const [postcode, setPostcode] = useState('');
  const [sendOTP, setSendOTP] = useState(false);
  const [otpValue, setOtpValue] = useState([]);
  const [postcodeError, setPostcodeError] = useState('');
  const [vatError, setVATError] = useState('');
  const [vat, setVat] = useState('');
  const [vat2, setVat2] = useState('');
  const [checker, setChecker] = useState(false);
  const [otpTimer, setOtpTimer] = useState(10);
  const [showResend, setShowResend] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(true);
  const [verified, setVerified] = useState(false);

  const inputRef: any = inputs.map(x => useRef(null));

  let data2: Array<any> = [];
  const renderLabel = () => {
    if (value || isFocus) {
      return <Text style={styles.label}>Kies uw postcode</Text>;
    }
    return null;
  };
  useEffect(() => {
    const newData: any = Object.entries(belgiumPostCodes).map(
      ([key, value]) => ({
        label: value,
      }),
    );
    setPostCodes(newData);
    data2.push(data);
    // data2.push([]);
    setPrevData(data2[0]);
    console.log('PREV', privacyPolicy);
    console.log('PREV', prevData);
  }, []);

  const Tabs = [
    {
      id: 1,
      name: 'Contactinformatie',
      active: false,
      completed: true,
    },
    {
      id: 2,
      name: 'Wachtwoord',
      active: false,
      completed: true,
    },
    {
      id: 3,
      name: `Bedrijfsgegevens`,
      active: true,
      completed: false,
    },
  ];
  const RadioData = [
    {
      id: 1,
      value: 'Nee',
    },
    {
      id: 2,
      value: 'Ja',
    },
  ];
  const CountryRadioData = [
    {
      id: 1,
      value: 'België',
    },
    {
      id: 2,
      value: 'Nederland',
    },
  ];

  useEffect(() => {
    if (services.length < 1) getServices();
    else setAllServices(services);
    // console.log('belgi', services);
  }, [services]);
  const getServices = async () => {
    try {
      RequestAPI.makeRequest(API.GET_SERVICES, '', {}, (res: any) => {
        if (!res.error) {
          const newData: any = Object.entries(res.data).map(([key, value]) => ({
            label: value,
            value: value,
            key: key,
          }));
          console.log('DATA', res);
          console.log('DATA', ...newData);
          dispatch(setServices(newData));
          setAllServices(newData);
        } else {
          console.log('DATA', res.error);
        }
      });
    } catch (error) {
      console.log('DATA', error);
    }
  };

  const setLocalAuthority = async (postcode: string) => {
    try {
      console.log('asdads', postcode);
      RequestAPI.getRequest(
        !showBelgium
          ? `${API.SELECT_BELGIUM_POSTCODE}?zipcode=${postcode}`
          : `${API.SELECT_NETHERLAND_POSTCODE}?nl_zipcode=${postcode}`,
        '',
        {},
        {},
        (res: any) => {
          if (!res.error) {
            if (res.data.message == 'Invalid Postcode') {
              setPostcodeError('Ongeldige postcode');
              setLocal('');
              setPostcode('');
            } else {
              console.log('RESS', res.data);
              setPostcodeError('');
              setLocal(res.data[0]);
            }
          } else {
            console.log('DATA', res.error);
            setPostcodeError('');
            setLocal('');
            setPostcode('');
          }
        },
      );
    } catch (err) {
      console.log('ERR CITY', err);
    }
  };
  const setVAT = async (vats: string) => {
    try {
      console.log('asdads', vats);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      showBelgium &&
        console.log(`${API.NETHERLANDS_VAT}/${'NL' + vat + 'B' + vats}`);
      const res = await axios({
        url: !showBelgium
          ? `${API.BELGIUM_VAT}/${vats}`
          : `${API.NETHERLANDS_VAT}/${'NL' + vat + 'B' + vats}`,
        method: 'get',
      });
      if (res.data) {
        console.log('RESS', res.data);
        if (res.data.message == 'failed') {
          setVATError('Ongeldige BTW nummer');
          setChecker(true);
        } else {
          console.log('RESS', res.data);
          setVATError('');
          setChecker(false);
        }
      }
    } catch (err) {
      setChecker(true);
      console.log('ERR CITY', err);
      setVATError('Ongeldige BTW nummer');
    }
  };
  const sendData = async (values: any) => {
    let payload = new FormData();
    const referralToken = await AsyncStorage.getItem('referralToken');
    console.log('TOKENNNN FOR REFERRAL', referralToken);
    if (activities.length < 0) {
      console.log('Please select atleast 1 category');
      ToastAndroid.show('Selecteer minimaal 1 categorie', ToastAndroid.SHORT);
    }
    // for (var i = 0; i < activities.length; i++) {
    //   console.log('ARRAY', activities[i]);
    //   payload.append('sub_category[]', activities[i]);
    // }
    payload.append('first-name', prevData.firstName);
    payload.append('last-name', prevData.lastName);
    payload.append('phone', values.phoneNumber);
    payload.append('password', prevData.password);
    payload.append('business-name', prevData.companyName);
    // payload.append('email', 'sahilpahat12@gmail.com');
    payload.append('email', prevData.email);
    payload.append('country_type', showBelgium ? '1_nl' : '1_bl');
    payload.append('street', values.street);
    payload.append('zip_code', values.postCode);
    payload.append('city', local);
    payload.append('radius', values.radius);
    payload.append('web', 0);
    payload.append('website', website);
    payload.append('allow_push_notification', 1);
    payload.append('agreement', 1);
    payload.append('number', values.houseNumber);
    payload.append('categories', activities.join(','));
    verified && payload.append('number_validate', showBelgium ? '1' : '2');
    // payload.append('token', '146786614');
    payload.append('token', referralToken);
    if (showBelgium) {
      payload.append('ntherland_vat', vat);
      payload.append('ntherland_vat_b', vat2);
      payload.append('vat', '');
    } else payload.append('vat', vat);

    console.log('LOGS', payload);
    try {
      setLoader(true);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.REGISTER,
        data: payload,
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log('Test Data', res.data);
      if (res.data.message == 'Registered Successfully') {
        // setLoader(false);
        dispatch(setUserType('REG_USER'));
        const data = JSON.stringify({...values});
        console.log(data);
        await AsyncStorage.setItem('isAuthorized', data);
        Toast.show({
          type: 'iPhone',
          text1: 'Registratie succesvol afgerond',
        });
        // navigation.navigate('BottomTabs');
        // login();

        login();
      } else {
        Toast.show({
          type: 'iPhone',
          text1: 'Registratie fout!!! Controleer alle velden',
        });
      }
    } catch (error) {
      setLoader(false);
      Toast.show({
        text1: 'Registratie kon niet worden voltooid. Probeer het opnieuw!!!',
        type: 'iPhone',
        props: {numberLines: 2},
      });
      console.log('SEND ERROR', error);
      // navigation.navigate('Register1');
    }
  };

  const login = async () => {
      fcmToken = await AsyncStorage.getItem('fcmToken');
      console.log('TOKEN ON LOGIN', fcmToken);
    try {
      setLoader(true);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      let payload = new FormData();
      payload.append('email', prevData.email);
      payload.append('key', Config.REACT_APP_API_KEY);
      payload.append('password', prevData.password);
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
      if (res.data) {
        dispatch(setUserID(res.data.user_id));
        await AsyncStorage.setItem('userID', res.data.user_id.toString());
        console.log('DATA', res.data);
        setLoader(false);
        getProfileDetails();
        getPlans();
      }
    } catch (error) {
      console.log('DATA EE', error);
      setLoader(false);
      getProfileDetails();
      getPlans();
    }
  };
  const getLeads = async (user_id: any) => {
    try {
      console.log('sLEads', user_id);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.GET_LEADS + '/' + userID,
        method: 'GET',
      });
      if (res) {
        dispatch(setLeadsData(res.data?.leads));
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
        console.log('DATA LEADS');
        // getFilters();
        setLoader(false);
        dispatch(setIsAuthorized(true));
        setTimeout(() => {
          navigation.navigate('BottomTabs');
        }, 4000);
      }
    } catch (error) {
      // getFilters();
      dispatch(setIsAuthorized(true));
      console.log('ERRRR Register LEADASDA', error);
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
        console.log('HAS FILTERS DATA', res.data);
        dispatch(setFilters(res.data));
        // setTimeout(() => {
        // }, 4000);
      }
    } catch (error) {
      console.log('ERRRR REGSITER FILTERS', error);
      setLoader(false);
    }
  };

  // const setLogin = async (values: any) => {
  //   const data = JSON.stringify({...values});
  //   console.log('data+userID', userID);
  //   await AsyncStorage.setItem('isAuthorized', data);
  //   dispatch(setIsAuthorized(true));
  //   getProfileDetails()
  // };

  const getProfileDetails = async () => {
    try {
      const user_id = await AsyncStorage.getItem('userID');
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.PROFILE + '/' + user_id,
        method: 'GET',
      });
      if (res) {
        console.log('REGISTER PROFILE', res.data);
        dispatch(setProfileDetails(res.data));
        dispatch(setCountry(res.data?.user_details?.country_type));
        // setLoader(false);
        getLeads(user_id);
      }
    } catch (error) {
      setLoader(false);
      console.log('ERRRRREGISTER PROFILE', error);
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
        console.log('PLANSSS', res.data.subscription_plan.length);
        dispatch(setSubscriptionPlans(res.data?.subscription_plan));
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
      }
    } catch (error) {
      console.log('PALNSSSSSS ERRR', error);
    }
  };

  const VERIFY_OTP = async (mobile: string) => {
    const otp = otpValue.join('');
    const code = showBelgium ? '31' : '32';
    // const code = '91';
    try {
      console.log(`${API.VERIFY_OTP}?mobile=${mobile}&otp=${otp}`);
      const payload = new FormData();
      payload.append('key', Config.REACT_APP_API_KEY);
      payload.append('phone', code + mobile);
      // payload.append('phone', '919873371012');
      payload.append('otp', otp);
      setLoader(true);
      const res = await axios({
        url: API.VERIFY_WHATSAPP_OTP,
        method: 'post',
        data: payload,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (res.data == 1) {
        setLoader(false);
        Toast.show({
          type: 'iPhone',
          text1: 'Otp is met succes geverifieerd',
        });
        setWNotifications(false);
        setVerified(true);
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
      console.log('DASJKdOIQad', valueCopy, valueCopy.join('').length);
      setOtpValue(valueCopy);
    },
    [otpValue],
  );

  const SendEmail = async (mobile: string, value: any) => {
    try {
      // const code = '91';
      const code = showBelgium ? '31' : '32';
      console.log(API.GET_WHATSAPP_OTP + mobile);
      setLoader(true);
      const payload = new FormData();
      payload.append('key', Config.REACT_APP_API_KEY);
      // payload.append('phone', '919873371012');
      payload.append('phone', code + mobile);
      payload.append('user_name', 'Sahil');
      // payload.append('key', prevData.firstName+' '+prevData.lastName)
      const res = await axios({
        url: API.GET_WHATSAPP_OTP,
        method: 'post',
        data: payload,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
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

        // useFormik({});
        // return;
      }
      // setShowOPT(true);
      if (res.data.message != 'Email ID already exist in our system') {
        setLoader(false);
        setWNotifications(value);
        setSendOTP(!sendOTP);
        console.log('data---------', res.data);
        setOtpValue([]);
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
        // setIsVisible(true);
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

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <StatusBar />
      <Header showRightButton={false} headerName="Vrijblijvend inschrijven" />
      <TopTabs data={Tabs} onPress={() => {}} activeOpacity={1} />
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={PLATFORM_IOS ? 'padding' : undefined}>
        <ScrollView
          keyboardDismissMode="interactive"
          showsVerticalScrollIndicator={false}
          // shouldRasterizeIOS
          keyboardShouldPersistTaps="handled">
          <Formik
            initialValues={{
              radio: 'Nee',
              radius: '',
              // vat: '',
              // vat2: '',
              street: '',
              houseNumber: '',
              postCode: '',
              country: 'België',
              phoneNumber: '',
            }}
            validationSchema={ValidateSchema}
            onSubmit={(values, action) => {
              console.log('VALUES', values);
              if (wNotifications && !verified) {
                Toast.show({
                  type: 'iPhone',
                  text1:
                    'Controleer alstublieft uw mobiele nummer voor WhatsApp-meldingen',
                  props: {
                    numberLines: 2,
                  },
                });
                // action.resetForm();
                // setWebsiteEditable(false);
                // setPrivacyPolicy(false);
                // setPushNotifications(false);
                // setLocal('');
                // setWebsite('');
                setWNotifications(false);
              } else {
                if (!checker && (vat.length != 0 || vat2.length != 0)) {
                  if (privacyPolicy) {
                    console.log('VALUES', privacyPolicy);
                    if (values.radio == 'Ja' && website == '') {
                      Toast.show({
                        type: 'iPhone',
                        text1: 'Voer uw websiteadres in',
                      });
                      action.resetForm();
                      setWebsiteEditable(false);
                      setPrivacyPolicy(false);
                      setPushNotifications(false);
                      setLocal('');
                      setWebsite('');
                      setVat('');
                      setVat2('');
                      setPostcode('');
                      setChecker(false);
                      if (!verified) {
                        setWNotifications(false);
                      }
                    }
                    if (pushNotifications) {
                      sendData(values);
                    } else {
                      PLATFORM_IOS
                        ? Toast.show({
                            type: 'error',
                            text1: 'Bevestig pushmeldingen',
                          })
                        : ToastAndroid.show(
                            'Bevestig pushmeldingen',
                            ToastAndroid.SHORT,
                          );
                      action.resetForm();
                      setWebsiteEditable(false);
                      setPrivacyPolicy(false);
                      setPushNotifications(false);
                      setLocal('');
                      setWebsite('');
                      setVat('');
                      setVat2('');
                      setPostcode('');
                      setChecker(false);
                      if (!verified) {
                        setWNotifications(false);
                      }
                    }
                  } else {
                    Toast.show({
                      type: 'iPhone',
                      text1: 'Voer ons privacybeleid in',
                    });
                    action.resetForm();
                    setWebsiteEditable(false);
                    setPrivacyPolicy(false);
                    setPushNotifications(false);
                    setLocal('');
                    setWebsite('');
                    setPostcode('');
                    setChecker(false);
                  }
                } else {
                  Toast.show({
                    type: 'iPhone',
                    text1: 'Vul uw btw-nummer in',
                  });
                  action.resetForm();
                  setWebsiteEditable(false);
                  setPrivacyPolicy(false);
                  setPushNotifications(false);
                  setLocal('');
                  setWebsite('');
                  setVat('');
                  setVat2('');
                  setPostcode('');
                  setChecker(false);
                }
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
              setFieldTouched,
              setFieldError,
              setFieldValue,
              isValid,
            }) => {
              return (
                <View style={{marginVertical: 20}}>
                  <View style={{marginHorizontal: PLATFORM_IOS ? 10 : 0}}>
                    <Text
                      style={{
                        color: COLORS.BLACK,
                        fontSize: 18,
                        marginLeft: 20,
                        fontWeight: 'bold',
                        marginBottom: 20,
                      }}>
                      Adresgegevens
                    </Text>
                    <Radio
                      data={CountryRadioData}
                      radioColor={COLORS.DARK_BLUE}
                      selected={!showBelgium ? 'België' : 'Nederland'}
                      setSelected={(val: any) => {
                        setLocal('');
                        setPostcode('');
                        setVat('');
                        setVat2('');
                        setFieldValue('vat', '');
                        setFieldValue('phoneNumber', '');
                        setFieldValue('country', val);
                        val === 'België'
                          ? setShowBelgium(false)
                          : setShowBelgium(true);
                      }}
                      heading="Kies uw land"
                      errors={errors.country}
                      touched={touched.country}
                      // disabled={true}
                    />
                  </View>
                  <Input
                    IconLeft={null}
                    bgColor={COLORS.WHITE}
                    IconRight={() => (
                      <Image
                        source={require('../../../assets/images/CallLight.png')}
                      />
                    )}
                    mobile
                    netherland_vat
                    country={showBelgium ? 'Netherlands' : 'Belgium'}
                    bR={5}
                    bW={1}
                    bColor={COLORS.BORDER_COLOR}
                    text="Telefoonnummer"
                    mV={7}
                    maxLength={10}
                    value={values.phoneNumber}
                    keyboardType="numeric"
                    onChangeText={handleChange('phoneNumber')}
                    onKeyPress={e => {
                      e.nativeEvent.key == 'Backspace' && verified
                        ? setVerified(false)
                        : null;
                    }}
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
                  />
                  {values.phoneNumber.length >= 9 && !verified ? (
                    <View>
                      <CheckBox
                        errors={undefined}
                        radioColor={COLORS.DARK_BLUE}
                        selected={wNotifications}
                        setSelected={(value: any) => {
                          verified
                            ? setWNotifications(value)
                            : value
                            ? SendEmail(values.phoneNumber, values)
                            : setWNotifications(value);
                        }}
                        textSize={12}
                        selected1=""
                        setSelected1={() => {}}
                        pH={0}
                        value="Door op deze knop te klikken, ga je akkoord met het ontvangen van WhatsApp-meldingen"
                      />
                      {wNotifications && !verified && (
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
                                  importantForAutofill="yes"
                                  ref={inputRef[i]}
                                  value={otpValue[i] ? `*` : ''}
                                  onChangeText={v => focusNext(i, v)}
                                  onKeyPress={e =>
                                    focusPrevious(e.nativeEvent.key, i)
                                  }
                                  keyboardType={'numeric'}
                                  maxLength={1}
                                  style={styles.otp}
                                  onSubmitEditing={() =>
                                    otpValue.length == 6
                                      ? VERIFY_OTP(values.phoneNumber)
                                      : ''
                                  }
                                />
                              );
                            })}
                          </View>
                          <View
                            style={{
                              flexDirection: 'row',
                              justifyContent: 'space-around',
                              width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                              marginBottom: 10,
                            }}>
                            <Button
                              onPress={() => VERIFY_OTP(values.phoneNumber)}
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
                            {wNotifications && (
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
                      )}
                    </View>
                  ) : values.phoneNumber.length >= 9 && verified ? (
                    <View
                      style={{
                        alignItems: 'center',
                        // backgroundColor: 'red',
                        width: DIMENSIONS.SCREEN_WIDTH * 0.6,
                        flexDirection: 'row',
                        marginLeft: 20,
                        marginBottom: 10,
                        marginTop: 5,
                      }}>
                      <Image
                        source={require('../../../assets/images/blue_tick.png')}
                        style={{
                          height: 20,
                          width: 20,
                        }}
                      />
                      <Text> Verified</Text>
                    </View>
                  ) : null}
                  <Input
                    IconLeft={null}
                    bgColor={COLORS.WHITE}
                    IconRight={null}
                    bR={5}
                    bW={1}
                    w="full"
                    bColor={COLORS.BORDER_COLOR}
                    text="Straatnaam"
                    mV={7}
                    textWidth={'75%'}
                    value={values.street}
                    onChangeText={handleChange('street')}
                    onBlur={handleBlur('street')}
                    placeholder="Bv. Dorpstraat"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.street}
                    touched={touched.street}
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                  />
                  <Input
                    IconLeft={null}
                    bgColor={COLORS.WHITE}
                    IconRight={null}
                    bR={5}
                    bW={1}
                    w="full"
                    textWidth={'80%'}
                    bColor={COLORS.BORDER_COLOR}
                    text="Huisnummer"
                    mV={7}
                    value={values.houseNumber}
                    onChangeText={handleChange('houseNumber')}
                    onBlur={handleBlur('houseNumber')}
                    placeholder="Bv. 161"
                    keyboardType="number-pad"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.houseNumber}
                    touched={touched.houseNumber}
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                  />
                  {/* <View
                  style={{
                    marginHorizontal: 20,
                    marginBottom: 10,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}> */}
                  {/* {showBelgium ? ( */}
                  <Input
                    IconLeft={null}
                    bgColor={COLORS.WHITE}
                    IconRight={null}
                    bR={5}
                    bW={1}
                    w="full"
                    textWidth={'50%'}
                    bColor={COLORS.BORDER_COLOR}
                    text="Vul je postcode in"
                    mV={10}
                    value={postcode}
                    onChangeText={(text: any) => {
                      // setPostcodeError(false)
                      setPostcode(text);
                      if (text.length == 4 && !showBelgium) {
                        setLocalAuthority(text);
                        setFieldValue('postCode', text);
                      }
                      if (text.length == 6 && showBelgium) {
                        setLocalAuthority(text);
                        setFieldValue('postCode', text);
                      }
                    }}
                    textContentType="postalCode"
                    autoCapitalize="characters"
                    // onBlur={handleBlur('postCode')}
                    placeholder={
                      !showBelgium
                        ? 'Postcode 1020 enz.'
                        : 'Postcode 9573PB,9573PA enz.'
                    }
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={undefined}
                    touched={postcode.length <= 0 ? true : false}
                    // onSubmitEditing={() => {
                    //   if (values.postCode.length == 6)
                    // }}
                    // onKeyPress={() => {
                    //   if (values.postCode.length == 6)
                    //     setLocalAuthority(values.postCode);
                    // }}
                    // multiline={true}
                    // numberOfLines={2}
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                  />
                  {postcodeError.length != 0 && (
                    <Text
                      style={{
                        color: 'red',
                        fontSize: 11,
                        textAlign: 'center',
                        marginBottom: 5,
                      }}>
                      {postcodeError}
                    </Text>
                  )}
                  {/* ) : (
                  <View style={styles.postCodeContainer}>
                    {renderLabel()}
                    <Dropdown
                      style={styles.dropdown}
                      placeholderStyle={styles.placeholderStyle}
                      selectedTextStyle={styles.selectedTextStyle}
                      inputSearchStyle={styles.inputSearchStyle}
                      iconStyle={styles.iconStyle}
                      data={postCodes}
                      search
                      maxHeight={300}
                      labelField="label"
                      valueField="label"
                      placeholder={
                        !isFocus ? 'Kies uw postcode' : values.postCode
                      }
                      keyboardAvoiding
                      searchPlaceholder="Zoeken..."
                      value={values.postCode}
                      onFocus={() => setIsFocus(true)}
                      onBlur={() => setIsFocus(false)}
                      onChange={(item: any) => {
                        setFieldValue('postCode', item.label);
                        setIsFocus(false);
                        setLocalAuthority(item.label);
                        setValue(item.label);
                      }}
                    />
                  </View>
                )} */}
                  <Input
                    IconLeft={null}
                    bgColor={'#E3E3E3'}
                    IconRight={null}
                    bR={5}
                    bW={1}
                    w="full"
                    textWidth={'30%'}
                    bColor={COLORS.BORDER_COLOR}
                    text="Gemeente"
                    mV={7}
                    value={local}
                    // onChangeText={handleChange('localAuthority')}
                    // onBlur={handleBlur('localAuthority')}
                    placeholder="Vul hier uw gemeente in"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    // errors={errors.localAuthority}
                    // touched={touched.localAuthority}
                    errors={undefined}
                    touched={true}
                    editable={false}
                    // multiline={true}
                    // numberOfLines={2}
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                  />
                  {/* </View> */}
                  <Input
                    IconLeft={null}
                    bgColor={COLORS.WHITE}
                    IconRight={() => (
                      <Image
                        source={require('../../../assets/images/Radius.png')}
                        style={{width: 40, height: 40}}
                      />
                    )}
                    bR={5}
                    bW={1}
                    bColor={COLORS.BORDER_COLOR}
                    text="Radius (kms)"
                    mV={7}
                    value={values.radius}
                    onChangeText={handleChange('radius')}
                    onBlur={handleBlur('radius')}
                    placeholder="Straal van werkgebied"
                    keyboardType="numeric"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.radius}
                    touched={false}
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                  />
                  <View
                    style={{
                      marginVertical: 10,
                    }}>
                    <DropDownPicker
                      multiple={true}
                      open={open}
                      value={activities}
                      items={allServices}
                      setOpen={setOpen}
                      translation={translation}
                      setValue={setActivities}
                      setItems={(item: any) => console.log('DATA', item)}
                      searchable
                      // mode="BADGE"
                      searchPlaceholder="Zoeken..."
                      listMode="SCROLLVIEW"
                      dropDownDirection="BOTTOM"
                      extendableBadgeContainer={true}
                      // itemSeparator={true}
                      placeholder="Vakactiviteit(en) kiezen (u kan dit achteraf nog wijzigen of aanvullen)."
                      containerStyle={{
                        width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                        height: open ? DIMENSIONS.SCREEN_WIDTH * 0.7 : 'auto',
                        alignSelf: 'center',
                        flex: 1,
                        // // zIndex: 10,
                      }}
                      tickIconContainerStyle={{
                        height: 20,
                        width: 20,
                        backgroundColor: COLORS.DARK_BLUE,
                        borderColor: COLORS.DARK_BLUE,
                        borderWidth: 1.5,
                        justifyContent: 'center',
                        alignItems: 'center',
                        padding: 5,
                      }}
                      TickIconComponent={() => (
                        <Image
                          source={require('../../../assets/images/WhiteTick.png')}
                          style={{
                            width: DIMENSIONS.SCREEN_WIDTH * 0.05,
                            height: DIMENSIONS.SCREEN_WIDTH * 0.05,
                          }}
                          resizeMode="contain"
                        />
                      )}
                      style={{
                        borderColor: COLORS.BORDER_COLOR,
                        borderRadius: 5,
                      }}
                      schema={{
                        label: 'label',
                        value: 'key',
                      }}
                    />
                  </View>
                  {showBelgium ? (
                    <>
                      <Text
                        style={{
                          fontSize: 12,
                          color: COLORS.LIGHT_GREY,
                          position: 'relative',
                          top: PLATFORM_IOS ? 10 : 13,
                          backgroundColor: COLORS.WHITE,
                          width: PLATFORM_IOS
                            ? DIMENSIONS.SCREEN_WIDTH * 0.12
                            : DIMENSIONS.SCREEN_WIDTH * 0.22,
                          left: PLATFORM_IOS
                            ? DIMENSIONS.SCREEN_WIDTH * 0.06
                            : DIMENSIONS.SCREEN_WIDTH * 0.07,
                          borderWidth: 1,
                          borderColor: COLORS.WHITE,
                          borderRadius: 0,
                          zIndex: 10,
                          textAlign: 'center',
                        }}>
                        BTW nummer
                      </Text>
                      <View
                        style={{
                          alignItems: 'center',
                          alignSelf: 'center',
                          flexDirection: 'row',
                          padding: 5,
                          width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                          // flex: 1,
                          backgroundColor: COLORS.WHITE,
                          borderColor: COLORS.BORDER_COLOR,
                          borderRadius: 5,
                          borderWidth: 1,
                          // marginBottom: 10,
                        }}>
                        <Text
                          style={{
                            color: isDark ? COLORS.BLACK : COLORS.BLACK,
                            marginRight: 5,
                          }}>
                          NL
                        </Text>
                        <TextInput
                          value={vat}
                          onChangeText={
                            // handleChange('vat')
                            val => {
                              setVat(val);
                              val.length == 9 && Bref.current.focus();
                              // setFieldValue('vat', val);
                            }
                            //setFieldValue('vat', values.vat == '' ? val : `BEO`)
                          }
                          onBlur={handleBlur('vat')}
                          placeholder=""
                          keyboardType="number-pad"
                          maxLength={9}
                          placeholderTextColor={COLORS.PLACEHOLDER}
                          style={{
                            height: PLATFORM_IOS ? 30 : 45,
                            color: isDark ? COLORS.BLACK : COLORS.BLACK,
                            width: '50%',
                            borderRightWidth: 1,
                            marginRight: 10,
                            // paddingBottom: 20
                          }}
                        />
                        <Text
                          style={{
                            color: isDark ? COLORS.BLACK : COLORS.BLACK,
                            marginRight: 5,
                          }}>
                          B
                        </Text>
                        <TextInput
                          ref={Bref}
                          value={vat2}
                          onChangeText={
                            // handleChange('vat2')
                            // val => setFieldValue('vat', values.vat == '' ? `BEO` : val)
                            //setFieldValue('vat', values.vat == '' ? val : `BEO`)
                            val => {
                              setVat2(val);
                              if (val.length == 2) setVAT(val);
                              // setFieldValue('vat', val);
                            }
                          }
                          onBlur={handleBlur('vat2')}
                          placeholder=""
                          keyboardType="number-pad"
                          maxLength={2}
                          placeholderTextColor={COLORS.PLACEHOLDER}
                          style={{
                            height: PLATFORM_IOS ? 30 : 45,
                            width: '50%',
                            color: isDark ? COLORS.BLACK : COLORS.BLACK,
                            // paddingBottom: 20
                          }}
                        />
                        {checker && (
                          <TouchableOpacity
                            onPress={() => setVAT(vat2)}
                            style={{position: 'absolute', right: 10}}>
                            <Image
                              source={require('../../../assets/images/reload.png')}
                            />
                          </TouchableOpacity>
                        )}
                      </View>
                    </>
                  ) : (
                    <Input
                      IconLeft={null}
                      bgColor={COLORS.WHITE}
                      IconRight={null}
                      netherland_vat={true}
                      bR={5}
                      bW={1}
                      bColor={COLORS.BORDER_COLOR}
                      text="BTW nummer"
                      mV={10}
                      value={vat}
                      onChangeText={
                        (text: string) => {
                          setVat(text);
                          if (text.length == 10) setVAT(text);
                          else setVATError('');
                        }
                        // handleChange('vat')
                        // val => setFieldValue('vat', values.vat == '' ? `BEO` : val)
                        //setFieldValue('vat', values.vat == '' ? val : `BEO`)
                      }
                      onBlur={handleBlur('vat')}
                      placeholder="vul uw 10 cijfers van uw BTW nummer in"
                      keyboardType="number-pad"
                      maxLength={10}
                      placeholderTextColor={COLORS.PLACEHOLDER}
                      errors={undefined}
                      touched={vat.length <= 0 ? true : false}
                      loader={checker}
                      loaderButton={() => setVAT(vat)}
                      style={{
                        color: COLORS.BLACK,
                        fontFamily: FONTS.ROBOTO_BOLD,
                        fontWeight: '500',
                      }}
                    />
                  )}
                  {vatError.length != 0 && (
                    <Text
                      style={{
                        color: 'red',
                        fontSize: 11,
                        textAlign: 'center',
                        marginVertical: 5,
                      }}>
                      {vatError}
                    </Text>
                  )}
                  <View
                    style={{
                      marginTop: 10,
                      marginHorizontal: PLATFORM_IOS ? 20 : 0,
                    }}>
                    <Radio
                      data={RadioData}
                      radioColor={COLORS.DARK_BLUE}
                      selected={values.radio}
                      setSelected={(val: any) => {
                        setFieldValue('radio', val);
                        val == 'Ja'
                          ? setWebsiteEditable(true)
                          : setWebsiteEditable(false);
                      }}
                      heading="Heeft u al een website?"
                      errors={errors.radio}
                      touched={touched.radio}
                    />
                  </View>
                  {websiteEditable && (
                    <Input
                      IconLeft={null}
                      bgColor={!websiteEditable ? '#E3E3E3' : COLORS.WHITE}
                      IconRight={null}
                      bR={5}
                      bW={1}
                      textWidth={'25%'}
                      bColor={COLORS.BORDER_COLOR}
                      text="Website"
                      mV={7}
                      value={website}
                      onChangeText={text => setWebsite(text)}
                      placeholder="www.jewebsite.com"
                      placeholderTextColor={COLORS.PLACEHOLDER}
                      errors={'Errr'}
                      touched={false}
                      editable={websiteEditable}
                      style={{
                        color: COLORS.BLACK,
                        fontFamily: FONTS.ROBOTO_BOLD,
                        fontWeight: '500',
                      }}
                    />
                  )}
                  <CheckBox
                    errors={'Controleer de pushmeldingen om door te gaan'}
                    radioColor={COLORS.DARK_BLUE}
                    selected={pushNotifications}
                    setSelected={(value: any) => setPushNotifications(value)}
                    textSize={12}
                    pH={0}
                    value="Door op deze knop te klikken gaat u akkoord met het ontvangen van push berichten voor het ontvangen van aanvragen."
                    // customText="push"
                  />
                  <CheckBox
                    errors={'Controleer het privacybeleid om door te gaan'}
                    radioColor={COLORS.DARK_BLUE}
                    selected={privacyPolicy}
                    setSelected={(value: any) => setPrivacyPolicy(value)}
                    textSize={12}
                    pH={0}
                    customText="privacy"
                    value=""
                  />
                  <View
                    style={{
                      width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                      alignSelf: 'center',
                      justifyContent: 'space-between',
                      flexDirection: 'row',
                    }}>
                    <Button
                      bColor={isValid ? COLORS.DARK_BLUE : '#E3E3E3'}
                      bgColor={isValid ? COLORS.DARK_BLUE : '#E3E3E3'}
                      textColor={COLORS.WHITE}
                      bW={1}
                      text={'Bedrijf aanmelden'}
                      onPress={() => {
                        console.log(values);
                        handleSubmit();
                        // wallet();
                      }}
                      disabled={!isValid}
                      textSize={15}
                      w={DIMENSIONS.SCREEN_WIDTH * 0.4}
                      bR={30}
                      pH={1}
                      pV={10}
                    />
                    <TouchableOpacity
                      onPress={() => navigation.navigate('Login')}
                      style={{
                        width: DIMENSIONS.SCREEN_WIDTH * 0.45,
                        alignSelf: 'center',
                        // justifyContent: 'space-between',
                        flexDirection: 'row',
                        marginLeft: 15,
                      }}>
                      <Text
                        style={{
                          fontFamily: FONTS.ROBOTO_REGULAR,
                          fontSize: 12,
                          color: COLORS.INACTIVE,
                          textAlign: 'center',
                          // marginLeft: 5,
                        }}>
                        Heb je al een account? Inloggen
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            }}
          </Formik>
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
  postCodeContainer: {
    backgroundColor: 'white',
    paddingVertical: 10,
    width: DIMENSIONS.SCREEN_WIDTH * 0.9,
    alignSelf: 'center',
  },
  dropdown: {
    height: 50,
    borderColor: COLORS.BORDER_COLOR,
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 8,
  },
  label: {
    position: 'absolute',
    backgroundColor: 'white',
    left: 11,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
    color: COLORS.BLACK,
  },
  placeholderStyle: {
    fontSize: 14,
    color: COLORS.INACTIVE,
  },
  selectedTextStyle: {
    fontSize: 16,
    color: COLORS.BLACK,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
});

//make this component available to the app
export default Register3;
