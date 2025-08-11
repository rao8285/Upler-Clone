import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  KeyboardAvoidingView,
  TextInput,
  ToastAndroid,
  useColorScheme,
  SafeAreaView,
} from 'react-native';
import {API, APPLICANT_API} from '../../api/api';
import axios from 'axios';
import ActivityLoader from '../../components/ActivityLoader';
import * as yup from 'yup';
import {COLORS, DIMENSIONS, FONTS} from '../../constants/index';
import {Formik} from 'formik';
import Input from '../../components/Input';
import Button from '../../components/Button';
import {Dropdown} from 'react-native-element-dropdown';
import {useDispatch, useSelector} from 'react-redux';
import RequestAPI from '../../api/RequestAPI';
import {
  setApplicantLeads,
  setBelgiumPosCode,
  setCountry,
  setMainCategories,
  setProfileDetails,
  setWebsiteLink,
} from '../../redux/actions';
import Config from 'react-native-config';
import {PLATFORM_IOS} from '../../constants/DIMENSIONS';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
// import {SafeAreaView} from 'react-native-safe-area-context';
import Header from '../../components/Header';
import {NetworkInfo} from 'react-native-network-info';

const ValidateSchema = yup.object().shape({
  postcode: yup.string().required('vul a.u.b. uw postcode in'),
  newApplication: yup.string().required('selecteer een optie'),
  // specifyRequest: yup.string().required('Specificeer uw verzoek'),
  location: yup.string().required('Geef uw locatie op'),
  street: yup.string().required('Vul uw straatnaam in'),
  desc: yup.string().required('Voer uw beschrijving in'),
  deadline: yup.string().required('Selecteer een deadline'),
});

const NewRequest = ({navigation}: any) => {
  const theme = useColorScheme();
  const isDark = theme === 'dark';

  const [loader, setLoader] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [isFocusApp, setIsFocusApp] = useState(false);
  const [isFocusSoecify, setIsFocusSpecify] = useState(false);
  const [isFocusLoc, setIsFocusLoc] = useState(false);
  const [isFocus, setIsFocus] = useState(false);
  const [postcode, setPostcode] = useState('');
  const dispatch = useDispatch();
  const {profileDetails, belgiumPostCodes, mainCategories, userID, country} =
    useSelector((state: any) => state);
  const [local, setLocal] = useState('');
  const [values, setPrevData] = useState<any>([]);
  const [postCodes, setPostCodes] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [initialValues, setInitialValues] = useState<any>([]);
  const [ipAddress, setIPAddress] = useState('');
  const [mainCategoryData, setMainCategoryData] = useState([]);
  const [subCat, setSubCat] = useState('');
  const [city, setCty] = useState('');
  const [postcodeError, setPostcodeError] = useState('');
  const [lead_sub_category_name, set_lead_sub_category_name] = useState('');

  let data2 = {};
  let temp2 = [
    {
      name: 'Zo snel mogelijk',
      id: 'Zo snel mogelijk',
    },
    {
      name: 'Binnen de 3 maanden',
      id: 'Binnen de 3 maanden',
    },
    {
      name: 'Binnen de 6 maanden',
      id: 'Binnen de 6 maanden',
    },
    {
      name: 'Dit jaar',
      id: 'Dit jaar',
    },
    {
      name: 'Volgend jaar',
      id: 'Volgend jaar',
    },
  ];
  let temp = [
    {
      name: 'Antwerpen',
      id: 'Antwerpen',
    },
    {
      name: 'Limburg',
      id: 'Limburg',
    },
    {
      name: 'Vlaams-Brabant',
      id: 'Vlaams-Brabant',
    },
    {
      name: 'Brussel',
      id: 'Brussel',
    },
    {
      name: 'Oost-Vlaanderen',
      id: 'Oost-Vlaanderen',
    },
    {
      name: 'West-Vlaanderen',
      id: 'West-Vlaanderen',
    },
  ];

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
        const newData: any = Object.entries(res.data.main_category_list).map(
          ([key, value]) => ({
            label: key,
            value: value,
          }),
        );
        setMainCategoryData(newData);
        // getLeads();
      }
    } catch (error) {
      console.log('MAINCAT ER', error);
    }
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
    if (mainCategories.length < 1) getMainCategories();
    else {
      const newData: any = Object.entries(mainCategories).map(
        ([key, value]) => ({
          label: key,
          value: value,
        }),
      );
      setMainCategoryData(newData);
    }
    // if (belgiumPostCodes.length < 1) getPostCodes();
    // else {
    //   const newData: any = Object.entries(belgiumPostCodes).map(
    //     ([key, value]) => ({
    //       label: value,
    //     }),
    //   );
    //   setPostCodes(newData);
    // }
  }, []);

  useEffect(() => {
    NetworkInfo.getIPAddress()
      .then((res: any) => {
        setIPAddress(res);
      })
      .catch(err => console.log(err));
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
        // setValue(res.data?.user_details?.zip_code);
        setLocalAuthority(res.data?.user_details?.zip_code);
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

  const setLocalAuthority = async (postcode: string) => {
    try {
      console.log('asdads', postcode);
      RequestAPI.getRequest(
        (country == '1_bl' || country == null) 
          ? `${API.SELECT_BELGIUM_POSTCODE}?zipcode=${postcode}`
          : `${API.SELECT_NETHERLAND_POSTCODE}?nl_zipcode=${postcode}`,
        '',
        {},
        {},
        (res: any) => {
          if (!res.error) {
            console.log('RESS', res.data);
            setLocal(res.data[0]);
          } else {
            console.log('DATA', res.error);
          }
        },
      );
    } catch (err) {
      console.log('ERR CITY', err);
    }
  };
  const setSubCategories = async (categoryID: string) => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      RequestAPI.getRequest(
        `${APPLICANT_API.GET_SUB_CATEGORIES}/${categoryID}`,
        '',
        {},
        {},
        (res: any) => {
          if (!res.error) {
            if (res.data.sub_category_list.length == 0) {
              setSubCategory([]);
            } else {
              const newData: any = Object.entries(
                res.data.sub_category_list,
              ).map(([key, value]) => ({
                label: key,
                value: value,
              }));
              console.log('SUB LIST', newData);
              setSubCategory(newData);
              // const t = newData.filter(
              //   (item: any) =>
              //     item.label == data?.details?.lead_sub_category_name,
              // );
              setSubCat(newData[0].value);
              set_lead_sub_category_name(newData[0].label);
            }
          } else {
            console.log('DATA', res.error);
          }
        },
      );
    } catch (err) {
      console.log('NEWQEQE', err);
    }
  };

  const sendData = async (values: any) => {
    let payload = new FormData();
    payload.append('lead_category_name', values.newApplication);
    payload.append('lead_sub_category_name', lead_sub_category_name);
    payload.append('location', values.location);
    payload.append('deadline', values.deadline);
    payload.append('house_number', values.street);
    payload.append('lead_main_desc', values.desc);
    payload.append('your-postcode', values.postcode);
    payload.append('city', city);
    payload.append('client_ip', ipAddress);
    payload.append('website', 'application');
    payload.append('page_name', 'application');
    payload.append('key', Config.REACT_APP_API_KEY);
    payload.append('type', 'normal');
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
        navigation.goBack();
      } else {
        dispatch(setApplicantLeads([]));
        navigation.goBack();
      }
    } catch (error) {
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
        setLocal('');
        setPostcode('');
      } else {
        setPostcodeError('');
        console.log('DATAs CIty', res.data);
        setCty(res.data[0]);
      }
    } catch (err) {
      setPostcodeError('');
      console.log('ERR set CITY', err?.response);
    }
  };
  const [labelWidth, setLabelWidth] = useState(0);

  useEffect(() => {
    const averageCharWidth = PLATFORM_IOS ? 6.5 : 6.5; // Adjust this value according to your font and styling
    const textWidth = 'Beschrijving opdracht'.length * averageCharWidth;
    setLabelWidth(textWidth);
  }, []);
  return (
    <>
      <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
        <Header headerName="Nieuwe aanvraag" showRightButton={false} />
        <KeyboardAvoidingView
          style={{flex: 1, backgroundColor: 'white'}}
          behavior={PLATFORM_IOS ? 'padding' : undefined}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardDismissMode="interactive"
            keyboardShouldPersistTaps="handled"
            style={{backgroundColor: COLORS.WHITE}}>
            <Formik
              initialValues={{
                newApplication: '',
                postcode: '',
                deadline: '',
                street: '',
                // specifyRequest: '',
                location: '',
                desc: '',
                city: '',
              }}
              validationSchema={ValidateSchema}
              onSubmit={values => {
                console.log('VALUES', values);
                if (subCat.trim() == '' && subCategory.length != 0) {
                  Toast.show({
                    type: 'iPhone',
                    text1: 'Kies alstublieft één subcategorie',
                  });
                } else {
                  sendData(values);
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
                setFieldValue,
                dirty,
                setTouched
              }) => {
                return (
                  <View style={{marginVertical: 20}}>
                    <View style={styles.postCodeContainer}>
                      {(isFocusApp || values.newApplication.length > 0) && (
                        <Text style={styles.label}>
                          {'Aanvraag voor (categorie)'}
                        </Text>
                      )}
                      <Dropdown
                        style={styles.dropdown}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        itemTextStyle={styles.selectedTextStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        iconStyle={styles.iconStyle}
                        data={mainCategoryData}
                        search
                        maxHeight={300}
                        labelField="value"
                        valueField="label"
                        placeholder={
                          !isFocusApp
                            ? 'Waarvoor wilt u een aanvraag doen?'
                            : values.newApplication
                        }
                        keyboardAvoiding
                        searchPlaceholder="Zoeken..."
                        value={values.newApplication}
                        onFocus={() => setIsFocusApp(true)}
                        onBlur={() => setIsFocusApp(false)}
                        onChange={(item: any) => {
                          setFieldValue('newApplication', item.label);
                          setSubCategories(item.label);
                          setIsFocusApp(false);
                          setSubCat('');
                          setSubCategory([]);
                          set_lead_sub_category_name('');
                        }}
                      />
                      {errors.newApplication && touched.newApplication && (
                        <Text
                          style={{
                            color: 'red',
                            fontSize: 11,
                            textAlign: 'center',
                          }}>
                          {errors.newApplication}
                        </Text>
                      )}
                    </View>
                    <View style={styles.postCodeContainer}>
                      {(isFocusSoecify || subCat.length > 0) && (
                        <Text
                          style={[
                            styles.label,
                            {
                              color:
                                subCategory.length == 0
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
                              subCategory.length != 0
                                ? COLORS.BORDER_COLOR
                                : 'rgba(28, 27, 31, 0.12)',
                          },
                        ]}
                        placeholderStyle={[
                          styles.placeholderStyle,
                          {
                            color:
                              subCategory.length == 0
                                ? 'rgba(28, 27, 31, 0.12)'
                                : COLORS.INACTIVE,
                          },
                        ]}
                        selectedTextStyle={styles.selectedTextStyle}
                        itemTextStyle={styles.selectedTextStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        iconStyle={styles.iconStyle}
                        data={subCategory}
                        search
                        maxHeight={300}
                        disable={subCategory.length == 0}
                        labelField="value"
                        valueField="value"
                        placeholder={
                          subCategory.length > 0
                            ? subCategory[0].value
                            : 'Specifieer uw aanvraag'
                        }
                        keyboardAvoiding
                        searchPlaceholder="Zoeken..."
                        value={subCat}
                        onFocus={() => setIsFocusSpecify(true)}
                        onBlur={() => setIsFocusSpecify(false)}
                        onChange={(item: any) => {
                          setFieldValue('specifyRequest', item.value);
                          setSubCat(item.value);
                          set_lead_sub_category_name(item.label);
                          setIsFocusSpecify(false);
                        }}
                      />
                      {/* <Text
                      style={{
                        color: 'red',
                        fontSize: 11,
                        textAlign: 'center',
                      }}>
                      {subCategory.length + ' ' + subCat.length}
                    </Text> */}
                      {/* {errors.specifyRequest && touched.specifyRequest && (
                      <Text
                        style={{
                          color: 'red',
                          fontSize: 11,
                          textAlign: 'center',
                        }}>
                        {errors.specifyRequest}
                      </Text>
                    )} */}
                    </View>
                    <View style={styles.postCodeContainer}>
                      {(isFocusLoc || values.location.length > 0) && (
                        <Text style={styles.label}>
                          {'Locatie van de werf?'}
                        </Text>
                      )}
                      <Dropdown
                        style={styles.dropdown}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        itemTextStyle={styles.selectedTextStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        iconStyle={styles.iconStyle}
                        data={temp}
                        search
                        maxHeight={300}
                        labelField="name"
                        valueField="id"
                        placeholder={!isFocusLoc ? 'Antwerp' : values.location}
                        keyboardAvoiding
                        searchPlaceholder="Zoeken..."
                        value={values.location}
                        onFocus={() => setIsFocusLoc(true)}
                        onBlur={() => setIsFocusLoc(false)}
                        onChange={(item: any) => {
                          setFieldValue('location', item.name);
                          setIsFocusLoc(false);
                        }}
                      />
                      {errors.location && touched.location && (
                        <Text
                          style={{
                            color: 'red',
                            fontSize: 11,
                            textAlign: 'center',
                          }}>
                          {errors.location}
                        </Text>
                      )}
                    </View>
                    <Input
                      IconLeft={null}
                      bgColor={COLORS.WHITE}
                      IconRight={null}
                      bR={5}
                      bW={1}
                      textWidth={'25%'}
                      bColor={COLORS.BORDER_COLOR}
                      text="Postcode"
                      mV={7}
                      value={values.postcode}
                      // keyboardType="numeric"
                      onChangeText={(text: any) => {
                        // setPostcodeError(false)
                        setPostcode(text);
                        if (text.length == 4) {
                          setCity(text);
                          setFieldValue('postcode', text);
                        }
                        if (text.length == 6) {
                          setCity(text);
                          setFieldValue('postcode', text);
                        }
                        setFieldValue('postcode', text);
                      }}
                      autoCapitalize="characters"
                      onBlur={handleBlur('postcode')}
                      placeholder="Postcode"
                      placeholderTextColor={COLORS.PLACEHOLDER}
                      errors={errors.postcode}
                      touched={touched.postcode}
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
                      w="full"
                      textWidth={'30%'}
                      bColor={COLORS.BORDER_COLOR}
                      text="Gemeente"
                      mV={7}
                      value={city}
                      placeholder="Brussel"
                      placeholderTextColor={COLORS.PLACEHOLDER}
                      errors={undefined}
                      touched={true}
                      // onChangeText={handleChange('city')}
                      // onBlur={handleBlur('city')}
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
                    {/* </View> */}
                    <Input
                      IconLeft={null}
                      bgColor={COLORS.WHITE}
                      IconRight={null}
                      bR={5}
                      bW={1}
                      textWidth={'25%'}
                      bColor={COLORS.BORDER_COLOR}
                      text="Straatnaam + huisnr."
                      mV={7}
                      value={values.street}
                      onChangeText={handleChange('street')}
                      onBlur={handleBlur('street')}
                      placeholder="graaf boudewijn i straat nr 8"
                      placeholderTextColor={COLORS.PLACEHOLDER}
                      errors={errors.street}
                      touched={touched.street}
                      style={{
                        color: COLORS.BLACK,
                        fontFamily: FONTS.ROBOTO_BOLD,
                        fontWeight: '500',
                      }}
                    />
                    <View style={styles.postCodeContainer}>
                      {(isFocus || values.deadline.length > 0) && (
                        <Text style={styles.label}>{'Deadline?'}</Text>
                      )}
                      <Dropdown
                        style={styles.dropdown}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        itemTextStyle={styles.selectedTextStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        iconStyle={styles.iconStyle}
                        data={temp2}
                        search
                        dropdownPosition="top"
                        maxHeight={300}
                        labelField="name"
                        valueField="id"
                        placeholder={!isFocus ? 'Deadline' : values.deadline}
                        keyboardAvoiding
                        searchPlaceholder="Zoeken..."
                        value={values.deadline}
                        onFocus={() => setIsFocus(true)}
                        onBlur={() => setIsFocus(false)}
                        onChange={(item: any) => {
                          setFieldValue('deadline', item.name);
                          setIsFocus(false);
                        }}
                      />
                      {errors.deadline && touched.deadline && (
                        <Text
                          style={{
                            color: 'red',
                            fontSize: 11,
                            textAlign: 'center',
                          }}>
                          {errors.deadline}
                        </Text>
                      )}
                    </View>
                    <Input
                      IconLeft={null}
                      bgColor={COLORS.WHITE}
                      IconRight={null}
                      bR={5}
                      bW={1}
                      textWidth={'25%'}
                      bColor={COLORS.BORDER_COLOR}
                      text="Beschrijving opdracht"
                      mV={7}
                      value={values.desc}
                      onChangeText={handleChange('desc')}
                      onBlur={handleBlur('desc')}
                      placeholder="Beschrijf hier uw aanvraag"
                      placeholderTextColor={COLORS.PLACEHOLDER}
                      errors={undefined}
                      touched={true}
                      multiline
                      numberOfLines={5}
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
                            Beschrijving opdracht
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
                    </View> */}
                    <View
                      style={{
                        width: DIMENSIONS.SCREEN_WIDTH * 0.5,
                        // alignSelf: 'center',
                        justifyContent: 'space-between',
                        flexDirection: 'row',
                        marginHorizontal: 20,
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
                            const allTouched = {}
                            Object.keys(values).forEach(key => {
                              if (!values[key]) {
                                allTouched[key] = true
                                console.log('Form is not dirty');
                              }
                            });
                            setTouched(allTouched)
                          }
                        }}
                        disabled={!isValid}
                        bW={1}
                        text={'Verzenden'}
                        textSize={15}
                        w={'half'}
                        bR={30}
                        pH={1}
                        pV={10}
                      />
                      {/* <Button
                        bColor={'#D32D2D'}
                        bgColor={'#D32D2D'}
                        textColor={COLORS.WHITE}
                        onPress={() => setOpenDelete(true)}
                        bW={1}
                        text={'Annuleren'}
                        textSize={15}
                        w={DIMENSIONS.SCREEN_WIDTH * 0.3}
                        bR={30}
                        pH={5}
                        pV={10}
                      /> */}
                    </View>
                  </View>
                );
              }}
            </Formik>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
      <ActivityLoader visible={loader} />
    </>
  );
};

export default NewRequest;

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
});
