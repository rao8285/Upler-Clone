import {
  Image,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  SafeAreaView,
  TouchableWithoutFeedback,
  ToastAndroid,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import Header from '../../../components/Header';
import Button from '../../../components/Button';
import Input from '../../../components/Input';
import {Formik} from 'formik';
import {PLATFORM_IOS} from '../../../constants/DIMENSIONS';
import {useDispatch, useSelector} from 'react-redux';
import * as yup from 'yup';
import axios from 'axios';
import {APPLICANT_API} from '../../../api/api';
import Config from 'react-native-config';
import ActivityLoader from '../../../components/ActivityLoader';
import {Dropdown} from 'react-native-element-dropdown';
import {setApplicantLeads} from '../../../redux/actions';
import Toast from 'react-native-toast-message';
import {NetworkInfo} from 'react-native-network-info';

const ValidateSchema = yup.object().shape({
  email: yup.string().email('E-mailadres vereist').required('E-mail-ID vereis'),
  companyName: yup.string().required('Vul hier uw bedrijfsnaam in'),
  name: yup.string().required('Vul uw naam in'),
  lastName: yup.string().required('Vul uw achternaam in'),
  phoneNumber: yup
    .string()
    // .min(10, 'De lengte van het telefoonnummer moet > 10 zijn')
    .required('GSM of telefoonnummer'),
});

const CompanyContact = ({navigation, route}: any) => {
  const {item} = route.params;
  const [showDescription, setShowDescription] = useState(true);
  const [loader, setLoader] = useState(false);
  const [companyDetails, setCompanyDetails] = useState<any>([]);
  const [categoryList, setCategoryList] = useState([]);
  const [isFocusSoecify, setIsFocusSpecify] = useState(false);
  const [ipAddress, setIPAddress] = useState('');
  // const [postcode, setPostcode] = useState('');
  const dispatch = useDispatch();
  const [postcode, setPostcode] = useState('');
  const [city, setCty] = useState('');
  const [postcodeError, setPostcodeError] = useState('');
  const {applicantProfileDetails, userID} = useSelector((state: any) => state);

  const [labelWidth, setLabelWidth] = useState(0);
  useEffect(() => {
    console.log(item);
    NetworkInfo.getIPAddress()
      .then((res: any) => {
        setIPAddress(res);
      })
      .catch(err => console.log(err));
    const averageCharWidth = PLATFORM_IOS ? 8 : 6.5; // Adjust this value according to your font and styling
    const textWidth = 'Beschrijving'.length * averageCharWidth;
    setLabelWidth(textWidth);
    getCompanyDetails();
  }, []);

  const getCompanyDetails = async () => {
    setLoader(true);
    try {
      // const user_id = await AsyncStorage.getItem('userID');
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: APPLICANT_API.COMPANY_DETAILS + '/' + item.id,
        method: 'GET',
      });
      if (res.data) {
        const modifiedData: any = Object.entries(
          res.data?.sub_category_list,
        ).map(([key, value], index) => ({
          id: index + 1,
          value: value,
          label: key,
        }));
        setCategoryList(modifiedData);
        setCompanyDetails(res.data);
        setLoader(false);
      }
    } catch (error) {
      setLoader(false);
      console.log('ERRRR', error);
    }
  };

  const setCity = async (postcode: string) => {
    try {
      const res = await axios({
        url: APPLICANT_API.BOTH_POSTCODE + '?zipcode=' + postcode,
        method: 'get',
        // APPLICANT_API.BOTH_POSTCODE +
        // '?key=' +
        // Config.REACT_APP_API_KEY +
        // '&zipcode=' +
        // postcode,
      });
      console.log(res.data);
      if (res.data.message == 'Invalid Postcode') {
        setPostcodeError('Ongeldige postcode');
        setPostcode('');
      } else {
        setPostcodeError('');
        console.log('DATAs CIty', res.data);
        setCty(res.data[0]);
      }
    } catch (err) {
      setPostcodeError('');
      console.log('ERR set CITY', err);
    }
  };

  const sendData = async (values: any) => {
    let payload = new FormData();
    // payload.append('lead_category_name', 20);
    payload.append('lead_sub_category_name', values.specifyRequest);
    payload.append(
      '_wpcf7_company_email',
      companyDetails.contrator_profile.contractor_email,
    );
    // payload.append('deadline', values.deadline);
    payload.append('house_number', values.street);
    payload.append('lead_main_desc', values.desc);
    payload.append('your-postcode', values.zip_code);
    payload.append('city', values.city);
    payload.append('client_ip', ipAddress);
    payload.append('website', 'application');
    payload.append('page_name', 'application');
    payload.append('key', Config.REACT_APP_API_KEY);
    payload.append('type', 'direct');
    payload.append('user_id', userID);

    console.log('LOGS', payload.getParts());
    try {
      setLoader(true);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: APPLICANT_API.CREATE_NEW_LEAD,
        data: payload,
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (res.data) {
        setLoader(false);
        console.log('RES', res.data);
        Toast.show({type: 'iPhone', text1: 'Lead gemaakt'});
        getApplicantLeads();
      }
    } catch (error) {
      setLoader(false);
      console.log('SEND ERROR', error);
      // navigation.goBack();
    }
  };

  const getApplicantLeads = async () => {
    try {
      // const user_id = await AsyncStorage.getItem('userID');
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: APPLICANT_API.MY_LEADS + '/' + userID,
        method: 'GET',
      });
      if (res.data?.message != 'You have not entered any lead') {
        const sortedData = res.data?.lead_details.sort(
          (a: any, b: any) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
        );
        console.log('HAS Applicant LEADS');
        dispatch(setApplicantLeads(sortedData));
        navigation.navigate('SearchRegisterUser');
      } else {
        dispatch(setApplicantLeads([]));
        navigation.navigate('SearchRegisterUser');
      }
    } catch (error) {
      console.log('ERRRR', error);
    }
  };
   const handleNewLead = (values: any) => {
      if (
        applicantProfileDetails?.user_details?.first_name &&
        applicantProfileDetails?.user_details?.last_name
      ) {
        sendData(values);
      } else {
        PLATFORM_IOS
          ? Toast.show({
              text1: 'Voer uw voornaam en achternaam in om door te gaan',
              type: 'iPhone',
              props: {
                numberLines: 2,
              },
            })
          : ToastAndroid.show(
              'Voer uw voornaam en achternaam in om door te gaan',
              ToastAndroid.SHORT,
            );
        navigation.navigate('ApplicantBottomTabs', {screen: 'ApplicantProfile'});
      }
    };
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={{
        padding: 10,
        paddingHorizontal: 10,
        flex: 1,
        backgroundColor: COLORS.WHITE,
      }}>
      <Text
        style={{
          color: '#1a4175',
          fontWeight: '600',
          fontSize: 18,
          lineHeight: 24,
          fontFamily: FONTS.ROBOTO_BOLD,
          letterSpacing: 0.5,
          marginTop: 10,
        }}>
        Wilt u Kds rechtstreeks contracteren?
      </Text>
      <KeyboardAvoidingView
        // contentContainerStyle={{flexGrow: 1}}
        behavior={PLATFORM_IOS ? 'padding' : undefined}
        keyboardVerticalOffset={PLATFORM_IOS ? 50 : 0}>
        <Formik
          initialValues={{
            street: '',
            city: '',
            zip_code: '',
            specifyRequest: '',
            desc: '',
            // name: profileDetails?.user_details?.name,
            // email: profileDetails?.user_details?.email,
            // business_name: profileDetails?.user_details?.business_name,
            // buss_info:
            //   profileDetails?.user_details?.buss_info == null ||
            //   profileDetails?.user_details?.buss_info == undefined
            //     ? ''
            //     : profileDetails?.user_details?.buss_info,
            // phoneNumber: profileDetails?.user_details?.phoneNumber,
          }}
          // validationSchema={ValidateSchema}
          onSubmit={values => {
            console.log('VALUES', values);
            handleNewLead(values);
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
              <View style={{marginVertical: 20}}>
                <View style={styles.postCodeContainer}>
                  {(isFocusSoecify || values.specifyRequest.length > 0) && (
                    <Text
                      style={[
                        styles.label,
                        {
                          color:
                            categoryList.length == 0
                              ? 'rgba(28, 27, 31, 0.12)'
                              : COLORS.BLACK,
                        },
                      ]}>
                      {'Specifieer uw aanvraag'}
                    </Text>
                  )}
                  <Dropdown
                    style={[
                      styles.dropdown,
                      {
                        borderColor:
                          categoryList.length != 0
                            ? COLORS.BORDER_COLOR
                            : 'rgba(28, 27, 31, 0.12)',
                      },
                    ]}
                    placeholderStyle={[
                      styles.placeholderStyle,
                      {
                        color:
                          categoryList.length == 0
                            ? 'rgba(28, 27, 31, 0.12)'
                            : COLORS.INACTIVE,
                      },
                    ]}
                    selectedTextStyle={styles.selectedTextStyle}
                    inputSearchStyle={styles.inputSearchStyle}
                    iconStyle={styles.iconStyle}
                    data={categoryList}
                    search
                    maxHeight={300}
                    disable={categoryList.length == 0}
                    labelField="value"
                    valueField="label"
                    placeholder={
                      !isFocusSoecify ? 'klusjesdienst' : values.specifyRequest
                    }
                    keyboardAvoiding
                    searchPlaceholder="Zoeken..."
                    value={values.specifyRequest}
                    onFocus={() => setIsFocusSpecify(true)}
                    onBlur={() => setIsFocusSpecify(false)}
                    onChange={(item: any) => {
                      setFieldValue('specifyRequest', item.label);
                      setIsFocusSpecify(false);
                    }}
                  />
                  {errors.specifyRequest && touched.specifyRequest && (
                    <Text
                      style={{
                        color: 'red',
                        fontSize: 11,
                        textAlign: 'center',
                      }}>
                      {errors.specifyRequest}
                    </Text>
                  )}
                </View>
                {/* <Input
                IconLeft={null}
                bgColor={COLORS.WHITE}
                IconRight={null}
                bR={5}
                bW={1}
                labelW={'20%'}
                bColor={COLORS.BORDER_COLOR}
                text="Naam"
                mV={7}
                value={values.name}
                onChangeText={handleChange('name')}
                onBlur={handleBlur('name')}
                placeholder="Vul uw naam in"
                placeholderTextColor={COLORS.PLACEHOLDER}
                errors={errors.name}
                touched={touched.name}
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
                text="Mailadres"
                mV={7}
                textWidth={'35%'}
                value={values.email}
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
                placeholder="Vul je e-mailadres in"
                placeholderTextColor={COLORS.PLACEHOLDER}
                errors={errors.email}
                touched={touched.email}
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
                touched={touched.phoneNumber}
                style={{
                  color: COLORS.BLACK,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontWeight: '500',
                }}
              /> */}
                <Input
                  IconLeft={null}
                  bgColor={COLORS.WHITE}
                  IconRight={null}
                  bR={5}
                  bW={1}
                  bColor={COLORS.BORDER_COLOR}
                  text="Straatnaam"
                  mV={7}
                  textWidth={'35%'}
                  value={values.street}
                  onChangeText={handleChange('street')}
                  onBlur={handleBlur('street')}
                  placeholder="Vul hier uw bedrijfsnaam in"
                  placeholderTextColor={COLORS.PLACEHOLDER}
                  errors={errors.street}
                  touched={touched.street}
                  style={{
                    color: COLORS.BLACK,
                    fontFamily: FONTS.ROBOTO_BOLD,
                    fontWeight: '500',
                  }}
                />
                {/* <Input
                IconLeft={null}
                bgColor={COLORS.WHITE}
                IconRight={null}
                bR={5}
                bW={1}
                bColor={COLORS.BORDER_COLOR}
                text="Huisnummer"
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
              /> */}
                <Input
                  IconLeft={null}
                  bgColor={COLORS.WHITE}
                  IconRight={null}
                  bR={5}
                  bW={1}
                  bColor={COLORS.BORDER_COLOR}
                  text="Postcode"
                  mV={7}
                  textWidth={'35%'}
                  value={values.zip_code}
                  onChangeText={(text: any) => {
                    // setPostcodeError(false)
                    setPostcode(text);
                    if (text.length == 4) {
                      setCity(text);
                      setFieldValue('zip_code', text);
                    }
                    if (text.length == 6) {
                      setCity(text);
                      setFieldValue('zip_code', text);
                    }
                    setFieldValue('zip_code', text);
                  }}
                  onBlur={handleBlur('zip_code')}
                  placeholder="Vul hier uw bedrijfsnaam in"
                  keyboardType="numeric"
                  placeholderTextColor={COLORS.PLACEHOLDER}
                  errors={errors.zip_code}
                  touched={touched.zip_code}
                  style={{
                    color: COLORS.BLACK,
                    fontFamily: FONTS.ROBOTO_BOLD,
                    fontWeight: '500',
                  }}
                />
                <Input
                  IconLeft={null}
                  bgColor={'#E3E3E3'}
                  IconRight={null}
                  bR={5}
                  bW={1}
                  bColor={COLORS.BORDER_COLOR}
                  text="Gemeente"
                  mV={7}
                  textWidth={'35%'}
                  value={city}
                  // onChangeText={handleChange('city')}
                  // onBlur={handleBlur('city')}
                  placeholder="Vul hier uw bedrijfsnaam in"
                  placeholderTextColor={COLORS.PLACEHOLDER}
                  errors={undefined}
                  touched={true}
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
                <View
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
                        Beschrijving
                      </Text>
                      <TextInput
                        style={{
                          color: COLORS.BLACK,
                          fontFamily: FONTS.ROBOTO_BOLD,
                          fontWeight: '500',
                          textAlignVertical: 'top',
                        }}
                        value={values.desc}
                        onChangeText={handleChange('desc')}
                        onBlur={handleBlur('desc')}
                        placeholder="Beschrijf hier uw aanvraag"
                        placeholderTextColor={COLORS.PLACEHOLDER}
                        multiline={true}
                        numberOfLines={10}
                      />
                    </View>
                  </View>
                </View>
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
                    // onPress={() => {
                    //   if (dirty) {
                    //     console.log('Form is dirty!');
                    //     handleSubmit();
                    //   } else {
                    //     console.log('Form is not dirty');
                    //   }
                    // }}
                    onPress={handleSubmit}
                    disabled={!isValid}
                    bW={1}
                    text={'Versturen'}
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
      </KeyboardAvoidingView>
    </ScrollView>
  );
};

export default CompanyContact;

const styles = StyleSheet.create({
  postCodeContainer: {
    backgroundColor: 'white',
    paddingVertical: 8,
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
  desc: {
    color: COLORS.INACTIVE,
    fontWeight: '400',
    fontSize: 16,
    fontFamily: FONTS.ROBOTO_BOLD,
    lineHeight: 28,
    width: DIMENSIONS.SCREEN_WIDTH * 0.9,
    // textAlign: 'justify',
  },
  desc2: {
    color: COLORS.INACTIVE,
    fontWeight: '400',
    fontSize: 16,
    fontFamily: FONTS.ROBOTO_BOLD,
    lineHeight: 28,
    // textAlign: 'justify',
  },
});
