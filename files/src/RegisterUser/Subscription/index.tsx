import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  FlatList,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  RefreshControl,
  LogBox,
  Linking,
  Platform,
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { COLORS, DIMENSIONS, FONTS } from '../../../constants';
import CarousalComponent from '../../../components/CarousalComponent';
import Header from '../../../components/Header';
import CancelSubscription from '../../../components/CancelSubscription';
import ActivityLoader from '../../../components/ActivityLoader';
import axios from 'axios';
import Config from 'react-native-config';
import { useDispatch, useSelector } from 'react-redux';
import { API } from '../../../api/api';
import {
  setCurrentSubscription,
  setDowngradeSubscription,
  setSubscriptionError,
  setSubscriptionPlans,
  setWalletBalance,
} from '../../../redux/actions';
import moment from 'moment';
import EnableNowModal from '../../../components/EnableNowModal';
import Toast from 'react-native-toast-message';
import RequestAPI from '../../../api/RequestAPI';
import { PLATFORM_IOS } from '../../../constants/DIMENSIONS';
import * as RNIap from 'react-native-iap';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';

const Products = Platform.select({
  ios: ['basis75', 'Pro100', 'Premium150', 'Ultimate300', 'Taxi15', 'Taxi25'],
  android: [''],
});
const Subscription = ({ navigation }: any) => {
  const [openCancel, setOpenCancel] = useState(false);
  const [products, setProducts] = useState<RNIap.Product[]>([]);
  const [loader, setLoader] = useState(true);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [currentData, setCurrentData] = useState<any>([]);
  const [purchaseIndex, setPurchaseIndex] = useState(0);
  const [openEnableModal, setOpenEnableModal] = useState(false);
  const [futureData, setFutureData] = useState<any>([]);
  const [applePassword, setApplePassword] = useState('');

  const dispatch = useDispatch();
  const {
    accountEnabled,
    walletBalance,
    userID,
    allPlans,
    currentPlan,
    downgradePlan,
  } = useSelector((state: any) => state);
  // Sort the merged data based on plan_type
  const sortedMergedData = allPlans.sort((a, b) => a.plan_price - b.plan_price);
  const tableData = [
    {
      id: 1,
      type: 'Soorten Leads',
      col1: 'Beschikbaar',
      col2: 'Bedrag',
    },
    {
      id: 2,
      type: 'Normale Leads',
      col1: 'Onbeperkt',
      col2: 'Onbeperkt',
    },
    {
      id: 3,
      type: 'Exclusieve Leads',
      col1: '5',
      col2: '5',
    },
    {
      id: 4,
      type: 'Gratis Leads',
      col1: 'Onbeperkt',
      col2: 'Onbeperkt',
    },
    {
      id: 5,
      type: 'Directe Leads',
      col1: 'Onbeperkt',
      col2: 'Onbeperkt',
    },
  ];
  const isFocused = useIsFocused();
  const handleRefresh = () => {
    setRefresh(true);
    setTimeout(() => {
      setRefresh(false);
    }, 2000);
    getPlans();
    getWalletBalance();
  };

  useEffect(() => {
    if (isFocused) {
      console.log('Focused Subscription Screen');
      getPlans();
      setTimeout(() => {
        setLoader(false);
      }, 2000);
    }
  }, [isFocused]);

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
            console.log('---------------', walletBalance);
          } else {
            console.log('FREE_CREDIT', res.error);
          }
          getPlans();
        },
      );
    } catch (err) {
      getPlans();
      console.log('FREE_CREDIT', err);
    }
  };

  useEffect(() => {
    Linking.addEventListener('url', handleDeepLink);
  }, [Linking]);
  const handleDeepLink = async ({ url }: any) => {
    console.warn('DYANIMC===', url);
    if (url.includes('message=subscription_successfull')) {
      // https://leads.vakmangids.com?message=subscription_successfull
      getPlans();

      const temp = sortedMergedData.filter((item: any, index: number) => {
        if (item.plan_type == currentPlan.subscription_plan) {
          setPurchaseIndex(index);
          return item;
        }
      });
      setCurrentData(temp);
      temp.length == 0 && setPurchaseIndex(0);

      const temp2 = sortedMergedData.filter(
        (item: any) => item.plan_type == downgradePlan.subscription_plan,
      );
      setFutureData(temp2);
    }
  };

  // const iap = async () => {
  //   try {
  //     await RNIap.initConnection();
  //     console.log('first');
  //     const res = await RNIap.getSubscriptions({skus: Products});
  //     if (res?.length != 0) {
  //       console.log('iOS PLANS', res);
  //       setProducts(res);
  //     } else console.log('SECONF', res);
  //   } catch (err) {
  //     console.warn(err);
  //   }
  // };
  useEffect(() => {
    const temp = sortedMergedData.filter((item: any, index: number) => {
      if (item.plan_type == currentPlan.subscription_plan) {
        setPurchaseIndex(index);
        return item;
      }
    });
    setCurrentData(temp);
    temp.length == 0 && setPurchaseIndex(0);

    const temp2 = sortedMergedData.filter(
      (item: any) => item.plan_type == downgradePlan.subscription_plan,
    );
    setFutureData(temp2);
  }, [currentPlan]);
  // console.log("PRODUCTS",products)
  useEffect(() => {
    if (PLATFORM_IOS) {
      // iap();
      key();
      // validateIOS([], []);
      // purchasedUpdatedListener = RNIap.purchaseUpdatedListener(purchase => {
      //   try {
      //     const receipt = purchase.transactionReceipt;
      //     if (receipt) validateIOS(receipt);
      //     console.log('receipt .........   ', purchase);
      //   } catch (error) {
      //     console.log('PULE', error);
      //   }
      // });
    }
  }, []);
  const getPlans = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.GET_PLANS + `/${userID}`,
        method: 'GET',
      });
      setRefresh(false);
      setLoader(false);
      console.log('PLANS detailssssssss', res.data);
      if (res.data) {
        dispatch(setSubscriptionPlans(res.data?.subscription_plan));
        if (res.data?.current_subscription_plan != null) {
          dispatch(setCurrentSubscription(res.data?.current_subscription_plan));
          const temp = sortedMergedData.filter((item: any, index: number) => {
            if (
              item.plan_type ==
              res.data?.current_subscription_plan.subscription_plan
            ) {
              setPurchaseIndex(index);
              return item;
            }
          });
          setCurrentData(temp);
        } else {
          setPurchaseIndex(0);
          dispatch(setCurrentSubscription([]));
        }
        if (res.data?.future_subscription_plan != null) {
          dispatch(
            setDowngradeSubscription(res.data?.future_subscription_plan),
          );
          const temp = sortedMergedData.filter(
            (item: any) =>
              item.plan_type ==
              res.data?.future_subscription_plan.subscription_plan,
          );
          setFutureData(temp);
        } else {
          dispatch(setDowngradeSubscription([]));
        }
      }
    } catch (error) {
      console.log('PALNSSSSSS ERRR', error);
      setRefresh(false);
      setLoader(false);
    }
  };
  const key = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      RequestAPI.getRequest(API.S_KEY, '', {}, {}, (res: any) => {
        if (!res.error) {
          setApplePassword(res.data?.secret_key);
          // console.log('---------------', res.data);
        } else {
          console.log('KEY', res.error);
        }
      });
    } catch (err) {
      console.log('KEY', err);
    }
  };
  useFocusEffect(
    useCallback(() => {
      // subscriptionUpdateListener.remove()
      // validateIOS([], []);
      PLATFORM_IOS &&
        currentPlan?.user_id == userID &&
        // validateIOS(currentPlan);
        PLATFORM_IOS &&
        currentPlan?.user_id == userID &&
        currentPlan?.behaviour != 'Cancelled' &&
        test();
      // console.log('currentPlan',currentPlan)
    }, []),
  );
  const test = async () => {
      console.log('IOS SUBS API',);
    let rest = null;
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      rest = await axios({
        url: API.APPLE_JWT_TOKEN + '/' + userID,
      });
      console.log('IOS SUBS API',rest.data);
      try {
        axios.defaults.params = {
          key: undefined,
        };
        const res = await axios(
          // 'https://api.appstoreconnect.apple.com/v1/apps',
          `https://api.storekit-buy.itunes.apple.com/inApps/v1/subscriptions/${rest.data?.trans_id}`,
          {
            method: 'get',
            headers: {
              // Accept:'application/a-gzip, application/json',
              Authorization: `Bearer ${rest?.data?.token}`,
            },
          },
        );
        console.log('TESTT', res.data?.data[0]);
        if (
          res.data?.data[0] &&
          res.data?.data[0]?.lastTransactions[0] &&
          res.data?.data[0]?.lastTransactions[0]?.status == 2
        ) {
          CancelSubscriptionIOSAPI();
        }
      } catch (error) {
        console.log('orr', error);
      }
    } catch (error) {
      setLoader(false);
    }
  };
  const validateIOS = async (currentPlan: []) => {
    const purchases = await RNIap.getAvailablePurchases();
    const latestPurchase = purchases[purchases.length - 1];
    try {
      const requestBody = {
        'receipt-data': latestPurchase?.transactionReceipt,
        // : purchase?.transactionReceipt,
        // password: '4e2833b0c6374c96beb7773c6e0384b2',
        password: applePassword,
      };
      // try {
      const result = await axios('https://buy.itunes.apple.com/verifyReceipt', {
        method: 'post',
        data: requestBody,
      });
      if (result.data) {
        if (result.data?.status == 21007) {
          const result = await axios(
            ' https://sandbox.itunes.apple.com/verifyReceipt',
            {
              method: 'post',
              data: requestBody,
            },
          );
          const renewalHistory = result.data?.pending_renewal_info;
          console.log(
            'renewalHistory Sandbox',
            renewalHistory ? renewalHistory : result.data,
          );
          if (renewalHistory && renewalHistory[0]?.auto_renew_status == 1) {
            fetchPurchaseHistory1(latestPurchase, currentPlan);
          }
        } else {
          const renewalHistory = result.data?.pending_renewal_info;
          console.log(
            'renewalHistory',
            renewalHistory ? renewalHistory : result.data,
          );
          if (renewalHistory && renewalHistory[0]?.auto_renew_status == 1) {
            fetchPurchaseHistory1(latestPurchase, currentPlan);
          }
        }
      }
    } catch (error) {
      console.log(error?.response, error, 'Receipt Val error');

      // if (result.data?.status == 21007) {
      // const result = await axios(
      //   ' https://sandbox.itunes.apple.com/verifyReceipt',
      //   {
      //     method: 'post',
      //     data: requestBody,
      //   },
      // );
      // const renewalHistory = result.data?.pending_renewal_info;
      // console.log(
      //   'renewalHistory Sandbox',
      //   renewalHistory ? renewalHistory : result.data,
      // );
      // if (renewalHistory && renewalHistory[0]?.auto_renew_status == 0) {
      //   CancelSubscriptionIOSAPI();
      // }
    }
  };
  const fetchPurchaseHistory1 = async (data: any, currentPlan: []) => {
    const timestamp = data.transactionDate;
    const date = new Date(timestamp);
    const startDate = `${date.getDate()}-${
      date.getMonth() + 1
    }-${date.getFullYear()} `;
    date.setDate(date.getDate() + 30);
    const endDate = `${date.getDate()}-${
      date.getMonth() + 1
    }-${date.getFullYear()} `;
    console.log('Dates' + startDate, endDate, currentPlan, data?.transactionId);
    setLoader(true);
    if (timestamp <= moment(currentPlan?.sub_renew_date).unix()) return;
    else {
      // console.log(currentItem);
      const payload = new FormData();
      payload.append('user_id', userID);
      payload.append('amount', parseInt(currentItem[0]?.price) / 100);
      payload.append('sub_plan_id', currentPlan?.id);
      payload.append('sub_start_date', startDate);
      payload.append('sub_end_date', endDate);
      payload.append('apple_sub_id', currentPlan?.apple_sub_id);
      payload.append('plan_type', 'normal');
      payload.append('trans_id', data?.transactionId);
      console.log('PAYLOAD', payload);
      try {
        axios.defaults.params = {
          key: Config.REACT_APP_API_KEY,
        };
        const res = await axios({
          url: API.PURCHASE_SUBSCRIPTION_IOS,
          method: 'POST',
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          data: payload,
        });
        console.log('IOS SUBS API', res.data);
        setLoader(false);
        getPlans();
      } catch (error) {
        setLoader(false);
        console.log('EE Purchase', error?.response);
        Toast.show({
          type: 'iPhone',
          text1: 'Try Again Later!!!',
        });
      }
    }
  };
  const CancelSubscriptionIOSAPI = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const payload = new FormData();
      payload.append('apple_sub_id', currentPlan?.apple_sub_id);
      payload.append('user_id', userID);
      const res = await axios({
        url: API.DELETE_SUBSCRIPTION_PLAN_IOS,
        method: 'post',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        data: payload,
      });
      console.log('CANCEL IOS', res.data);
      RNIap.clearTransactionIOS();
      if (res.data.status == 'not_allowed') {
        dispatch(setSubscriptionError(res.data.message));
        Toast.show({
          type: 'iPhone',
          text1: res.data.message,
          props: {
            numberLines: 2,
          },
        });
        setOpenCancel(false);
      } else {
        if (res.data) {
          Toast.show({
            type: 'iPhone',
            text1: 'Abonnement succesvol opgezegd',
            props: {
              numberLines: 2,
            },
          });
          console.log(res.data);
          setOpenCancel(false);
          getPlans();
        }
      }
    } catch (error) {
      console.log('PALNSSSSSS CANCELLLLL', error?.response);
      Toast.show({
        type: 'iPhone',
        text1: 'Try Again Later',
        props: {
          numberLines: 2,
        },
      });
    }
  };
  const CancelSubscriptionAPI = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.DELETE_SUBSCRIPTION_PLAN + `/${userID}`,
        method: 'get',
      });
      if (res.data.status == 'not_allowed') {
        dispatch(setSubscriptionError(res.data.message));
        Toast.show({
          type: 'iPhone',
          text1: res.data.message,
          props: {
            numberLines: 2,
          },
        });
        setOpenCancel(false);
      } else {
        if (res.data) {
          Toast.show({
            type: 'iPhone',
            text1: 'Abonnement succesvol opgezegd',
            props: {
              numberLines: 2,
            },
          });
          console.log(res.data);
          setOpenCancel(false);
          getPlans();
        }
      }
    } catch (error) {
      console.log('PALNSSSSSS CANCELLLLL', error);
      Toast.show({
        type: 'iPhone',
        text1: 'Try Again Later',
        props: {
          numberLines: 2,
        },
      });
    }
  };
  const Table = () => {
    return (
      <View
        style={{
          alignSelf: 'center',
          width: DIMENSIONS.SCREEN_WIDTH * 0.9,
          marginVertical: 20,
          borderRadius: 20,
          backgroundColor: '#BDD6F6',
          borderColor: '#BDD6F6',
          overflow: 'hidden',
          borderWidth: 1,
        }}
      >
        <FlatList
          data={tableData}
          scrollEnabled={false}
          renderItem={({ item, index }: any) => {
            return (
              <View
                style={{
                  // padding: 5,
                  flexDirection: 'row',
                  // justifyContent: index !== 2 ? 'space-evenly' : 'space-around',
                  justifyContent: 'space-evenly',
                  alignItems: 'center',
                  // marginHorizontal: 10
                }}
              >
                <Text
                  style={[
                    styles.cell,
                    {
                      backgroundColor:
                        index % 2 !== 0 ? COLORS.LIGHT_BLUE : '#BDD6F6',
                      marginVertical: index == 2 ? -8 : 0,
                      width: DIMENSIONS.SCREEN_WIDTH * 0.34,
                      marginRight: -3,
                      paddingLeft: 10,
                      fontWeight: '600',
                    },
                  ]}
                >
                  {item.type}
                </Text>
                <Text
                  style={[
                    styles.cell,
                    {
                      backgroundColor:
                        index % 2 !== 0 ? COLORS.WHITE : COLORS.LIGHT_BLUE,
                      width: DIMENSIONS.SCREEN_WIDTH * 0.3,
                      marginRight: -2,
                      fontWeight: index == 0 ? '600' : '400',
                    },
                  ]}
                >
                  {index == 1
                    ? currentPlan.lead_available == -1
                      ? item.col1
                      : currentPlan.lead_available
                    : index == 2
                    ? currentPlan.ex_lead_available
                    : item.col1}
                </Text>
                <Text
                  style={[
                    styles.cell,
                    {
                      backgroundColor:
                        index % 2 !== 0 ? COLORS.WHITE : COLORS.LIGHT_BLUE,
                      width: DIMENSIONS.SCREEN_WIDTH * 0.25,
                      marginRight: -3,
                      fontWeight: index == 0 ? '600' : '400',
                    },
                  ]}
                >
                  {index == 1
                    ? sortedMergedData[purchaseIndex].allow_lead == -1
                      ? item.col2
                      : sortedMergedData[purchaseIndex].allow_lead
                    : index == 2
                    ? sortedMergedData[purchaseIndex].allow_exclusive
                    : item.col2}
                </Text>
              </View>
            );
          }}
        />
      </View>
    );
  };
  console.log('PUTRHCASEA', purchaseIndex);
  const cannotCancelSub = () => {
    return Toast.show({
      type: 'iPhone',
      text1: `Het abonnement is al opgezegd, maar je krijgt je voordelen nog tot ${moment(
        currentPlan?.sub_end_date,
      ).format('DD MMMM YYYY')}`,
      props: {
        numberLines: 3,
      },
      visibilityTime: 3000,
    });
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: COLORS.WHITE,
      }}
    >
      <Header
        showRightButton
        headerName="Abonnementen"
        onPress={() => navigation.navigate('SubsFAQ')}
      />
      <>
        <ScrollView
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refresh}
              colors={[COLORS.DARK_BLUE]}
              onRefresh={handleRefresh}
            />
          }
        >
          {currentPlan.user_id == userID && (
            <>
              <View
                style={{
                  margin: 15,
                  marginTop: 20,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
              >
                <Text style={styles.greybold}>Geselecteerd Plan: </Text>
                <Text style={styles.text}>
                  {currentData.length ? currentData[0].plan_name : ''}
                </Text>
              </View>
              <View
                style={{
                  margin: 15,
                  marginTop: -5,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
              >
                <Text style={styles.greybold}>Geabonneerd tot: </Text>
                <Text style={styles.text}>
                  {currentPlan.user_id == userID
                    ? moment(currentPlan.sub_renew_date).format('L')
                    : ''}
                  {/* {PLATFORM_IOS
                    ? moment(currentPlan.sub_end_date).format('L')
                    : currentPlan.user_id == userID
                    ? moment(currentPlan.sub_end_date)
                        .add(2, 'days')
                        .format('L')
                    : ''} */}
                </Text>
              </View>
              {downgradePlan.length != 0 && (
                <View
                  style={{
                    width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                    alignSelf: 'center',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 20,
                    borderColor: '#E3E3E3',
                    borderWidth: 1,
                    padding: 10,
                    paddingVertical: 20,
                    margin: 10,
                    marginBottom: 20,
                  }}
                >
                  <Image
                    source={require('../../../assets/images/downgrade.png')}
                    style={{ marginBottom: 10 }}
                  />
                  <Text style={styles.text2}>
                    U heeft uw huidig abonnement gedowngraded en het wordt
                    automatisch geactiveerd vanaf{' '}
                    {currentPlan.user_id == userID
                      ? moment(currentPlan.sub_end_date)
                          .add(3, 'days')
                          .format('L')
                      : ''}
                    .
                  </Text>
                </View>
              )}
              <Table />
            </>
          )}

          <View
            style={{
              alignSelf: 'center',
              marginTop: currentPlan.user_id == userID ? 10 : 20,
              marginBottom: 20,
            }}
          >
            {PLATFORM_IOS && (
              <View style={{ justifyContent:'center',alignItems:'center' ,width:'90%',alignSelf:'center',marginBottom:10,}}>
                <Text
                  style={{
                    color: COLORS.SUBS_RED,
                    fontFamily: FONTS.ROBOTO_BOLD,
                    fontWeight: '600',
                    fontSize: 14,
                    textAlign:'center',
                    lineHeight: 20,
                  }}
                >
                  Liever met credits werken? {'\n'}
                  Log in op je Vakmangids-account via computer en voeg saldo toe via de tab "Betalingen".
                  In de app kan je dit saldo gewoon gebruiken, maar nog niet opladen.
                </Text>
              </View>
            )}
            <Text style={styles.boldText}>Kies een abonnement</Text>
            {!PLATFORM_IOS && (
              <Text style={styles.text}>
                (Je hebt €{walletBalance ? walletBalance.total_balance : 0}{' '}
                saldo in je portemonnee.)
              </Text>
            )}
          </View>
          {currentPlan.payment_status == 'pending' && (
            <View
              style={{
                width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                alignSelf: 'center',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 20,
                borderColor: '#E3E3E3',
                borderWidth: 1,
                padding: 10,
                paddingVertical: 20,
                margin: 10,
                marginBottom: 20,
              }}
            >
              <Image
                source={require('../../../assets/images/caution.png')}
                style={{ marginBottom: 10 }}
              />
              <Text style={styles.text2}>
                De betalingsstatus van uw abonnement is momenteel in
                behandeling. U staat dus niet toe dat u leads koopt en een
                abonnement afsluit. Neem dan contact op met de beheerder!
              </Text>
            </View>
          )}
          {currentPlan?.behaviour == 'Cancelled' && (
            <View
              style={{
                width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                alignSelf: 'center',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 20,
                borderColor: '#E3E3E3',
                borderWidth: 1,
                padding: 10,
                paddingVertical: 20,
                margin: 10,
                marginBottom: 20,
              }}
            >
              <Image
                source={require('../../../assets/images/caution.png')}
                style={{ marginBottom: 10 }}
              />
              <Text style={styles.text2}>
                Uw huidige abonnement is opgezegd
              </Text>
            </View>
          )}
          {loader ? (
            <ActivityIndicator animating={loader} size={'large'} />
          ) : (
            <CarousalComponent
              firstIndex={purchaseIndex}
              refresh={refresh}
              setRefresh={setLoader}
              products={products}
              Products={Products}
              setProducts={setProducts}
            />
          )}
          <View style={{ height: 100 }} />
        </ScrollView>

        {currentPlan &&
        Object.keys(currentPlan).includes('payment_status') &&
        (currentPlan.payment_status == 'pending' ||
          moment().unix() < moment(currentPlan?.sub_end_date).unix()) &&
        !PLATFORM_IOS ? (
          currentPlan?.payment_gateway == 'apple_pay' ||
          currentPlan?.behaviour == 'Cancelled' ? null : (
            <TouchableOpacity
              style={styles.filter}
              // disabled={currentPlan?.payment_gateway == 'apple_pay'}
              onPress={
                () =>
                  accountEnabled
                    ? setOpenCancel(!openCancel)
                    : setOpenEnableModal(true)
                // accountEnabled
                //   ? currentPlan.unsubscribe
                //     ? cannotCancelSub()
                //     : setOpenCancel(!openCancel)
                //   : setOpenEnableModal(true)
              }
            >
              <Image
                source={require('../../../assets/images/IconFlotingSubs.png')}
              />
              <Text style={styles.float}>Annuleer Abonnement</Text>
            </TouchableOpacity>
          )
        ) : currentPlan?.behaviour == 'Cancelled' ? null : (
          currentPlan?.apple_sub_id != null &&
          currentPlan?.payment_gateway != null && (
            <TouchableOpacity
              style={styles.filter}
              // disabled={currentPlan?.behaviour == 'Cancelled'}
              onPress={
                () =>
                  accountEnabled
                    ? setOpenCancel(!openCancel)
                    : setOpenEnableModal(true)
                // accountEnabled
                //   ? currentPlan.unsubscribe
                //     ? cannotCancelSub()
                //     : setOpenCancel(!openCancel)
                //   : setOpenEnableModal(true)
              }
            >
              <Image
                source={require('../../../assets/images/IconFlotingSubs.png')}
              />
              <Text style={styles.float}>Annuleer Abonnement</Text>
            </TouchableOpacity>
          )
        )}
      </>
      <CancelSubscription
        openCancel={openCancel}
        setOpenCancel={setOpenCancel}
        type={currentData[0]}
        update={'cancel'}
        price={-1}
        okButton={() => {
          setOpenCancel(false);
          PLATFORM_IOS ? Linking.openSettings() : CancelSubscriptionAPI();
        }}
      />
      {openEnableModal && (
        <EnableNowModal
          openEnableModal={openEnableModal}
          setOpenEnableModal={setOpenEnableModal}
        />
      )}
    </SafeAreaView>
  );
};

export default Subscription;

const styles = StyleSheet.create({
  greybold: {
    color: COLORS.INACTIVE,
    fontFamily: FONTS.ROBOTO_BOLD,
    fontWeight: '600',
    fontSize: 14,
    lineHeight: 16,
  },
  cell: {
    paddingVertical: 10,
    padding: 5,
    textAlign: 'left',
    textAlignVertical: 'center',
    color: COLORS.BLACK,
    fontFamily: FONTS.ROBOTO_BOLD,
    fontWeight: '600',
    fontSize: 14,
  },
  text: {
    color: COLORS.INACTIVE,
    fontFamily: FONTS.ROBOTO_BOLD,
    fontWeight: '400',
    fontSize: 14,
    lineHeight: 16,
  },
  text2: {
    color: COLORS.INACTIVE,
    fontFamily: FONTS.ROBOTO_BOLD,
    fontWeight: '400',
    fontSize: 14,
    lineHeight: 24,
    letterSpacing: 0.5,
    marginHorizontal: 20,
    textAlign: 'justify',
  },
  float: {
    color: COLORS.WHITE,
    fontFamily: FONTS.ROBOTO_BOLD,
    fontWeight: '500',
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
    marginLeft: 10,
  },
  boldText: {
    color: COLORS.DARK_BLACK,
    fontFamily: FONTS.ROBOTO_BOLD,
    fontWeight: '700',
    fontSize: 22,
    lineHeight: 28,
    textAlign: 'center',
  },
  filter: {
    backgroundColor: '#DC3546',
    borderRadius: 10,
    elevation: 10,
    shadowColor: COLORS.BLACK,
    width: DIMENSIONS.SCREEN_WIDTH * 0.55,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: 50,
    right: 30,
    flexDirection: 'row',
  },
});
