import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
  Animated,
  PanResponder,
  StatusBar,
  ToastAndroid,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import ApplicantFilters from '../ApplicantFilters';
import {
  setCategoriesList,
  setCompanyList,
  setOpenDrawer,
} from '../../../redux/actions';
import {useDispatch, useSelector} from 'react-redux';
import axios from 'axios';
import Config from 'react-native-config';
import {APPLICANT_API} from '../../../api/api';
import {CompanyName} from '../../../assets/svgs/CompanyName';
import {PersonName} from '../../../assets/svgs/PersonName';
import Button from '../../../components/Button';
import Toast from 'react-native-toast-message';
import {PLATFORM_IOS} from '../../../constants/DIMENSIONS';

const SearchRegisterUser = ({navigation}: any) => {
  const pan = useRef(new Animated.Value(0)).current;
  const {openDrawer, userID, applicantProfileDetails} = useSelector(
    (state: any) => state,
  );
  const [companies, setCompanies] = useState<[]>();
  const dispatch = useDispatch();

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, {dx}) => dx > 10, // Set the threshold for swiping left
      onPanResponderMove: Animated.event([null, {dx: pan}], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: (_, {dx}) => {
        if (dx > DIMENSIONS.SCREEN_WIDTH / 2) {
          dispatch(setOpenDrawer(true));
          // Open the filter screen when swiped beyond half of the screen width
          // Implement your logic here to open the filter screen
          Animated.spring(pan, {
            toValue: 0,
            useNativeDriver: false,
          }).start();
        } else {
          dispatch(setOpenDrawer(false));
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
  };

  useEffect(() => {
    // categoriesList.length == 0 &&
    showCategories();
  }, []);
  const showCompanies = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: APPLICANT_API.SHOW_COMPANIES,
        method: 'GET',
      });
      if (res) {
        dispatch(setCompanyList(res.data?.company_list));
      }
    } catch (error) {
      console.log('ERRRR', error);
    }
  };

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
        // console.log("selected_sub_categories",res.data)
        dispatch(setCategoriesList(res.data));
      }
    } catch (error) {
      console.log('ERRRR', error);
    }
  };

  const renderItem = ({item, index}: any) => {
    return (
      <TouchableOpacity
        onPress={() => navigation.navigate('CompanyTabs', {item})}
        key={index}
        style={{
          width: DIMENSIONS.SCREEN_WIDTH * 0.9,
          alignSelf: 'center',
          borderRadius: 10,
          borderWidth: 1,
          borderColor: '#CAC4D0',
          padding: 10,
          marginVertical: 10,
        }}>
        <View style={styles.row}>
          <View style={{marginTop: 5, marginRight: 3}}>
            <PersonName />
          </View>
          <Text
            style={[
              styles.boldText,
              {
                textTransform: 'capitalize',
                width: '90%',
              },
            ]}>
            {item.business_name}
          </Text>
        </View>
        <View style={styles.row}>
          <View style={{marginTop: 5}}>
            <CompanyName />
          </View>
          <Text style={styles.boldText}>Bedrijfsmanager :</Text>
          <Text
            style={[
              styles.text,
              {
                textTransform: 'capitalize',
                width: '80%',
              },
            ]}>
            {item.first_name + ' ' + item.last_name}
          </Text>
        </View>
        <View style={styles.row}>
          <Image
            source={require('../../../assets/images/Location.png')}
            style={{height: 30, width: 15}}
          />
          <Text style={styles.boldText}>GEMEENTE : </Text>
          <Text
            style={[
              styles.text,
              {
                textTransform: 'capitalize',
              },
            ]}>
            {item.city}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const handleNewLead = () => {
    if (
      applicantProfileDetails?.user_details?.first_name &&
      applicantProfileDetails?.user_details?.last_name &&
      applicantProfileDetails?.user_details?.phone &&
      applicantProfileDetails?.user_details?.email
    ) {
      navigation.navigate('NewRequest');
    } else {
      PLATFORM_IOS
        ? Toast.show({
            text1: 'Vul uw profiel in om door te gaan',
            type: 'iPhone',
            props: {
              numberLines: 2,
            },
          })
        : ToastAndroid.show(
            'Vul uw profiel in om door te gaan',
            ToastAndroid.SHORT,
          );
      navigation.navigate('ApplicantBottomTabs', {screen: 'ApplicantProfile'});
    }
  };

  return (
    <>
      <Animated.View style={animatedStyle} {...panResponder.panHandlers}>
        {openDrawer ? (
          <ApplicantFilters setCompanies={setCompanies} companies={companies} />
        ) : (
          <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
            <StatusBar barStyle={'dark-content'} />
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: 10,
              }}>
              <TouchableOpacity
                // onPress={() => navigation.navigate('ApplicantFilters')}>
                onPress={() => dispatch(setOpenDrawer(true))}>
                <Image source={require('../../../assets/images/Filter2.png')} />
              </TouchableOpacity>
              <Text
                style={{
                  fontFamily: FONTS.ROBOTO_BLACK,
                  fontSize: 22,
                  fontWeight: '400',
                  lineHeight: 28,
                  textAlign: 'center',
                  // width: '100%',
                  color: COLORS.BLACK,
                }}>
                Zoek aannemers
                {/* {companies.length} */}
              </Text>
              <View>
                <Image
                  source={require('../../../assets/images/Filter2.png')}
                  style={{tintColor: 'white'}}
                />
              </View>
            </View>
            <FlatList
              data={companies}
              renderItem={renderItem}
              showsVerticalScrollIndicator={false}
              keyExtractor={(item: any) => item.id}
              ListEmptyComponent={
                <View
                  style={{
                    alignSelf: 'center',
                    alignItems: 'center',
                    justifyContent: 'space-around',
                    width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                    // flexDirection: 'row',
                    // marginTop: DIMENSIONS.SCREEN_HEIGHT * 0.3,
                    marginTop: -DIMENSIONS.SCREEN_HEIGHT * 0.27,
                    height: DIMENSIONS.SCREEN_HEIGHT,
                    // backgroundColor: 'red',
                  }}>
                  <Image
                    source={require('../../../assets/images/SearchImage.png')}
                    style={{
                      width: DIMENSIONS.SCREEN_WIDTH * 0.8,
                      height: DIMENSIONS.SCREEN_WIDTH * 0.8,
                    }}
                  />
                  <View
                    style={{
                      top:
                        DIMENSIONS.SCREEN_HEIGHT <= 667
                          ? DIMENSIONS.SCREEN_HEIGHT * 0.67
                          : DIMENSIONS.SCREEN_HEIGHT * 0.7,
                      alignItems: 'center',
                      position: 'absolute',
                    }}>
                    <Text
                      style={{
                        color: COLORS.BLACK,
                        // width: DIMENSIONS.SCREEN_WIDTH * 0.5,
                        fontSize: 16,
                        fontFamily: FONTS.ROBOTO_BOLD,
                        letterSpacing: 0.1,
                        lineHeight: 28,
                        fontWeight: 'bold',
                      }}>
                      Professionals Vinden
                    </Text>
                    <Text
                      style={{
                        color: COLORS.BLACK,
                        // width: DIMENSIONS.SCREEN_WIDTH * 0.5,
                        fontSize: 16,
                        fontFamily: FONTS.ROBOTO_BOLD,
                        letterSpacing: 0.1,
                        lineHeight: 28,
                        textAlign: 'center',
                      }}>
                      Zoek naar specifieke diensten of gebied.
                    </Text>
                    <Button
                      bgColor="white"
                      onPress={() => dispatch(setOpenDrawer(true))}
                      text="Filter"
                      bColor="#79747E"
                      bR={20}
                      bW={1}
                      pH={20}
                      pV={10}
                    />
                  </View>
                </View>
              }
            />

            <TouchableOpacity
              style={[styles.filter, {paddingHorizontal: 10}]}
              onPress={handleNewLead}>
              <Image
                source={require('../../../assets/images/ApplicantNewRTab.png')}
                style={{
                  width: 20,
                  height: 20,
                }}
              />
              {/* <Animated.View
            style={[
              {
                width: textOpacity.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['7%', '70%'],
                }),
              },
            ]}>
            {isTextVisible && ( */}
              <Text
                numberOfLines={1}
                style={{
                  color: COLORS.WHITE,
                  marginLeft: 10,
                  fontSize: 14,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontWeight: '500',
                  letterSpacing: 0.1,
                  lineHeight: 20,
                  // opacity: textOpacity,
                }}>
                Nieuwe Aanvraag
              </Text>
              {/* )}
          </Animated.View> */}
            </TouchableOpacity>
          </SafeAreaView>
        )}
      </Animated.View>
    </>
  );
};

export default SearchRegisterUser;

const styles = StyleSheet.create({
  row: {width: '100%', flexDirection: 'row', alignItems: 'center'},
  boldText: {
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.1,
    lineHeight: 24,
    marginHorizontal: 5,
    marginTop: 5,
    color: COLORS.BLACK,
  },
  text: {
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 12,
    fontWeight: '400',
    letterSpacing: 0.1,
    lineHeight: 24,
    margin: 5,
    color: COLORS.BLACK,
  },
  filter: {
    backgroundColor: '#2E67B1',
    borderRadius: 10,
    elevation: 10,
    shadowColor: COLORS.BLACK,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: DIMENSIONS.SCREEN_HEIGHT * 0.02,
    right: DIMENSIONS.SCREEN_WIDTH * 0.03,
    flexDirection: 'row',
  },
});
