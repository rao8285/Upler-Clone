import React, {useState, useEffect, useRef} from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  KeyboardAvoidingView,
  TextInput,
  ToastAndroid,
  useColorScheme,
  Image,
  TouchableOpacity,
} from 'react-native';
import {API} from '../../../api/api';
import axios from 'axios';
import ActivityLoader from '../../../components/ActivityLoader';
import * as yup from 'yup';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants/index';
import {Formik} from 'formik';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import {Dropdown} from 'react-native-element-dropdown';
import {useDispatch, useSelector} from 'react-redux';
import RequestAPI from '../../../api/RequestAPI';
import {
  setBelgiumPosCode,
  setCountry,
  setProfileDetails,
  setWebsiteLink,
} from '../../../redux/actions';
import Config from 'react-native-config';
import {PLATFORM_IOS} from '../../../constants/DIMENSIONS';
import {Toast} from 'react-native-toast-message/lib/src/Toast';

const ValidateSchema = yup.object().shape({
  business_name: yup.string().required('Vul hier uw bedrijfsnaam in'),
  first_name: yup.string().required('Vul uw naam in'),
  last_name: yup.string().required('Vul uw achternaam in'),
  phone: yup
    .string()
    // .min(10, 'De lengte van het telefoonnummer moet > 10 zijn')
    .required('GSM of telefoonnummer'),
  // vat: yup
  //   .string()
  //   // .min(9, 'BTW-nummer moet rasp dan 9 zijn')
  //   .required('vul uw 9 cijfers van uw BTW nummer in'),
  buss_info: yup.string().notRequired(),
  zip_code: yup.string().required('E-mail-ID vereis'),
  street: yup.string().required('Vul uw straatnaam in'),
  number: yup.string().required('Vul hier uw bedrijfsnaam in'),
  website: yup.string().notRequired(),
});

const CompanyDetails = ({navigation}: any) => {
  const theme = useColorScheme();
  const isDark = theme === 'dark';
  const Bref = useRef(null);

  const [loader, setLoader] = useState(false);
  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  const [postcode, setPostcode] = useState('');
  const [postcodeError, setPostcodeError] = useState('');
  const dispatch = useDispatch();
  const {profileDetails, belgiumPostCodes, userID, country} = useSelector(
    (state: any) => state,
  );
  const [local, setLocal] = useState('');
  const [values, setPrevData] = useState<any>([]);
  const [postCodes, setPostCodes] = useState([]);
  const [initialValues, setInitialValues] = useState<any>([]);
  const [activities, setActivities] = useState([]);
  const [vatError, setVATError] = useState('');
  const [vat, setVat] = useState('');
  const [vat2, setVat2] = useState('');
  const [checker, setChecker] = useState(false);

  let data2 = {};
  let temp: [] = [];

  const renderLabel = () => {
    if (value || isFocus) {
      return <Text style={styles.label}>Kies uw zip_code</Text>;
    }
    return null;
  };

  const getPostCodes = async () => {
    try {
      RequestAPI.makeRequest(API.BELGIUM_POSTCODES, '', {}, (res: any) => {
        if (!res.error) {
          console.log('DATA', res.data);
          dispatch(setBelgiumPosCode(res.data));
          const newData: any = Object.entries(res.data).map(([key, value]) => ({
            label: value,
          }));
          setPostCodes(newData);
        } else {
          console.log('DATA', res.error);
        }
      });
    } catch (error) {
      console.log('DATA', error);
    }
  };

  useEffect(() => {
    if (belgiumPostCodes.length < 1) getPostCodes();
    else {
      const newData: any = Object.entries(belgiumPostCodes).map(
        ([key, value]) => ({
          label: value,
        }),
      );
      setPostCodes(newData);
    }
  }, []);

  useEffect(() => {
    // if (profileDetails && initialValues) {
    //   setValue(profileDetails?.user_details?.zip_code);
    //   setLocalAuthority(profileDetails?.user_details?.zip_code);
    // } else {
    //   console.log('ELSE', profileDetails);
    //   console.log('ELSE', initialValues);
    // }
    getProfileDetails();
  }, []);

  const getProfileDetails = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.PROFILE + '/' + userID,
        method: 'GET',
      });
      if (res) {
        console.log('PRO', res.data);
        dispatch(setProfileDetails(res.data));
        dispatch(setCountry(res.data?.user_details?.country_type));
        setValue(res.data?.user_details?.zip_code);
        setLocalAuthority(res.data?.user_details?.zip_code);
        // setVAT(
        //   country == '1_bl'
        //     ? res.data?.user_details?.vat.substring(2)
        //     : res.data?.user_details?.vat.substring(10),
        // );
        setVat(
          country == '1_bl' || country == null
            ? res.data?.user_details?.vat.substring(2)
            : res.data?.user_details?.vat.substring(2, 11),
        );
        country != '1_bl' && setVat2(res.data?.user_details?.vat.substring(12));
        setPostcode(res.data?.user_details?.zip_code);
        (res.data?.user_details?.website != null ||
          res.data?.user_details?.website != undefined ||
          res.data?.user_details?.website != '') &&
          dispatch(setWebsiteLink('https://vakmangids.com/'));
      }
    } catch (error) {
      console.log('ERRRR', error);
    }
  };

  const setVAT = async (vats: string) => {
    try {
      console.log('asdads', vats);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      country != '1_bl' &&
        console.log(`${API.NETHERLANDS_VAT}/${'NL' + vat + 'B' + vats}`);
      const res = await axios({
        url:
          country == '1_bl' || country == null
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

  const setLocalAuthority = async (postcode: string) => {
    try {
      console.log('asdads', postcode);
      RequestAPI.getRequest(
        country == '1_bl' || country == null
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
              setPostcode(postcode);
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
  // const setLocalAuthority = async (postcode: string) => {
  //   try {
  //     console.log('asdads', postcode);
  //     RequestAPI.getRequest(
  //       `${API.SELECT_BELGIUM_POSTCODE}?zipcode=${postcode}`,
  //       '',
  //       {},
  //       {},
  //       (res: any) => {
  //         if (!res.error) {
  //           console.log('RESS', res.data);
  //           setLocal(res.data[0]);
  //         } else {
  //           console.log('DATA', res.error);
  //         }
  //       },
  //     );
  //   } catch (err) {
  //     console.log('ERR CITY', err);
  //   }
  // };

  const sendData = async (values: any) => {
    let payload = new FormData();
    payload.append('first-name', values.first_name);
    payload.append('last-name', values.last_name);
    payload.append('phone', values.phone);
    payload.append('business-name', values.business_name);
    payload.append('email', profileDetails?.user_details?.email);
    payload.append('street', values.street);
    payload.append('zip_code', values.zip_code);
    payload.append('city', local);
    // payload.append('vat', values.vat);
    payload.append('website', values.website);
    payload.append('number', values.number);
    payload.append('business_info', values.buss_info);
    payload.append('user_id', userID);
    if (country != '1_bl') {
      payload.append('ntherland_vat', 'NL' + vat);
      payload.append('ntherland_vat_b', 'B' + vat2);
      payload.append('vat', '');
    } else payload.append('vat', 'BE' + vat);

    console.log('LOGS', payload.getParts());
    try {
      setLoader(true);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.PROFILE,
        data: payload,
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (res.data) {
        setLoader(false);
        console.log('RES', res.data);
        Toast.show({type: 'iPhone', text1: 'Profielgegevens bijgewerkt'});
        // : ToastAndroid.show('Profielgegevens bijgewerkt', ToastAndroid.SHORT);
        getProfileDetails();
        // navigation.goBack();
      }
    } catch (error) {
      setLoader(false);
      ToastAndroid.show(
        'Registratie kon niet worden voltooid. Probeer het opnieuw!!!',
        ToastAndroid.SHORT,
      );
      console.log('SEND ERROR', error);
      navigation.goBack();
    }
  };

  const [labelWidth, setLabelWidth] = useState(0);

  useEffect(() => {
    const averageCharWidth = PLATFORM_IOS ? 6.5 : 6; // Adjust this value according to your font and styling
    const textWidth =
      'Vertel ons wat meer over uw bedrijf'.length * averageCharWidth;
    console.log('Vertel ons wat meer over uw bedrijf'.length, '   ', textWidth);
    setLabelWidth(textWidth);
  }, []);
  return (
    <>
      <KeyboardAvoidingView
        style={{flex: 1, backgroundColor: 'white'}}
        behavior={PLATFORM_IOS ? 'padding' : undefined}
        keyboardVerticalOffset={
          PLATFORM_IOS ? DIMENSIONS.SCREEN_HEIGHT * 0.25 : 0
        }>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardDismissMode="interactive"
          keyboardShouldPersistTaps="handled"
          style={{backgroundColor: COLORS.WHITE}}>
          <Formik
            initialValues={{
              first_name: profileDetails?.user_details?.first_name,
              last_name: profileDetails?.user_details?.last_name,
              business_name: profileDetails?.user_details?.business_name,
              buss_info:
                profileDetails?.user_details?.buss_info == null ||
                profileDetails?.user_details?.buss_info == undefined
                  ? ''
                  : profileDetails?.user_details?.buss_info,
              phone: profileDetails?.user_details?.phone,
              street: profileDetails?.user_details?.street,
              number: profileDetails?.user_details?.number,
              zip_code: profileDetails?.user_details?.zip_code,
              website:
                profileDetails?.user_details?.website === null ||
                profileDetails?.user_details?.website === undefined
                  ? ''
                  : profileDetails?.user_details?.website,
            }}
            // vat:
            //   country == '1_bl'
            //     ? profileDetails?.user_details?.vat
            //     : profileDetails?.user_details?.vat.substring(2, 9),
            // vat2: profileDetails?.user_details?.vat.substring(10),
            validationSchema={ValidateSchema}
            onSubmit={values => {
              console.log('VALUES', values);
              sendData(values);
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
              setFieldValue,
              dirty,
            }) => {
              return (
                <View style={{marginVertical: 30}}>
                  <Input
                    IconLeft={null}
                    bgColor={COLORS.WHITE}
                    IconRight={null}
                    bR={5}
                    bW={1}
                    textWidth={'30%'}
                    bColor={COLORS.BORDER_COLOR}
                    text="Voornaam"
                    mV={7}
                    value={values.first_name}
                    onChangeText={handleChange('first_name')}
                    onBlur={handleBlur('first_name')}
                    placeholder="Vul uw naam in"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.first_name}
                    touched={touched.first_name}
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
                    bColor={COLORS.BORDER_COLOR}
                    text="Achternaam"
                    mV={7}
                    textWidth={'35%'}
                    value={values.last_name}
                    onChangeText={handleChange('last_name')}
                    onBlur={handleBlur('last_name')}
                    placeholder="Vul uw achternaam in"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.last_name}
                    touched={touched.last_name}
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
                    bColor={COLORS.BORDER_COLOR}
                    text="Bedrijfsnaam"
                    mV={7}
                    textWidth={'35%'}
                    value={values.business_name}
                    onChangeText={handleChange('business_name')}
                    onBlur={handleBlur('business_name')}
                    placeholder="Vul hier uw bedrijfsnaam in"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.business_name}
                    touched={touched.business_name}
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                  />
                  <Input
                    IconLeft={null}
                    bgColor={'#e3e3e3'}
                    IconRight={() => (
                      <Image
                        source={require('../../../assets/images/@light.png')}
                        style={{
                          width: 35,
                          height: 35,
                        }}
                      />
                    )}
                    bR={5}
                    bW={1}
                    bColor={COLORS.BORDER_COLOR}
                    text="Mailadres"
                    mV={7}
                    textWidth={'35%'}
                    value={profileDetails?.user_details?.email}
                    placeholder="Vul je e-mailadres in"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={undefined}
                    touched={true}
                    editable={false}
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                  />
                  {/* <Text
                    style={{
                      marginHorizontal: 20,
                      fontFamily: FONTS.ROBOTO_REGULAR,
                      fontSize: 16,
                      fontWeight: '600',
                      color: COLORS.BLACK,
                      marginTop: 5,
                      lineHeight: 24,
                      letterSpacing: 0.5,
                    }}>
                    Mailadres
                  </Text>
                  <Text
                    style={{
                      color: COLORS.INACTIVE,
                      marginHorizontal: 20,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontSize: 14,
                      width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                      marginBottom: 10,
                      lineHeight: 24,
                      letterSpacing: 0.5,
                    }}>
                    {profileDetails?.user_details?.email}
                  </Text> */}
                  {true ? (
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                      }}>
                      <View>
                        <Text
                          style={{
                            marginHorizontal: 20,
                            fontFamily: FONTS.ROBOTO_REGULAR,
                            fontSize: 16,
                            fontWeight: '600',
                            color: COLORS.BLACK,
                            marginTop: 5,
                            lineHeight: 24,
                            letterSpacing: 0.5,
                          }}>
                          Telefoonnummer
                        </Text>
                        <Text
                          style={{
                            color: COLORS.INACTIVE,
                            marginHorizontal: 20,
                            fontFamily: FONTS.ROBOTO_BOLD,
                            fontSize: 14,
                            width: DIMENSIONS.SCREEN_WIDTH * 0.4,
                            marginBottom: 10,
                            lineHeight: 24,
                            letterSpacing: 0.5,
                          }}>
                          {/* {country != '1_bl' ? '+31' : '+32'}{' '} */}
                         {' '} {profileDetails?.user_details?.phone}
                        </Text>
                      </View>
                      {profileDetails?.user_details?.number_validate == '1' ||
                        (profileDetails?.user_details?.number_validate ==
                          '2' && (
                          <View
                            style={{
                              alignItems: 'center',
                              // backgroundColor: 'red',
                              width: DIMENSIONS.SCREEN_WIDTH * 0.6,
                              flexDirection: 'row',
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
                        ))}
                    </View>
                  ) : (
                    <Input
                      IconLeft={null}
                      bgColor={COLORS.WHITE}
                      IconRight={null}
                      bR={5}
                      bW={1}
                      bColor={COLORS.BORDER_COLOR}
                      text="Telefoonnummer"
                      mV={7}
                      maxLength={10}
                      value={values.phone}
                      mobile
                      netherland_vat
                      country={country != '1_bl' ? 'Netherlands' : 'Belgium'}
                      keyboardType="numeric"
                      onChangeText={handleChange('phone')}
                      onBlur={handleBlur('phone')}
                      placeholder="GSM of telefoonnummer"
                      placeholderTextColor={COLORS.PLACEHOLDER}
                      errors={errors.phone}
                      touched={touched.phone}
                      style={{
                        color: COLORS.BLACK,
                        fontFamily: FONTS.ROBOTO_BOLD,
                        fontWeight: '500',
                      }}
                    />
                  )}
                  {country == '1_bl' || country == null ? (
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
                  ) : (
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
                  <Text
                    style={{
                      color: COLORS.BLACK,
                      fontSize: 15,
                      marginVertical: 10,
                      marginLeft: 20,
                    }}>
                    Adresgegevens
                  </Text>
                  {/* <View
                    style={{
                      marginHorizontal: 20,
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    }}> */}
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
                    textWidth={'70%'}
                    value={values.street}
                    onChangeText={handleChange('street')}
                    onBlur={handleBlur('street')}
                    placeholder="Eg. Apple HQ"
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
                    value={values.number}
                    onChangeText={handleChange('number')}
                    onBlur={handleBlur('number')}
                    placeholder="161"
                    keyboardType="number-pad"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.number}
                    touched={touched.number}
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                  />
                  {/* </View> */}
                  {/* {country != '1_bl' ? ( */}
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
                      setPostcodeError('');
                      setPostcode(text);
                      if (text.length == 4 && country == '1_bl') {
                        setLocalAuthority(text);
                        setFieldValue('postCode', text);
                      }
                      if (text.length == 6 && country != '1_bl') {
                        setLocalAuthority(text);
                        setFieldValue('postCode', text);
                      }
                    }}
                    textContentType="postalCode"
                    autoCapitalize="characters"
                    // onBlur={handleBlur('postCode')}
                    placeholder="Kies uw postcode"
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
                          !isFocus ? 'Kies uw postcode' : values.zip_code
                        }
                        keyboardAvoiding
                        searchPlaceholder="Zoeken..."
                        value={values.zip_code}
                        onFocus={() => setIsFocus(true)}
                        onBlur={() => setIsFocus(false)}
                        onChange={(item: any) => {
                          setFieldValue('zip_code', item.label);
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
                    placeholder="Vul hier uw bedrijfsnaam in"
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
                    IconRight={null}
                    bR={5}
                    bW={1}
                    textWidth={'25%'}
                    bColor={COLORS.BORDER_COLOR}
                    text="Website"
                    mV={7}
                    value={values.website}
                    onChangeText={handleChange('website')}
                    onBlur={handleBlur('website')}
                    placeholder="Je hebt je website niet genoemd"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={undefined}
                    touched={true}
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
                    textWidth={'25%'}
                    bColor={COLORS.BORDER_COLOR}
                    text="Vertel ons wat meer over uw bedrijf"
                    mV={7}
                    errors={undefined}
                    touched={true}
                    multiline
                    numberOfLines={5}
                    value={values.buss_info}
                    onChangeText={handleChange('buss_info')}
                    onBlur={handleBlur('buss_info')}
                    placeholder="Hoelang bastaat het bedrijf al? Zelwerkende zaakvoerder of meerdere ploegen? Specialisaties? etc..."
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                  />
                  {/* <View
                    style={{
                      width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                      marginVertical: 10,
                      alignSelf: 'center',
                    }}>
                    <View
                      style={{
                        alignItems: 'center',
                        alignSelf: 'center',
                        // height: 50,
                        flexDirection: 'row',
                        padding: 10,
                        marginHorizontal: 7,
                        backgroundColor: COLORS.WHITE,
                        borderColor: COLORS.BORDER_COLOR,
                        borderRadius: 5,
                        borderWidth: 1,
                      }}>
                      <View
                        style={{
                          marginHorizontal: 5,
                          width: DIMENSIONS.SCREEN_WIDTH * 0.85,
                          justifyContent: 'flex-end',
                          //   height: 40,
                          paddingTop: 5,
                          paddingBottom: 0,
                          // backgroundColor: COLORS.BLACK
                        }}>
                        <Text
                          style={{
                            fontSize: 12,
                            color: COLORS.LIGHT_GREY,
                            position: 'relative',
                            top: -25,
                            backgroundColor: COLORS.WHITE,
                            width: labelWidth,
                            paddingLeft: 10,
                            borderWidth: 1,
                            borderColor: COLORS.WHITE,
                            textAlign: 'center',
                          }}>
                          Vertel ons wat meer over uw bedrijf
                        </Text>
                        <TextInput
                          style={{
                            color: COLORS.BLACK,
                            fontFamily: FONTS.ROBOTO_BOLD,
                            fontWeight: '500',
                            textAlignVertical: 'top',
                          }}
                          value={values.buss_info}
                          onChangeText={handleChange('buss_info')}
                          onBlur={handleBlur('buss_info')}
                          placeholder="Hoelang bastaat het bedrijf al? Zelwerkende zaakvoerder of meerdere ploegen? Specialisaties? etc..."
                          placeholderTextColor={COLORS.PLACEHOLDER}
                          multiline={true}
                          numberOfLines={5}
                        />
                      </View>
                    </View>
                  </View> */}
                  <View
                    style={{
                      width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                      alignSelf: 'center',
                      justifyContent: 'space-between',
                      flexDirection: 'row',
                    }}>
                    <Button
                      bColor={!dirty ? COLORS.DARK_BLUE : COLORS.WHITE}
                      bgColor={!dirty ? COLORS.WHITE : COLORS.DARK_BLUE}
                      textColor={!dirty ? COLORS.DARK_BLUE : COLORS.WHITE}
                      onPress={() => {
                        if (dirty) {
                          console.log('Form is dirty!');
                          handleSubmit();
                        } else {
                          console.log('Form is not dirty');
                        }
                      }}
                      disabled={!isValid}
                      bW={1}
                      text={'Bijwerken'}
                      textSize={15}
                      w={DIMENSIONS.SCREEN_WIDTH * 0.4}
                      bR={30}
                      pH={1}
                      pV={10}
                    />
                  </View>
                </View>
              );
            }}
          </Formik>
        </ScrollView>
      </KeyboardAvoidingView>
      <ActivityLoader visible={loader} />
    </>
  );
};

export default CompanyDetails;

const styles = StyleSheet.create({
  postCodeContainer: {
    backgroundColor: 'white',
    paddingVertical: 16,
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
    top: 8,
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
