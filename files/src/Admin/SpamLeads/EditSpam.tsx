import React, {useState, useEffect, useRef, useCallback} from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  KeyboardAvoidingView,
  TextInput,
  useColorScheme,
  TouchableOpacity,
  Modal,
  Animated,
  FlatList,
  StatusBar,
  Image,
} from 'react-native';
import {ADMIN_API, API, APPLICANT_API} from '../../../api/api';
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
import DeleteSpam from './DeleteSpam';
import CheckBox from '../../../components/CheckBox';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import RBSheet, {RBSheetProps} from 'react-native-raw-bottom-sheet';

const Tab = createMaterialTopTabNavigator();
const ValidateSchema = yup.object().shape({
  normal_price: yup.string().required('Voer Normale prijs in'),
  exclusive_price: yup.string().required('Voer Exclusieve prijs in'),
  limit: yup.string().required('Voer de leadlimiet in'),
  desc: yup.string().required('Voer de functiebeschrijving in'),
});

const EditRequest = ({navigation, route}: any) => {
  const theme = useColorScheme();
  const isDark = theme === 'dark';
  const {data, lead_id, categoriesSelected, subCategoriesSelected} =
    route.params;

  const [loader, setLoader] = useState(false);
  const [isFocusApp, setIsFocusApp] = useState(false);
  const [isFocusSoecify, setIsFocusSpecify] = useState(false);
  const [isFocusLoc, setIsFocusLoc] = useState(false);
  const [modal, setModal] = useState(false);
  const [postcode, setPostcode] = useState('');
  const dispatch = useDispatch();
  const {profileDetails, belgiumPostCodes, mainCategories, userID, country} =
    useSelector((state: any) => state);
  const [openDelete, setOpenDelete] = useState(false);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [postCodes, setPostCodes] = useState([]);
  const [lines, setLines] = useState(1);
  const [pushNotifications, setPushNotifications] = useState(
    data?.lead_details?.approve || false,
  );
  const [labelWidth, setLabelWidth] = useState(0);
  const bottomSheetRef = useRef();

  const Tab = createMaterialTopTabNavigator();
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

  const sendData = async (values: any) => {
    let payload = new FormData();
    payload.append('lead_id', lead_id);
    payload.append('key', Config.REACT_APP_API_KEY);
    payload.append('approve', pushNotifications ? 1 : 0);
    payload.append('location', values.location);
    payload.append('limit', values.limit);
    payload.append('exclusive_price', values.exclusive_price);
    payload.append('normal_price', values.normal_price);
    payload.append('job_description', values.desc);
    try {
      setLoader(true);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: ADMIN_API.UPDATE_SPAM_LEAD,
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

  useEffect(() => {
    const newData: any = data?.sub_categories
      ? Object.entries(data?.sub_categories).map(([key, value]) => ({
          label: key,
          value: value,
          selected: 'not_selected',
        }))
      : [];
    setSubCategories(
      [...newData, ...subCategoriesSelected].sort((a, b) => a.label - b.label),
    );

    const newData2: any = data?.categories
      ? Object.entries(data?.categories).map(([key, value]) => ({
          label: key,
          value: value,
          selected: 'not_selected',
        }))
      : [];
    setCategories(
      [...newData2, ...categoriesSelected].sort((a, b) => a.label - b.label),
    );
  }, []);

  const SubCategories = React.memo(() => {
    const [categoriesFinal, setCategoriesFinal] = useState([]);
    const renderItem = useCallback(({item}: any) => {
      return (
        <View style={{flex: 1}} key={item.index}>
          <CheckBox
            errors={undefined}
            radioColor={COLORS.BLUE}
            selected1={item.selected}
            setSelected1={() => {
              const updatedData: any = subCategories.map((dataItem: any) => {
                if (dataItem.label === item.label) {
                  return {
                    ...dataItem,
                    selected:
                      dataItem.selected !== 'selected'
                        ? 'selected'
                        : 'not_selected',
                  };
                }
                return dataItem;
              });
              setSubCategories(updatedData);
              let selectedData: any = [];
              updatedData.map((item: any) => {
                if (item.selected == 'selected') {
                  selectedData.push(item.id);
                }
              });
              setCategoriesFinal(selectedData);
            }}
            value={`${item.value} (${item.label})`}
            boxD={18}
            screen="applicant"
          />
        </View>
      );
    }, []);
    return (
      <View
        style={{
          backgroundColor: COLORS.LIGHT_BLUE,
          paddingHorizontal: 15,
          paddingBottom: 25,
        }}>
        <FlatList
          data={subCategories}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          extraData={categoriesFinal}
          renderItem={renderItem}
        />
        {/* <TouchableOpacity
          style={styles.filter}
          onPress={() => console.log('asC')}>
          <Image source={require('../../../assets/images/WhiteTick.png')} />
        </TouchableOpacity> */}
      </View>
    );
  });

  const Categories = React.memo(() => {
    const [categoriesFinal, setCategoriesFinal] = useState([]);
    const renderItem = useCallback(({item}: any) => {
      return (
        <View style={{flex: 1}} key={item.index}>
          <CheckBox
            errors={undefined}
            radioColor={COLORS.BLUE}
            selected1={item.selected}
            setSelected1={() => {
              const updatedData: any = categories.map((dataItem: any) => {
                if (dataItem.label === item.label) {
                  return {
                    ...dataItem,
                    selected:
                      dataItem.selected !== 'selected'
                        ? 'selected'
                        : 'not_selected',
                  };
                }
                return dataItem;
              });
              setCategories(updatedData);
              let selectedData: any = [];
              updatedData.map((item: any) => {
                if (item.selected == 'selected') {
                  selectedData.push(item.id);
                }
              });
              setCategoriesFinal(selectedData);
            }}
            value={`${item.value} (${item.label})`}
            boxD={18}
            screen="applicant"
          />
        </View>
      );
    }, []);
    return (
      <View
        style={{
          backgroundColor: COLORS.LIGHT_BLUE,
          paddingHorizontal: 15,
          paddingBottom: 25,
        }}>
        <FlatList
          data={categories}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          extraData={categoriesFinal}
          renderItem={renderItem}
        />

        {/* <TouchableOpacity
          style={styles.filter}
          onPress={() => console.log('aC')}>
          <Image source={require('../../../assets/images/WhiteTick.png')} />
        </TouchableOpacity> */}
      </View>
    );
  });

  return (
    <>
      <KeyboardAvoidingView
        style={{flex: 1, backgroundColor: 'white'}}
        behavior={PLATFORM_IOS ? 'padding' : undefined}
        keyboardVerticalOffset={PLATFORM_IOS?DIMENSIONS.SCREEN_HEIGHT * 0.2:0}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardDismissMode="interactive"
          keyboardShouldPersistTaps="handled"
          style={{backgroundColor: COLORS.WHITE, flex: 1}}>
          <View style={{margin: 15}}>
            <Text style={styles.leadDetails2}>
              Spamverzoek wijzigen/verwijderen
            </Text>
            <Text style={styles.leadDetails}>
              Hieronder kan u uw aanvraag bewerken of verwijderen (klik hiervoor
              onderaan op annuleren).
            </Text>
          </View>
          <Formik
            initialValues={{
              limit: data?.lead_details?.limit,
              normal_price: data?.lead_details?.normal_price,
              desc: data?.lead_details?.job_description,
              exclusive_price: data?.lead_details?.exclusive_price,
            }}
            validationSchema={ValidateSchema}
            onSubmit={values => {
              console.log(values);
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
              dirty,
            }) => {
              return (
                <View style={{marginBottom: 20}}>
                  <Input
                    IconLeft={null}
                    bgColor={COLORS.WHITE}
                    IconRight={null}
                    bR={5}
                    bW={1}
                    textWidth={'25%'}
                    bColor={COLORS.BORDER_COLOR}
                    text="Normale prijs"
                    mV={7}
                    value={values.normal_price}
                    keyboardType="numeric"
                    onChangeText={handleChange('normal_price')}
                    onBlur={handleBlur('normal_price')}
                    placeholder="normal_price"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.normal_price}
                    touched={touched.normal_price}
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
                    text="Exclusieve prijs"
                    mV={7}
                    value={values.exclusive_price}
                    placeholder="harelbeke"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.exclusive_price}
                    touched={touched.exclusive_price}
                    onChangeText={handleChange('exclusive_price')}
                    onBlur={handleBlur('exclusive_price')}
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
                    text="Aantal leads"
                    mV={7}
                    value={values.limit}
                    onChangeText={handleChange('limit')}
                    onBlur={handleBlur('limit')}
                    placeholder="graaf boudewijn i straat nr 8"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.limit}
                    touched={touched.limit}
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                  />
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
                  </View>
                  <CheckBox
                    // errors={'Controleer de pushmeldingen om door te gaan'}
                    radioColor={COLORS.DARK_BLUE}
                    selected={pushNotifications}
                    setSelected={(value: any) => setPushNotifications(value)}
                    textSize={12}
                    pH={0}
                    value="Goedkeuren"
                    // customText="push"
                  />
                  <View
                    style={{
                      width: DIMENSIONS.SCREEN_WIDTH * 0.5,
                      // alignSelf: 'center',
                      justifyContent: 'space-between',
                      flexDirection: 'row',
                      marginHorizontal: 20,
                    }}>
                    <Button
                      bColor={!isValid ? COLORS.DARK_BLUE : COLORS.WHITE}
                      bgColor={!isValid ? COLORS.WHITE : COLORS.DARK_BLUE}
                      textColor={!isValid ? COLORS.DARK_BLUE : COLORS.WHITE}
                      onPress={() => {
                        handleSubmit();
                      }}
                      // disabled={!isValid}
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
      <TouchableOpacity
        style={styles.bottomSheet}
        activeOpacity={0.6}
        onPress={() => bottomSheetRef.current.open()}>
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
          }}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: 'bold',
              color: COLORS.BLACK,
            }}>
            Click here to Edit Categories & Sub Categories
          </Text>
          <Animated.Text
            style={{
              fontSize: 16,
              fontWeight: 'bold',
              transform: [{rotate: '90deg'}],
              marginBottom: 7,
            }}>
            {' <'}
          </Animated.Text>
        </View>
      </TouchableOpacity>
      <RBSheet
        ref={bottomSheetRef}
        closeOnDragDown={true}
        openDuration={5}
        dragFromTopOnly
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.4)',
          },
          draggableIcon: {
            backgroundColor: '#000',
          },
          container: {
            height: DIMENSIONS.SCREEN_HEIGHT * 0.8,
            backgroundColor: COLORS.LIGHT_BLUE,
            borderRadius: 25,
          },
        }}>
        <Tab.Navigator
          screenOptions={({navigation, route}) => ({
            tabBarShowIcon: true,
            tabBarShowLabel: true,
            tabBarLabelStyle: {
              fontFamily: FONTS.ROBOTO_BOLD,
              fontSize: 14,
              fontWeight: '700',
              lineHeight: 15,
              letterSpacing: 0.1,
              textTransform: 'none',
            },
            tabBarIndicatorStyle: {
              height: 3,
              // marginTop: 5,
              borderTopLeftRadius: 10,
              borderTopRightRadius: 10,
              backgroundColor: COLORS.DARK_BLUE,
              width: '35%',
              marginHorizontal: 35,
            },
            tabBarStyle: {
              backgroundColor: COLORS.LIGHT_BLUE,
              elevation: 3,
              height: 45,
            },
          })}>
          <Tab.Screen
            name="Categories"
            component={Categories}
            options={{
              tabBarLabel: 'Categories',
              tabBarActiveTintColor: COLORS.DARK_BLUE,
              tabBarInactiveTintColor: COLORS.INACTIVE,
            }}
          />
          <Tab.Screen
            name="SubCategories"
            component={SubCategories}
            options={{
              tabBarLabel: 'Subcategories',
              tabBarActiveTintColor: COLORS.DARK_BLUE,
              tabBarInactiveTintColor: COLORS.INACTIVE,
            }}
          />
        </Tab.Navigator>
      </RBSheet>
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
  bottomSheet: {
    backgroundColor: COLORS.LIGHT_BLUE,
    position: 'absolute',
    bottom: 0,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    padding: 10,
    marginLeft: 10,
    marginRight: 10,
    height: 50,
    width: DIMENSIONS.SCREEN_WIDTH,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    elevation: 3,
    shadowOpacity: 0.2,
    shadowRadius: 4.65,
  },
  filter: {
    backgroundColor: '#2E67B1',
    borderRadius: 10,
    elevation: 10,
    shadowColor: COLORS.BLACK,
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: PLATFORM_IOS ? 100 : 50,
    right: 30,
  },
});
