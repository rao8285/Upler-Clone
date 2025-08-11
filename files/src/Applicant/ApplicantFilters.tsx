import {
  FlatList,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
  PanResponder,
  Animated,
  Keyboard,
  ToastAndroid,
} from 'react-native';
import React, {useDebugValue, useEffect, useRef, useState} from 'react';
import {COLORS, DIMENSIONS, FONTS} from '../../constants';
import {BackButton} from '../../assets/svgs/BackButton';
import Input from '../../components/Input';
import {Formik} from 'formik';
import * as yup from 'yup';
import RequestAPI from '../../api/RequestAPI';
import {API, APPLICANT_API} from '../../api/api';
import {
  setBelgiumPosCode,
  setCategoriesList,
  setMainCategories,
  setOpenDrawer,
} from '../../redux/actions';
import {useDispatch, useSelector} from 'react-redux';
import Button from '../../components/Button';
import CheckBox from '../../components/CheckBox';
import axios from 'axios';
import Config from 'react-native-config';
import Toast from 'react-native-toast-message';
import {PLATFORM_IOS} from '../../constants/DIMENSIONS';
import MultiSelect from '../../components/MultiSelect';
import {DownArrow} from '../../assets/svgs/DownArrow';

const ValidateSchema = yup.object().shape({
  postcode: yup.string().required('Vul a.u.b. de postcode in'),
});

const ApplicantFilters = ({setCompanies, companies}: any) => {
  const dispatch = useDispatch();
  const pan = useRef(new Animated.Value(0)).current;
  const {categoriesList, userID, companyList} = useSelector(
    (state: any) => state,
  );
  // const [finalData, setFinalData] = useState<[]>([]);
  // const [initialData, setInitialData] = useState(categoriesList);
  const [showIcon, setShowIcon] = useState(true);
  const [openSub, setOpenSub] = useState([]);
  const [selected, setSelected] = useState<number[]>([]);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, {dx}) => dx < -10, // Set the threshold for swiping right
      onPanResponderMove: Animated.event([null, {dx: pan}], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: (_, {dx}) => {
        if (dx < -DIMENSIONS.SCREEN_WIDTH / 2) {
          dispatch(setOpenDrawer(false));
          // Close the filter screen when swiped beyond half of the screen width
          // Implement your logic here to open the filter screen
          Animated.spring(pan, {
            toValue: 0,
            useNativeDriver: false,
          }).start();
        } else {
          dispatch(setOpenDrawer(true));
          // Reset the position of the component if not swiped enough
          Animated.spring(pan, {
            toValue: 0,
            useNativeDriver: false,
          }).start();
        }
      },
    }),
  ).current;

  const animatedStyle = {
    flex: 1,
    transform: [{translateX: pan}],
    width: DIMENSIONS.SCREEN_WIDTH * 0.8,
  };
  // useEffect(() => {
  //   let selectedData: any = [];
  //   initialData.map((item: any) => {
  //     if (item.user_save == 'selected') {
  //       selectedData.push(item.id);
  //     }
  //   });
  //   setFinalData(selectedData);
  // }, [initialData]);
  useEffect(() => {
    if (categoriesList?.selected_sub_categories != null) {
      let userSubs = categoriesList?.selected_sub_categories.split(',');
      setSelected(userSubs?.map(Number));
    }
    console.log(selected);
  }, []);

  const showCategories = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: APPLICANT_API.SHOW_FILTERS + userID,
        method: 'GET',
      });
      if (res.data) {
        // const updated: any = res.data?.sub_categories.map((company: any) => {
        //   return {
        //     ...company,
        //     selected: company.user_save == 'selected' ? true : false,
        //   };
        // });
        console.log('Categories UPDATED');
        dispatch(setCategoriesList(res.data));
        dispatch(setOpenDrawer(false));
      }
    } catch (error) {
      console.log('ERRRR', error);
    }
  };
  const sendData = async (values: any, action: any) => {
    const payload = new FormData();

    payload.append('zip_code', values.postcode);
    payload.append('user_id', userID);

    payload.append('sub_cate_id', selected.join(','));
    // for (var i = 0; i < finalData.length; i++) {
    // }
    console.log('ARRAY', payload);

    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: APPLICANT_API.SET_FILTERS,
        method: 'POST',
        data: payload,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (res.data) {
        console.log('FILTEREERERE', res.data);
        if (res.data == 'Result not found for this Zipcode') {
          Toast.show({
            text1: 'Geen bedrijven beschikbaar voor deze postcode',
            type: 'iPhone',
            props: {
              numberLines: 2
            }
          });
          action.resetForm();
          setCompanies(companyList);
          // dispatch(setOpenDrawer(false)); 
          return;
        } else {
          const data = Object.values(res.data);
          setCompanies(data);
          showCategories();
        }
      }
    } catch (error) {
      console.log('ERRRR', error);
    }
  };
  return (
    <View style={{flex: 1}}>
      {showIcon && (
        <TouchableOpacity
          style={styles.close}
          onPress={() => dispatch(setOpenDrawer(false))}>
          <DownArrow rotate={'90deg'} />
        </TouchableOpacity>
      )}
      <Animated.View style={animatedStyle} {...panResponder.panHandlers}>
        <SafeAreaView
          style={{
            flex: 1,
            width: DIMENSIONS.SCREEN_WIDTH * 0.84,
            backgroundColor: COLORS.WHITE,
          }}>
          <StatusBar />
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: 10,
              paddingHorizontal: 20,
              elevation: 1,
            }}>
            <Text
              style={{
                fontFamily: FONTS.ROBOTO_BLACK,
                fontSize: 22,
                fontWeight: '400',
                lineHeight: 28,
                textAlign: 'center',
                width: '95%',
                color: COLORS.BLACK,
              }}>
              Filters
            </Text>
          </View>
          <Formik
            initialValues={{
              postcode: '',
            }}
            // validationSchema={ValidateSchema}
            onSubmit={(values, action) => {
              console.log('VALUES', selected);
              sendData(values, action);
            }}
            enableReinitialize>
            {({
              errors,
              touched,
              values,
              handleChange,
              handleBlur,
              handleSubmit,
              dirty,
            }) => {
              return (
                <>
                  <Input
                    IconLeft={null}
                    bgColor={COLORS.WHITE}
                    IconRight={null}
                    bR={5}
                    bW={1}
                    bColor={COLORS.BORDER_COLOR}
                    mV={10}
                    textWidth={'30%'}
                    value={values.postcode}
                    onChangeText={handleChange('postcode')}
                    onBlur={handleBlur('postcode')}
                    placeholder="Vul hier uw postcode in"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.postcode}
                    touched={touched.postcode}
                    autoCapitalize="characters"
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                    w="2/3"
                    text="Postcode Invullen"
                    onSubmitEditing={handleSubmit}
                  />

                  <Text style={[styles.bigText, {fontWeight: 'bold'}]}>
                    Vakactiviteit(En) kiezen
                  </Text>
                  <View
                    style={{
                      margin: 10,
                      flex: 1,
                      overflow: 'hidden',
                      marginHorizontal: 20,
                      // backgroundColor: COLORS.ACTIVE_TAB,
                    }}>
                    {categoriesList && categoriesList?.categories && (
                      <MultiSelect
                        data={categoriesList.categories}
                        filters={categoriesList}
                        // ActivityArray={activitiesArray}
                        setSelected={setSelected}
                        selected={selected}
                        applicant
                      />
                    )}
                    {/* <FlatList
                      data={initialData}
                      keyboardShouldPersistTaps="handled"
                      showsVerticalScrollIndicator={false}
                      extraData={finalData}
                      renderItem={({item, index}: any) => {
                        const isOpen = openSub.includes(item?.id);
                        return (
                          <>
                            <View
                              style={{
                                // flex: 1,
                                // justifyContent: 'center',
                                flexDirection: 'row',
                                alignItems: 'center',
                              }}
                              key={index}>
                              <CheckBox
                                w="half"
                                errors={undefined}
                                radioColor={COLORS.BLUE}
                                selected1={index == 0 ? 'half' : item.user_save}
                                setSelected1={() => {
                                  Keyboard.dismiss();
                                  // const updatedData: any =
                                  //   item?.sub_categories.map(
                                  //     (dataItem: any) => {
                                  //       if (dataItem.id === item.id) {
                                  //         return {
                                  //           ...dataItem,
                                  //           user_save:
                                  //             dataItem.user_save !== 'selected'
                                  //               ? 'selected'
                                  //               : 'not_selected',
                                  //         };
                                  //       }
                                  //       return dataItem;
                                  //     },
                                  //   );
                                  // setInitialData(updatedData);
                                  // let selectedData: any = [];
                                  // item?.sub_categories.map((item: any) => {
                                  //   if (item.user_save == 'selected') {
                                  //     selectedData.push(item.id);
                                  //   }
                                  // });
                                  // // setFinalData(selectedData);
                                  // console.log('selectedData', selectedData);
                                }}
                                value={`${item.name} (${item.id})`}
                                boxD={18}
                                screen="applicant"
                              />
                              <TouchableOpacity
                                onPress={() => addCategories(item.id)}>
                                <Image
                                  source={require('../../assets/images/ic-dropdown2.png')}
                                  style={{
                                    width: 20,
                                    height: 20,
                                    // transform: [{rotate: '270deg'}],
                                    marginLeft: DIMENSIONS.SCREEN_WIDTH * 0.1,
                                  }}
                                />
                              </TouchableOpacity>
                            </View>
                            {isOpen && (
                              <FlatList
                                data={item?.sub_categories}
                                keyboardShouldPersistTaps="handled"
                                showsVerticalScrollIndicator={false}
                                // extraData={finalData}
                                renderItem={({item, index}: any) => {
                                  return (
                                    <View
                                      style={{
                                        // flex: 1,
                                        // justifyContent: 'center',
                                        // flexDirection: 'row',
                                        // alignItems: 'center',
                                        marginLeft:
                                          DIMENSIONS.SCREEN_WIDTH * 0.1,
                                      }}
                                      key={index}>
                                      <CheckBox
                                        w="half"
                                        errors={undefined}
                                        radioColor={COLORS.BLUE}
                                        selected1={item.user_save}
                                        setSelected1={() => {
                                          Keyboard.dismiss();
                                          const updatedData: any =
                                            initialData.map((dataItem: any) => {
                                              if (dataItem.id === item.id) {
                                                return {
                                                  ...dataItem,
                                                  user_save:
                                                    dataItem.user_save !==
                                                    'selected'
                                                      ? 'selected'
                                                      : 'not_selected',
                                                };
                                              }
                                              return dataItem;
                                            });
                                          setInitialData(updatedData);
                                          let selectedData: any = [];
                                          updatedData.map((item: any) => {
                                            if (item.user_save == 'selected') {
                                              selectedData.push(item.id);
                                            }
                                          });
                                          setFinalData(selectedData);
                                        }}
                                        value={`${item.name} (${item.id})`}
                                        boxD={18}
                                        screen="applicant"
                                      />
                                    </View>
                                  );
                                }}
                              />
                            )}
                          </>
                        );
                      }}
                    /> */}
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      alignSelf: 'flex-end',
                      paddingHorizontal: 10,
                      marginBottom: 15,
                    }}>
                    <Button
                      bgColor={COLORS.WHITE}
                      onPress={() => {
                        setSelected([]);
                      }}
                      text="Wissen"
                      bR={20}
                      bColor={COLORS.INACTIVE}
                      bW={1}
                      pH={20}
                      pV={10}
                    />
                    <Button
                      bgColor={COLORS.DARK_BLUE}
                      onPress={handleSubmit}
                      Image={() => (
                        <Image
                          source={require('../../assets/images/WhiteTick.png')}
                          style={{
                            width: DIMENSIONS.SCREEN_WIDTH * 0.05,
                            height: DIMENSIONS.SCREEN_WIDTH * 0.05,
                            marginRight: 10
                          }}
                          resizeMode="contain"
                        />
                      )}
                      // text={`Filter ${selected.length}`}
                      text={`Filter`}
                      bR={20}
                      bColor={COLORS.DARK_BLUE}
                      bW={1}
                      pH={30}
                      pV={10}
                      textColor={COLORS.WHITE}
                    />
                  </View>
                </>
              );
            }}
          </Formik>
        </SafeAreaView>
      </Animated.View>
    </View>
  );
};

export default ApplicantFilters;

const styles = StyleSheet.create({
  bigText: {
    color: COLORS.BLACK,
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
    letterSpacing: 0.5,
    marginLeft: 15,
  },
  close: {
    width: DIMENSIONS.SCREEN_WIDTH * 0.15,
    backgroundColor: COLORS.WHITE,
    elevation: 1,
    position: 'absolute',
    right: DIMENSIONS.SCREEN_WIDTH * 0.025,
    top: DIMENSIONS.SCREEN_HEIGHT * 0.125,
    padding: 10,
    borderWidth: 1,
    borderColor: COLORS.WHITE,
    borderTopRightRadius: 30,
    borderBottomRightRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 15,
  },
});
