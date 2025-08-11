import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
  RefreshControl,
  Animated,
  ToastAndroid,
} from 'react-native';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import {PersonalDetails} from '../../../assets/svgs/PersonalDetails';
import {CompanyDetailsTab} from '../../../assets/svgs/CompanyDetailsTab';
import {HomeCalender} from '../../../assets/svgs/HomeCalender';
import {InvoiceIcon} from '../../../assets/svgs/InvoiceIcon';
import {Info} from '../../../assets/svgs/Info';
import Button from '../../../components/Button';
import {navigationRef} from '../../../../App';
import DeleteRequest from '../DeleteRequest';
import {setApplicantLeads, setOpenDrawer} from '../../../redux/actions';
import {useDispatch, useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';
import axios from 'axios';
import {APPLICANT_API} from '../../../api/api';
import Config from 'react-native-config';
import moment from 'moment';
import Toast from 'react-native-toast-message';
import {PLATFORM_IOS} from '../../../constants/DIMENSIONS';

const ApplicantRequests = ({navigation}: any) => {
  const [openDelete, setOpenDelete] = useState(false);
  const [leadDetail, setLeadDetail] = useState([]);
  const dispatch = useDispatch();
  const {
    openDrawer,
    mainCategories,
    userID,
    applicantLeads,
    applicantProfileDetails,
  } = useSelector((state: any) => state);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [isTextVisible, setIsTextVisible] = useState(true);
  const [scrollY] = useState(new Animated.Value(0));

  const handleRefresh = () => {
    setRefresh(true);
    setTimeout(() => {
      setRefresh(false);
    }, 2000);
    getApplicantLeads();
  };
  useFocusEffect(
    useCallback(() => {
      dispatch(setOpenDrawer(false));
    }, []),
  );
  useEffect(() => {
    applicantLeads && applicantLeads.length == 0 && getApplicantLeads();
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
      } else {
        dispatch(setApplicantLeads([]));
        console.log('0 Applicant LEADS');
      }
    } catch (error) {
      console.log('ERRRR', error?.response);
    }
  };

  const renderItem = ({item, index}: any) => {
    const newData: any = Object.entries(mainCategories).map(([key, value]) => ({
      label: key,
      value: value,
    }));
    const getCategoryName = newData.filter(
      (val: any) => val.label == item?.details?.lead_category_name,
    );
    return (
      <TouchableOpacity
        onPress={() =>
          navigation.navigate('EditRequestsTabs', {
            data: item,
            mainCategory: item?.details?.lead_category_name,
          })
        }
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
          <InvoiceIcon />
          <Text style={styles.boldText}>NUMMER :</Text>
          <Text style={styles.boldText}>{index + 1}</Text>
          {/* <Text style={styles.boldText}>{item.lead_id}</Text> */}
        </View>
        <View style={styles.row}>
          <HomeCalender />
          <Text style={styles.boldText}>DATUM :</Text>
          <Text style={styles.text}>
            {moment(item?.created_at.split('T')[0]).format('D MMMM YYYY')}
          </Text>
        </View>
        <View style={styles.row}>
          <Info />
          <Text style={styles.boldText}>AANVRAAG VOOR : </Text>
          <Text style={[styles.text, {textTransform: 'capitalize'}]}>
            {getCategoryName.length >= 1 ? getCategoryName[0].value : ''}
          </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '50%',
          }}>
          <Button
            bgColor={COLORS.WHITE}
            onPress={() =>
              navigation.navigate('EditRequestsTabs', {
                screen: 'EditRequest',
                data: item,
                mainCategory: item?.details?.lead_category_name,
              })
            }
            Image={() => (
              <Image
                source={require('../../../assets/images/Icon(1).png')}
                style={{
                  marginRight: 5,
                  width: DIMENSIONS.SCREEN_WIDTH * 0.05,
                  height: DIMENSIONS.SCREEN_WIDTH * 0.05,
                }}
              />
            )}
            text="Bewerken"
            bR={5}
            bColor={'#79747E'}
            bW={1}
            pH={10}
            pV={5}
          />
          <View style={{marginHorizontal: 5}} />
          <Button
            bgColor={COLORS.WHITE}
            onPress={() => {
              setOpenDelete(true);
              setLeadDetail(item);
            }}
            Image={() => (
              <Image
                source={require('../../../assets/images/Icon(2).png')}
                style={{
                  marginRight: 5,
                  width: DIMENSIONS.SCREEN_WIDTH * 0.05,
                  height: DIMENSIONS.SCREEN_WIDTH * 0.05,
                }}
              />
            )}
            text="Annuleren"
            bR={5}
            bColor={'#79747E'}
            bW={1}
            pH={10}
            pV={5}
          />
        </View>
      </TouchableOpacity>
    );
  };

  const handleScroll = Animated.event(
    [{nativeEvent: {contentOffset: {y: scrollY}}}],
    {
      useNativeDriver: false,
    },
  );

  const textOpacity = scrollY.interpolate({
    inputRange: [0, 100], // Adjust these values based on your scroll behavior
    outputRange: [0, 1], // Opacity range when scrolling
    extrapolate: 'clamp', // Keep opacity within defined range
  });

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
      <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
        <View
          style={{
            alignItems: 'center',
            padding: 10,
          }}>
          <Text
            style={{
              fontFamily: FONTS.ROBOTO_BLACK,
              fontSize: 22,
              fontWeight: '400',
              lineHeight: 28,
              textAlign: 'center',
              color: COLORS.BLACK,
            }}>
            Mijn leads
          </Text>
        </View>
        {applicantLeads && mainCategories && (
          <FlatList
            data={applicantLeads}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            onScroll={handleScroll}
            refreshControl={
              <RefreshControl
                refreshing={refresh}
                colors={[COLORS.DARK_BLUE]}
                onRefresh={handleRefresh}
              />
            }
            ListEmptyComponent={
              <View
                style={{
                  alignSelf: 'center',
                  alignItems: 'center',
                  justifyContent: 'space-around',
                  width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                  // flexDirection: 'row',
                  // marginTop: DIMENSIONS.SCREEN_HEIGHT * 0.3,
                  marginTop: -DIMENSIONS.SCREEN_HEIGHT * 0.25,
                  height: DIMENSIONS.SCREEN_HEIGHT,
                  // backgroundColor: 'red',
                }}>
                <Image
                  source={require('../../../assets/images/noData.png')}
                  style={{
                    width: DIMENSIONS.SCREEN_WIDTH,
                    height: DIMENSIONS.SCREEN_WIDTH,
                  }}
                />
                <View
                  style={{
                    top:
                      DIMENSIONS.SCREEN_HEIGHT <= 667
                        ? DIMENSIONS.SCREEN_HEIGHT * 0.7
                        : DIMENSIONS.SCREEN_HEIGHT * 0.8,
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
                    Geen verzoeken gevonden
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
                    Gebruik de knop "Nieuwe aanvraag" om een nieuwe aanvraag te
                    plaatsen.
                  </Text>
                  <Image
                    source={require('../../../assets/images/Curve.png')}
                    style={{
                      marginTop: -30,
                      alignSelf: 'flex-end',
                      marginRight: -15,
                    }}
                  />
                </View>
              </View>
            }
          />
        )}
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
          <Animated.Text
            numberOfLines={1}
            style={{
              color: COLORS.WHITE,
              marginLeft: 10,
              fontSize: 14,
              fontFamily: FONTS.ROBOTO_BOLD,
              fontWeight: 'bold',
              letterSpacing: 0.1,
              lineHeight: 20,
              // opacity: textOpacity,
            }}>
            Nieuwe Aanvraag
          </Animated.Text>
          {/* )}
          </Animated.View> */}
        </TouchableOpacity>
      </SafeAreaView>
      <DeleteRequest
        openDelete={openDelete}
        setOpenDelete={setOpenDelete}
        data={leadDetail}
      />
    </>
  );
};

export default ApplicantRequests;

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
    // width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: DIMENSIONS.SCREEN_HEIGHT * 0.02,
    right: DIMENSIONS.SCREEN_WIDTH * 0.03,
    flexDirection: 'row',
  },
});
