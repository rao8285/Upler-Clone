import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  FlatList,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ToastAndroid,
  RefreshControl,
  Animated,
} from 'react-native';
import Service from '../../../components/Service';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, DIMENSIONS, FONTS } from '../../../constants';
import LogoSmall from '../../../assets/svgs/logoSmall';
import Button from '../../../components/Button';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch, useSelector } from 'react-redux';
import { API } from '../../../api/api';
import axios from 'axios';
import Config from 'react-native-config';
import { useFocusEffect } from '@react-navigation/native';
import {
  setBelgiumPosCode,
  setCurrentSubscription,
  setDirectLeads,
  setDowngradeSubscription,
  setEmailSubscribe,
  setFilters,
  setFreeCredits,
  setInvoicesData,
  setLeadsData,
  setMyLeads,
  setProfileDetails,
  setRefundsData,
  setRefundsLeads,
  setSubscriptionPlans,
  setTransactionsData,
  setWalletBalance,
} from '../../../redux/actions';
import RequestAPI from '../../../api/RequestAPI';
import EnableNowModal from '../../../components/EnableNowModal';
import ActivityLoader from '../../../components/ActivityLoader';
import { HeaderQ } from '../../../assets/svgs/HeaderQ';
import TopTabs from './TopTabs';
import ActivityLoaderSVG from '../../../assets/svgs/ActivityLoaderSVG';
import { Sold } from '../../../assets/svgs/Sold';
import { Info } from '../../../assets/svgs/Info';
import HorizontalLine from '../../../components/HorizontalLine';
import { Clock } from '../../../assets/svgs/Clock';
import { HomeCalender } from '../../../assets/svgs/HomeCalender';
import moment from 'moment';
import { PLATFORM_IOS } from '../../../constants/DIMENSIONS';

const Home = (props: any) => {
  const tabHeight = useBottomTabBarHeight();
  const { navigation, route } = props;
  // const {showAppLogo, setShowAppLogo} = route.params;
  const dispatch = useDispatch();
  const {
    isAuthorized,
    userID,
    walletBalance,
    belgiumPostCodes,
    leadsData,
    country,
    accountEnabled,
    directLeads,
    refundsLeads,
  } = useSelector((state: any) => state);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [openEnableModal, setOpenEnableModal] = useState(false);
  const [loader, setLoader] = useState(true);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(false);
  const [height, setHeight] = useState(0);
  const [height2, setHeight2] = useState(0);
  const animatedHeight = new Animated.Value(height);
  const animatedHeight2 = new Animated.Value(height);

  const handleRefresh = async () => {
    setRefresh(true);
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      // setPage(page + 1);
      // console.log('NEW', page, userID);
      const res = await axios({
        // url: API.GET_LEADS  + '/' + userID,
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
        console.log('DATA LEADS', res.data?.leads);
        console.log('country', country);
        setRefresh(false);
      }
    } catch (error) {
      console.log('ERRRR', error);
      setRefresh(false);
    }
    // setTimeout(() => {
    // }, 2000);
    // getLeads();
  };
  let externalID = '';

  const externalLeadID = async () => {
    externalID = await AsyncStorage.getItem('externalID');
    const Whatsapp = await AsyncStorage.getItem('Whatsapp');

    // console.error(externalID, '<================================>');
    if (externalID != null || externalID != undefined) {
      if (Whatsapp != null || Whatsapp != undefined) {
        setLoader(false);
        navigation.navigate('LinkLeads', { id: externalID });
      } else {
      }
    } else {
    }
  };
  useFocusEffect(
    useCallback(() => {
      externalLeadID();
    }, []),
  );
  useEffect(() => {
    if (belgiumPostCodes.length < 1) getPostCodes();
    getLeads();
    getFilters();
    getWalletBalance();
    // getMyLeads()
    getDirectLeads();
    !PLATFORM_IOS && getFreeCreditsAPI();
    getPlans();
  }, []);
  const getLeads = async () => {
    // console.log(moment().format('mm:ss:ssss'))
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
        page: page,
      };
      console.log(page, userID);
      const res = await axios({
        url: API.GET_LEADS + '/' + userID,
        method: 'GET',
      });
      if (res) {
        page > 1
          ? dispatch(setLeadsData([...leadsData, ...res.data?.leads]))
          : dispatch(setLeadsData(res.data?.leads));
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
        console.log('DATA LEADS', [...leadsData, res.data?.leads].length);
        // console.log('country', res.data);
        setLoader(false);
        setPage(page + 1);
        page + 1 >= 1 && res.data?.leads.length == 0 && setLastPage(true);
        // console.log(moment().format('mm:ss:ssss'))
      }
      setRefresh(false);
    } catch (error) {
      console.log('ERRRR', error);
      setLoader(false);
      setRefresh(false);
    }
  };
  const getMyLeads = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.MY_LEADS + `?user_id=${userID}`,
        method: 'GET',
      });
      if (res) {
        dispatch(setMyLeads(res.data?.lead_details));
        dispatch(setRefundsLeads(res.data.refunds_leads));
      }
    } catch (error) {
      console.log('MYYYYY ERRRR', error);
    }
  };

  const getWalletBalance = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      RequestAPI.getRequest(
        `${API.GET_WALLET_BALANCE}?user_id=${userID}`,
        '',
        {},
        {},
        (res: any) => {
          if (!res.error) {
            dispatch(setWalletBalance(res.data));
            console.log('---------------', res.data);
          } else {
            console.log('FREE_CREDIT', res.error);
          }
        },
      );
    } catch (err) {
      console.log('FREE_CREDIT', err);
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
      }
    } catch (error) {
      console.log('FILtere ERRRR', error);
    }
  };

  const checkSubscribeEmailAPI = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.CHECK_EMAIL_SUBSCRIBE + userID,
        method: 'GET',
      });
      if (res) {
        console.log('HAS SUBSCRIBE ENAIL DATA', res.data);
        res.data.status == 1
          ? dispatch(setEmailSubscribe(true))
          : dispatch(setEmailSubscribe(false));
      }
    } catch (error) {
      console.log('SUBSCRIBE ENAIL ERRRR', error);
    }
  };

  useEffect(() => {
    if (belgiumPostCodes.length < 1) getPostCodes();
    // console.log('belgi', otp1.current.focus());
  }, []);
  const getPostCodes = async () => {
    try {
      RequestAPI.makeRequest(API.BELGIUM_POSTCODES, '', {}, (res: any) => {
        if (!res.error) {
          console.log('HAS BELGIUM POSTCODE DATA');
          dispatch(setBelgiumPosCode(res.data));
        } else {
          console.log('DATA', res.error);
        }
      });
    } catch (error) {
      console.log('DATA', error);
    }
  };

  const getFreeCreditsAPI = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.GET_FREE_CREDITS + userID,
      });
      if (res) {
        console.log('Free CREDITS', res.data);
        dispatch(setFreeCredits(res.data?.users));
      }
    } catch (error) {
      dispatch(setFreeCredits([]));
      console.log('Free CREDITS Er', error);
    }
  };
  const getInvoices = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.GET_INVOICES + `/${userID}`,
      });
      if (res) {
        //console.log('Invoices', res.data);
        res.data?.recent_transactions != 'no data'
          ? dispatch(setTransactionsData(res.data?.recent_transactions))
          : dispatch(setTransactionsData([]));
        res.data?.last_invoices != 'no data'
          ? dispatch(setInvoicesData(res.data?.last_invoices))
          : dispatch(setInvoicesData([]));
        res.data?.refunds != 'no data'
          ? dispatch(setRefundsData(res.data?.refunds))
          : dispatch(setRefundsData([]));
      }
    } catch (error) {
      dispatch(setTransactionsData([]));
      dispatch(setInvoicesData([]));
      dispatch(setRefundsData([]));
      console.log('GInvoice Er', error);
    }
  };

  const getDirectLeads = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      console.log('sLEads', userID);
      const res = await axios({
        url: API.DIRECT_LEADS + `?user_id=${userID}`,
        method: 'GET',
      });
      if (res.data.message == 'You have no direct leads') {
        dispatch(setDirectLeads([]));
      }
      if (res) {
        dispatch(setDirectLeads(res.data?.leads));
        console.log('ERRRR DIRECT', res.data?.leads);
      }
    } catch (error) {
      console.log('ERRRR DIRECT', error);
    }
  };
  const openFilter = () => {
    accountEnabled ? navigation.navigate('Filter') : setOpenEnableModal(true);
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
        console.log(
          'PLANSSS==============================',
          res.data.subscription_plan.length,
        );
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

  const screenWidth = DIMENSIONS.SCREEN_WIDTH * 0.1;
  useEffect(() => {
    // setTimeout(() => {
    //   height >= 100 ? setHeight(0) : setHeight(height + 10);
    // }, 500);
    const animate = () => {
      const heights = Animated.timing(animatedHeight, {
        // toValue: height >= 100 ? 0 : height + 10,
        toValue: height >= screenWidth ? 0 : screenWidth,
        duration: 2000,
        // delay
        useNativeDriver: false, // You need to set this to 'false' for layout animations
      });
      Animated.loop(Animated.sequence([heights])).start();
    };

    animate();
  }, [height, animatedHeight]);
  const screenWidth2 = DIMENSIONS.SCREEN_WIDTH * 0.6;
  useEffect(() => {
    // setTimeout(() => {
    //   height >= 100 ? setHeight(0) : setHeight(height + 10);
    // }, 500);
    const animate = () => {
      const heights = Animated.timing(animatedHeight2, {
        // toValue: height >= 100 ? 0 : height + 10,
        toValue: height2 >= screenWidth2 ? 0 : screenWidth2,
        duration: 3000,
        // delay
        useNativeDriver: false, // You need to set this to 'false' for layout animations
      });
      Animated.loop(Animated.sequence([heights])).start();
    };

    animate();
  }, [height2, animatedHeight2]);

  const NewLoader = () => {
    return (
      <View
        style={[
          styles.container,
          styles.elevation,
          {
            // flex: 1,
            marginVertical: 10,
            paddingTop: 20,
            paddingBottom: 0,
            // height: DIMENSIONS.SCREEN_WIDTH * 0.85,
            // overflow: 'hidden',
            backgroundColor: COLORS.WHITE,
          },
        ]}
      >
        <View style={[styles.timeRow, { width: '100%' }]}>
          <View style={[styles.timeRowInner, { width: '30%' }]}>
            <HomeCalender />
            <View style={{ width: '20%' }}>
              <Animated.View
                style={{
                  width: animatedHeight,
                  backgroundColor: COLORS.LIGHT_BLUE,
                  height: 10,
                  alignSelf: 'flex-start',
                }}
              />
            </View>
          </View>
          {/* <View style={[styles.timeRow, {width: '30%'}]}></View> */}
          <View style={[styles.timeRowInner, {}]}>
            <Clock />
            <View style={{ width: '40%' }}>
              <Animated.View
                style={{
                  width: animatedHeight,
                  backgroundColor: COLORS.LIGHT_BLUE,
                  height: 10,
                  alignSelf: 'flex-start',
                }}
              />
            </View>
          </View>
        </View>
        <View>
          <View style={{ width: '90%', marginTop: 15, marginLeft: 20 }}>
            <Animated.View
              style={{
                width: animatedHeight2,
                backgroundColor: COLORS.LIGHT_BLUE,
                height: 10,
                alignSelf: 'flex-start',
              }}
            />
          </View>
          <HorizontalLine mV={15} height={1.5} />
          <View style={{ width: '90%', marginTop: 0, marginLeft: 20 }}>
            <Animated.View
              style={{
                width: animatedHeight2,
                backgroundColor: COLORS.LIGHT_BLUE,
                height: 10,
                alignSelf: 'flex-start',
                marginBottom: 5,
              }}
            />
            <Animated.View
              style={{
                width: animatedHeight2,
                backgroundColor: COLORS.LIGHT_BLUE,
                height: 10,
                alignSelf: 'flex-start',
                marginBottom: 5,
              }}
            />
            <Animated.View
              style={{
                width: animatedHeight2,
                backgroundColor: COLORS.LIGHT_BLUE,
                height: 10,
                alignSelf: 'flex-start',
                marginBottom: 5,
              }}
            />
          </View>

          <View
            style={[
              styles.timeRow,
              {
                width: '100%',
                marginVertical: 15,
                paddingBottom: 10,
                // paddingTop: 0,
              },
            ]}
          >
            <View
              style={[
                styles.timeRowInner,
                {
                  width: '50%',
                  padding: 5,
                  borderRadius: 5,
                  borderWidth: 1,
                  borderColor: COLORS.INACTIVE,
                },
              ]}
            >
              <Info />
              <Text
                style={{
                  color: COLORS.LIGHT_BLACK,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontSize: 12,
                  fontWeight: '500',
                  marginLeft: 5,
                }}
              >
                Zie aanvullende informatie
              </Text>
            </View>
            <View style={[styles.timeRowInner, { width: '30%' }]}>
              <Sold />
              <View style={{ width: '40%' }}>
                <Animated.View
                  style={{
                    width: animatedHeight,
                    backgroundColor: COLORS.LIGHT_BLUE,
                    height: 10,
                    alignSelf: 'flex-start',
                  }}
                />
              </View>
            </View>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={{ backgroundColor: COLORS.WHITE, flex: 1 }}>
      {loader ? (
        <>
          <NewLoader />
          <NewLoader />
          <NewLoader />
        </>
      ) : (
        <FlatList
          // onScroll={handleScroll}
          data={leadsData}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refresh}
              colors={[COLORS.DARK_BLUE]}
              onRefresh={handleRefresh}
            />
          }
          onEndReached={getLeads}
          overScrollMode="always"
          scrollToOverflowEnabled
          onEndReachedThreshold={2}
          ListFooterComponent={
            <View
              style={{
                height: DIMENSIONS.SCREEN_HEIGHT / 4,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: COLORS.WHITE,
              }}
            >
              {!lastPage ? (
                <ActivityLoaderSVG />
              ) : (
                <Text
                  style={{
                    marginTop: 10,
                    fontFamily: FONTS.ROBOTO_BOLD,
                    fontSize: 14,
                    fontWeight: '400',
                    lineHeight: 24,
                    letterSpacing: 0.5,
                    color: COLORS.BLACK,
                    textAlign: 'center',
                  }}
                >
                  {lastPage}
                </Text>
              )}
            </View>
          }
          ListEmptyComponent={
            <View
              style={{
                alignSelf: 'center',
                alignItems: 'center',
                justifyContent: 'space-around',
                width: DIMENSIONS.SCREEN_WIDTH * 0.8,
                // flexDirection: 'row',
                marginTop: DIMENSIONS.SCREEN_HEIGHT * 0.3,
              }}
            >
              <Text
                style={{
                  color: COLORS.BLACK,
                  // width: DIMENSIONS.SCREEN_WIDTH * 0.5,
                  fontSize: 12,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  letterSpacing: 0.1,
                  lineHeight: 16,
                }}
              >
                Er zijn momenteel geen leads beschikbaar!
              </Text>
              <Button
                bgColor={'#2E67B1'}
                onPress={() => {
                  setRefresh(true);
                  getLeads();
                }}
                textStyle={{
                  fontSize: 14,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  color: COLORS.WHITE,
                }}
                text="Probeer het nog eens"
                mH={0}
                pV={20}
                pH={10}
                bR={10}
                mV={10}
              />
            </View>
          }
          keyExtractor={(item: any) => item.id}
          renderItem={({ item, index }: any) => {
            // let userExclusive = i
            // if (item.my_leads != '' && parseInt(item.lead_details.limit) == 0) {
            //   item.my_leads.reduce(
            //     (lead: any) => lead?.user_id == parseInt(userID),
            //   );
            //   if (userExclusive) {
            //     // console.log('EXCLUSIVE', item?.id)
            //     console.log('LEAD ID USER', userExclusive);
            //   } else return;
            // }
            if (index == 0) {
              return (
                <>
                  <Text
                    style={{
                      marginTop: 10,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontSize: 14,
                      fontWeight: '400',
                      lineHeight: 24,
                      letterSpacing: 0.5,
                      color: COLORS.BLACK,
                      textAlign: 'center',
                    }}
                  >
                    Overzicht van alle beschikbare aanvragen voor u.
                  </Text>
                  <Service data={item} index={index} />
                </>
              );
            }
            // return (
            //   <View key={index}>
            //     <Service data={item} index={index} />
            //   </View>
            // );
            return <Service data={item} index={index} />;
          }}
        />
      )}
      {!loader && (
        <TouchableOpacity style={styles.filter} onPress={() => openFilter()}>
          <Image
            source={require('../../../assets/images/Filter.png')}
            style={{
              width: 22,
              height: 22,
            }}
          />
        </TouchableOpacity>
      )}

      {openEnableModal && (
        <EnableNowModal
          openEnableModal={openEnableModal}
          setOpenEnableModal={setOpenEnableModal}
        />
      )}
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  // timeRowInner: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   justifyContent: 'space-around',
  //   padding: 10,
  //   paddingVertical: 20,
  //   backgroundColor: COLORS.WHITE,
  //   elevation: 5,
  // },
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
    bottom: DIMENSIONS.SCREEN_HEIGHT * 0.02,
    right: DIMENSIONS.SCREEN_WIDTH * 0.03,
  },
  container: {
    width: DIMENSIONS.SCREEN_WIDTH * 0.9,
    // shadowColor: '#BED3EE',
    shadowOffset: {
      width: 0,
      height: 18,
    },
    // shadowOpacity: 0.21,
    // shadowRadius: 8.19,
    // elevation: 11,
    paddingHorizontal: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.BORDER_COLOR2,
    marginHorizontal: 10,
    alignSelf: 'center',
  },
  elevation: {
    shadowColor: COLORS.DARK_BLUE,
    elevation: 20,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  timeRowInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
});
