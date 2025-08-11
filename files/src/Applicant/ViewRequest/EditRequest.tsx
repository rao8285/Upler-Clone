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
} from 'react-native';
import {API, APPLICANT_API} from '../../../api/api';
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
  setApplicantLeads,
  setBelgiumPosCode,
  setCountry,
  setMainCategories,
  setProfileDetails,
  setWebsiteLink,
} from '../../../redux/actions';
import Config from 'react-native-config';
import {PLATFORM_IOS} from '../../../constants/DIMENSIONS';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import {SafeAreaView} from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import DeleteRequest from '../DeleteRequest';

const ValidateSchema = yup.object().shape({
  postcode: yup.string().required('vul a.u.b. uw postcode in'),
  newApplication: yup.string().required('selecteer een optie'),
  // specifyRequest: yup.string().notRequired(),
  location: yup.string().required('Geef uw locatie op'),
  street: yup.string().required('Vul uw straatnaam in'),
  // desc: yup.string().required('Geef uw locatie op'),
});

const EditRequest = ({navigation, route}: any) => {
  const theme = useColorScheme();
  const isDark = theme === 'dark';
  const {data, mainCategory} = route.params;

  const [loader, setLoader] = useState(false);
  const [isFocusApp, setIsFocusApp] = useState(false);
  const [isFocusSoecify, setIsFocusSpecify] = useState(false);
  const [isFocusLoc, setIsFocusLoc] = useState(false);
  const [isFocus, setIsFocus] = useState(false);
  const [postcode, setPostcode] = useState('');
  const dispatch = useDispatch();
  const {profileDetails, belgiumPostCodes, mainCategories, userID, country} =
    useSelector((state: any) => state);
  const [openDelete, setOpenDelete] = useState(false);
  const [local, setLocal] = useState('');
  const [cat, setCat] = useState('');
  const [subCat, setSubCat] = useState('');
  const [postCodes, setPostCodes] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [mainCategoryData, setMainCategoryData] = useState([]);
  const [lead_category_name, set_lead_category_name] = useState('');
  const [lead_sub_category_name, set_lead_sub_category_name] = useState('');
  const [lines, setLines] = useState(1);

  let getCategoryName: any = [];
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
  useEffect(() => {
    setLoader(true);
    setSubCategories(mainCategory);
    if (mainCategories.length < 1) getMainCategories();
    else {
      const newData: any = Object.entries(mainCategories).map(
        ([key, value]) => ({
          label: key,
          value: value,
        }),
      );
      setMainCategoryData(newData);

      getCategoryName = newData.filter((val: any) => val.label == mainCategory);
      if (getCategoryName && getCategoryName.length > 0) {
        setCat(getCategoryName[0].value);
        set_lead_category_name(getCategoryName[0].label);
      }
      setLoader(false);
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

  const [labelWidth, setLabelWidth] = useState(0);

  const setSubCategories = async (categoryID: string) => {
    // setLoader(true);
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
              console.log('SUB LIST Length', res.data.sub_category_list);
              setSubCategory([]);
              setSubCat('');
            } else {
              const newData: any = Object.entries(
                res.data.sub_category_list,
              ).map(([key, value]) => ({
                label: key,
                value: value,
              }));
              console.log('SUB LIST', newData);
              setSubCategory(newData);
              const t = newData.filter(
                (item: any) =>
                  item.label == data?.details?.lead_sub_category_name,
              );
              setSubCat(t[0].value);
              set_lead_sub_category_name(t[0].label);
            }
            // setLoader(false);
          } else {
            console.log('DATA', res.error);
            // setLoader(false);
          }
        },
      );
    } catch (err) {
      // setLoader(false);
      console.log('NEWQEQE', err);
    }
  };

  const handleContentSizeChange = (event: any) => {
    const {contentSize} = event.nativeEvent;
    const approximateLineHeight = 16; // Set this value based on your TextInput's font size and line height.
    const linesCount = Math.ceil(contentSize.height / approximateLineHeight);
    setLines(linesCount); // Update the number of lines based on content height
  };

  useEffect(() => {
    const averageCharWidth = PLATFORM_IOS ? 6.5 : 6.5; // Adjust this value according to your font and styling
    const textWidth = 'Beschrijving opdracht'.length * averageCharWidth;
    setLabelWidth(textWidth);
  }, []);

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
        navigation.navigate('ApplicantRequests');
      } else {
        dispatch(setApplicantLeads([]));
        navigation.navigate('ApplicantRequests');
      }
    } catch (error) {
      console.log('ERRRR', error);
    }
  };

  const sendData = async (values: any) => {
    let payload = new FormData();
    payload.append('lead_id', data.lead_id);
    payload.append('key', Config.REACT_APP_API_KEY);
    payload.append('lead_category_id', lead_category_name);
    payload.append('lead_sub_category_id', lead_sub_category_name);
    payload.append('location', values.location);
    payload.append('house_number', values.street);
    payload.append('cityname', values.city);
    payload.append('postal_code', values.postcode);
    payload.append('lead_main_desc', values.desc);
    // payload.append('vat', values.vat);
    // payload.append('number', values.number);
    // payload.append('business_info', values.buss_info);
    // payload.append('user_id', userID);
    console.log('LOGS', payload.getParts());
    try {
      setLoader(true);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: APPLICANT_API.UPDATE_LEAD,
        data: payload,
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (res.data) {
        setLoader(false);
        console.log('RES', res.data);
        Toast.show({type: 'iPhone', text1: 'Leadgegevens bijgewerkt'});
        // : ToastAndroid.show('Profielgegevens bijgewerkt', ToastAndroid.SHORT);
        getApplicantLeads();
        // navigation.goBack();
      }
    } catch (error) {
      setLoader(false);
      // ToastAndroid.show(
      //   'Registratie kon niet worden voltooid. Probeer het opnieuw!!!',
      //   ToastAndroid.SHORT,
      // );
      console.log('SEND ERROR', error);
    }
  };

  const CITYS = [
    {
      id: 1,
      name: 'Antwerpen',
    },
    {
      id: 2,
      name: 'Limburg',
    },
    {
      id: 3,
      name: 'Vlaams-Brabant',
    },
    {
      id: 4,
      name: 'Brussel',
    },
    {
      id: 5,
      name: 'Oost-Vlaanderen',
    },
    {
      id: 6,
      name: 'West-Vlaanderen',
    },
  ];

  return (
    <>
      <KeyboardAvoidingView
        style={{flex: 1, backgroundColor: 'white'}}
        behavior={PLATFORM_IOS ? 'padding' : undefined}
        keyboardVerticalOffset={PLATFORM_IOS ? 200 : 0}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardDismissMode="interactive"
          keyboardShouldPersistTaps="handled"
          style={{backgroundColor: COLORS.WHITE, flex: 1}}>
          <View style={{margin: 15}}>
            <Text style={styles.leadDetails2}>
              Uw aanvraag wijzigen / verwijderen
            </Text>
            <Text style={styles.leadDetails}>
              Hieronder kan u uw aanvraag bewerken of verwijderen (klik hiervoor
              onderaan op annuleren).
              {/* Hieronder kan u uw aanvraag verwijderen (details, beschrijving en
              contactgegevens). Onderaan het formulier kan u ook uw aanvraag
              definitief. */}
            </Text>
          </View>
          <Formik
            initialValues={{
              newApplication: cat,
              postcode: data?.p_code,
              // deadline: '',
              street: data?.house_number,
              // specifyRequest: subCat,
              location: data?.details?.location,
              desc: data?.job_desc,
              city: data?.details?.city,
            }}
            validationSchema={ValidateSchema}
            onSubmit={values => {
              console.log(subCat, 'VALUES', values);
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
            }) => {
              useEffect(() => {
                setFieldValue('newApplication', cat);
                // setFieldValue('specifyRequest', subCat);
              }, [cat]);
              return (
                <View style={{marginBottom: 20}}>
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
                      inputSearchStyle={styles.inputSearchStyle}
                      iconStyle={styles.iconStyle}
                      data={mainCategoryData}
                      search
                      maxHeight={300}
                      labelField="value"
                      valueField="value"
                      placeholder={values.newApplication}
                      keyboardAvoiding
                      searchPlaceholder="Zoeken..."
                      value={values.newApplication}
                      onFocus={() => setIsFocusApp(true)}
                      onBlur={() => setIsFocusApp(false)}
                      onChange={(item: any) => {
                        setFieldValue('newApplication', item.value);
                        setSubCategories(item.label);
                        set_lead_category_name(item.label);
                        setIsFocusApp(false);
                        setSubCat('');
                        setSubCategory([]);
                        set_lead_sub_category_name('');
                      }}
                    />
                    {/* <Text
                      style={{
                        color: 'red',
                        fontSize: 11,
                        textAlign: 'center',
                      }}>
                      {values.newApplication}
                    </Text> */}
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
                    {(isFocusLoc || data?.details?.location.length > 0) && (
                      <Text style={styles.label}>{'Locatie van de werf?'}</Text>
                    )}
                    <Dropdown
                      style={styles.dropdown}
                      placeholderStyle={styles.placeholderStyle}
                      selectedTextStyle={styles.selectedTextStyle}
                      inputSearchStyle={styles.inputSearchStyle}
                      iconStyle={styles.iconStyle}
                      data={CITYS}
                      search
                      maxHeight={300}
                      labelField="name"
                      valueField="name"
                      placeholder={values.location}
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
                    keyboardType="numeric"
                    onChangeText={handleChange('postcode')}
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
                    bgColor={COLORS.WHITE}
                    IconRight={null}
                    bR={5}
                    bW={1}
                    w="full"
                    textWidth={'30%'}
                    bColor={COLORS.BORDER_COLOR}
                    text="Gemeente"
                    mV={7}
                    value={values.city}
                    placeholder="harelbeke"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.city}
                    touched={touched.city}
                    onChangeText={handleChange('city')}
                    onBlur={handleBlur('city')}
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
                  {/* <Input
                    IconLeft={null}
                    bgColor={COLORS.WHITE}
                    IconRight={null}
                    bR={5}
                    bW={1}
                    textWidth={'25%'}
                    bColor={COLORS.BORDER_COLOR}
                    text="Deadline?"
                    mV={7}
                    value={values.deadline}
                    onChangeText={handleChange('deadline')}
                    onBlur={handleBlur('deadline')}
                    placeholder="graaf boudewijn i straat nr 8"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.deadline}
                    touched={touched.deadline}
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                  /> */}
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
                          numberOfLines={lines}
                          onContentSizeChange={handleContentSizeChange}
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
                          console.log('Form is not dirty');
                        }
                      }}
                      disabled={!isValid}
                      bW={1}
                      text={'Update'}
                      textSize={15}
                      w={'quarter'}
                      bR={30}
                      pH={1}
                      pV={10}
                    />
                    <Button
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
                    />
                  </View>
                </View>
              );
            }}
          </Formik>
        </ScrollView>
      </KeyboardAvoidingView>
      <DeleteRequest
        openDelete={openDelete}
        setOpenDelete={setOpenDelete}
        data={data}
      />
      {loader && <ActivityLoader visible={loader} />}
    </>
  );
};

export default EditRequest;

const styles = StyleSheet.create({
  postCodeContainer: {
    backgroundColor: 'white',
    paddingVertical: 8,
    width: DIMENSIONS.SCREEN_WIDTH * 0.92,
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
    top: 0,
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
  leadDetails: {
    color: COLORS.BLACK,
    fontFamily: FONTS.ROBOTO_REGULAR,
    fontSize: 14,
    fontWeight: '300',
    // textAlign: 'justify',
    marginHorizontal: 10,
    lineHeight: 22,
  },
  leadDetails2: {
    color: COLORS.BLACK,
    fontFamily: FONTS.ROBOTO_REGULAR,
    fontSize: 14,
    fontWeight: '600',
    // textAlign: 'justify',
    marginHorizontal: 10,
    lineHeight: 22,
  },
});
