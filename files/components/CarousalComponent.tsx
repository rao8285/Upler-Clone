import {
  Alert,
  Image,
  ImageBackground,
  Linking,
  Modal,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import { COLORS, DIMENSIONS, FONTS } from '../constants';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import Button from './Button';
import CancelSubscription from './CancelSubscription';
import { useDispatch, useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';
import { navigationRef } from '../../App';
import axios from 'axios';
import Config from 'react-native-config';
import { API } from '../api/api';
import {
  setCurrentSubscription,
  setDowngradeSubscription,
  setSubscriptionError,
  setSubscriptionPlans,
  setWalletBalance,
} from '../redux/actions';
import WebView from 'react-native-webview';
import ActivityLoader from './ActivityLoader';
import RequestAPI from '../api/RequestAPI';
import EnableNowModal from './EnableNowModal';
import moment from 'moment';
import Header from './Header';
import { BackButton } from '../assets/svgs/BackButton';
import { PLATFORM_IOS } from '../constants/DIMENSIONS';
import * as RNIap from 'react-native-iap';
import { Info } from '../assets/svgs/Info';

let isRequestInProgress = false;
const CarousalComponent = (props: any) => {
  const [openCancel, setOpenCancel] = useState(false);
  const [modelVisible, setModelVisible] = useState(false);
  const [zeroModal, setZeroModal] = useState(false);
  const [openEnableModal, setOpenEnableModal] = useState(false);
  const [purchaseIndex, setPurchaseIndex] = useState(-1);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [currentData, setCurrentData] = useState<any>([]);
  const [futureData, setFutureData] = useState<any>([]);
  const [upgradeAmt, setUpgradeAmt] = useState(-1);
  const [loader, setLoader] = useState(false);
  const [PurchaseModal, setPurchaseModal] = useState(false);
  const [PurchaseModalData, setPurchaseModalData] = useState('');
  const [html, setHtml] = useState('');
  const [applePassword, setApplePassword] = useState('');
  const [purchaseData, setPurchaseData] = useState([]);
  const [planData, setPlanData] = useState([]);
  const [visible, setVisible] = useState(false);
  const [leadPrice, setLeadPrice] = useState('');
  const [PurchaseOpen, setPurchaseOpen] = useState('');
  // let purchasedUpdatedListener, purchasedErrorListener;

  const dispatch = useDispatch();
  const {
    currentPlan,
    accountEnabled,
    userID,
    allPlans,
    walletBalance,
    downgradePlan,
    country,
  } = useSelector((state: any) => state);
  const data = [
    {
      id: 1,
      color: COLORS.SUBS_GREEN,
      type: 'Basic',
      price: 75,
      image: require('../assets/images/Basic.png'),
      text: {
        first: '10 aantal leads per maand',
        second: '1 exclusive lead',
        third:
          'Onbeperkt toegang tot gratis leads zonder dat je deze moet delen op social media',
        forth:
          'Gratis directe leadswanneer iemand je rechtstreeks contacteert, moet je niet betalen',
      },
    },
    {
      id: 2,
      color: COLORS.SUBS_BLUE,
      type: 'Pro',
      price: 100,
      image: require('../assets/images/Pro.png'),
      text: {
        first: '10 aantal leads per maand',
        second: '3 exclusive lead',
        third:
          'Onbeperkt toegang tot gratis leads zonder dat je deze moet delen op social media',
        forth:
          'Gratis directe leadswanneer iemand je rechtstreeks contacteert, moet je niet betalen',
      },
    },
    {
      id: 3,
      color: COLORS.SUBS_YELLOW,
      type: 'Premium',
      price: 150,
      image: require('../assets/images/Premium.png'),
      text: {
        first: '20 aantal leads per maand',
        second: '5 exclusive lead',
        third:
          'Onbeperkt toegang tot gratis leads zonder dat je deze moet delen op social media',
        forth:
          'Gratis directe leadswanneer iemand je rechtstreeks contacteert, moet je niet betalen',
      },
    },
    {
      id: 4,
      color: COLORS.SUBS_RED,
      type: 'Ultiem',
      price: 300,
      image: require('../assets/images/Ultimate.png'),
      text: {
        first: 'Onbeperkt aantal leads per maand',
        second: '5 exclusive lead',
        third:
          'Onbeperkt toegang tot gratis leads zonder dat je deze moet delen op social media',
        forth:
          'Gratis directe leadswanneer iemand je rechtstreeks contacteert, moet je niet betalen',
      },
    },
  ];
  const data2 = [
    {
      id: 1,
      color: COLORS.SUBS_GREEN,
      type: 'Basic',
      price: 75,
      image: require('../assets/images/Basic.png'),
      productID: 'basis75',
      text: {
        first: '10 leads per maand',
        second: '1 exclusive lead',
        third:
          'Onbeperkt toegang tot gratis leads zonder dat je deze moet delen op social media',
        forth:
          'Gratis directe leadswanneer iemand je rechtstreeks contacteert, moet je niet betalen',
      },
    },
    {
      id: 2,
      color: COLORS.SUBS_BLUE,
      type: 'Pro',
      price: 100,
      image: require('../assets/images/Pro.png'),
      productID: 'Pro100',
      text: {
        first: '10 leads per maand',
        second: '3 exclusive lead',
        third:
          'Onbeperkt toegang tot gratis leads zonder dat je deze moet delen op social media',
        forth:
          'Gratis directe leadswanneer iemand je rechtstreeks contacteert, moet je niet betalen',
      },
    },
    {
      id: 3,
      color: COLORS.SUBS_YELLOW,
      type: 'Premium',
      price: 150,
      image: require('../assets/images/Premium.png'),
      productID: 'Premium150',
      text: {
        first: '20 leads per maand',
        second: '5 exclusive lead',
        third:
          'Onbeperkt toegang tot gratis leads zonder dat je deze moet delen op social media',
        forth:
          'Gratis directe leadswanneer iemand je rechtstreeks contacteert, moet je niet betalen',
      },
    },
    {
      id: 4,
      color: COLORS.SUBS_RED,
      type: 'Ultiem',
      price: 300,
      image: require('../assets/images/Ultimate.png'),
      productID: 'Ultimate300',
      text: {
        first: 'Onbeperkt leads per maand',
        second: '5 exclusive lead',
        third:
          'Onbeperkt toegang tot gratis leads zonder dat je deze moet delen op social media',
        forth:
          'Gratis directe leadswanneer iemand je rechtstreeks contacteert, moet je niet betalen',
      },
    },
    {
      id: 5,
      color: '#ff924c',
      type: 'Extra',
      price: 75,
      image: require('../assets/images/Basic.png'),
      productID: 'Taxi15',
      text: {
        first: '10 leads per maand',
        second: '1 exclusive lead',
        third:
          'Onbeperkt toegang tot gratis leads zonder dat je deze moet delen op social media',
        forth:
          'Gratis directe leadswanneer iemand je rechtstreeks contacteert, moet je niet betalen',
      },
    },
    {
      id: 6,
      color: '#6a4c93',
      type: 'Extra2',
      price: 75,
      image: require('../assets/images/Basic.png'),
      productID: 'Taxi25',
      text: {
        first: 'Onbeperkt leads per maand',
        second: '5 exclusive lead',
        third:
          'Onbeperkt toegang tot gratis leads zonder dat je deze moet delen op social media',
        forth:
          'Gratis directe leadswanneer iemand je rechtstreeks contacteert, moet je niet betalen',
      },
    },
  ];

  const mergedData = allPlans?.map((plan: any) => {
    const matchingData = data2.find(data => data.id === plan.id);
    if (matchingData) {
      return {
        ...plan,
        color: matchingData.color,
        image: matchingData.image,
        text: matchingData.text,
        productID: matchingData.productID,
        plan_price: Number(plan.plan_price), // Ensure plan_price is a number
      };
    }
    return plan;
  });
  // Sort the merged data based on plan_type
  const sortedMergedData = mergedData.sort(
    (a, b) => a.plan_price - b.plan_price,
  );

  useEffect(() => {
    const temp = sortedMergedData.filter((item: any, index: number) => {
      if (item.plan_type == currentPlan.subscription_plan) {

        setPurchaseIndex(index);
        return item;
      }
    });
    // console.log(purchaseIndex);
    setCurrentData(temp);
    temp.length == 0 && setPurchaseIndex(-1);
    props.setRefresh(false);
  }, [currentPlan]);
  useEffect(() => {
    const temp = sortedMergedData.filter((item: any, index: number) => {
      if (item.plan_type == currentPlan.subscription_plan) {
     
        setPurchaseIndex(index);
        return item;
      }
    });
    setCurrentData(temp);
    temp.length == 0 && setPurchaseIndex(-1);
    props.setRefresh(false);
  }, [props.refresh]);

  useEffect(() => {
    if (PLATFORM_IOS) {
      // iap();
      key();
    }
  }, []);
  const key = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      RequestAPI.getRequest(API.S_KEY, '', {}, {}, (res: any) => {
        if (!res.error) {
          setApplePassword(res.data?.secret_key);
         
        } else {
          console.log('KEY', res.error);
        }
      });
    } catch (err) {
      console.log('KEY', err);
    }
  };

  useEffect(() => {
    const runIAP = async () => {
      if (isRequestInProgress) {
        
        return;
      }
      isRequestInProgress = true;

      try {
        const connected = await RNIap.initConnection();
        if (!connected) throw new Error('IAP connection failed');

        const subscriptions = await RNIap.getSubscriptions({
          skus: props.Products,
        });
        if (subscriptions?.length > 0) {
          props.setProducts(subscriptions);
        } else {
          console.log('⚠️ No subscriptions found');
        }
      } catch (error) {
        console.warn('IAP Error:', error);
      } finally {
        isRequestInProgress = false;
      }
    };
    if (PLATFORM_IOS) {
      const timer = setTimeout(() => {
        runIAP();
      }, 500); // wait a bit after mount
    }

    return () => {
 
      RNIap.endConnection(); // cleanup only here
    };
  }, []);

  const restorePurchase = async (currentPlan: []) => {
    const purchases = await RNIap.getAvailablePurchases();
    if (!purchases || purchases.length === 0) {
     
      return;
    }

    const sortedPurchases = purchases.sort(
      (a, b) => parseInt(b.transactionDate) - parseInt(a.transactionDate),
    );

    const latestPurchase = sortedPurchases[0];

    const requestBody = {
      'receipt-data': latestPurchase?.transactionReceipt,
      password: applePassword,
      'exclude-old-transactions': true,
    };

    try {
      const result = await axios.post(
        'https://buy.itunes.apple.com/verifyReceipt',
        requestBody,
        {
          headers: { 'Content-Type': 'application/json' },
        },
      );

      if (result.data.status === 0) {
        const renewalHistory = result.data?.pending_renewal_info;
        const lastProductId = latestPurchase?.productId;
        if (renewalHistory?.[0]?.auto_renew_status === '1') {
      
        } else {
          CancelSubscriptionIOSAPI();
          Alert.alert(
            'Subscription Alert',
            '⚠️ Auto-renewal is off or no valid subscription found.',
            [
              {
                text: 'Cancel',
                onPress: () => console.log('Cancel Pressed'),
                style: 'cancel',
              },
              { text: 'OK', onPress: () => console.log('OK Pressed') },
            ],
          );
        }
      } else {
      }
    } catch (error) {
      console.log(
        '❌ Receipt Validation Error:',
        error?.response?.data || error.message,
      );
    }
  };

  const PurchaseSubscriptionIOS = async (Sku: RNIap.Sku, currentPlan: []) => {
    try {
      const purchase = await RNIap.requestSubscription({ sku: Sku });

      setPurchaseData(purchase);

      // validateIOS(purchase, currentPlan, Sku);
      const isValid = await validateIOS(purchase, currentPlan, Sku);
      // await RNIap.finishTransaction({ purchase, isConsumable: false });
      if (isValid) {
        await RNIap.finishTransaction({ purchase, isConsumable: false });
      }
    } catch (error) {
      console.log('PURCHASE ERROR IOS:', error, Sku);
    }
  };
 
  const validateIOS = async (
    purchase: any,
    currentPlan: [],
    ProductID: string,
  ) => {
    if (!purchase?.transactionReceipt) {
      throw new Error('Invalid purchase object - missing receipt');
    }

    const requestBody = {
      'receipt-data': purchase?.transactionReceipt,
      password: applePassword,
      'exclude-old-transactions': true,
    };

    try {


      const validateReceipt = async (url: string) => {
        return await axios.post(url, requestBody, {
          headers: {
            'Content-Type': 'application/json',
          },
        });
      };
      let response = await validateReceipt(
        'https://buy.itunes.apple.com/verifyReceipt',
      );
      if (response?.data?.status === 21007) {
        response = await validateReceipt(
          'https://buy.itunes.apple.com/verifyReceipt',
        );
      }

      const data = response?.data;
      if (data.status !== 0) {
        throw new Error(
          `Apple receipt validation failed with status: ${data.status}`,
        );
      }

      const renewalHistory = data?.pending_renewal_info;
      const latestReceiptInfo = data?.latest_receipt_info;

      if (
        Array.isArray(renewalHistory) &&
        renewalHistory.length > 0 &&
        renewalHistory[0]?.auto_renew_status === '1'
      ) {
        if (purchase) {
          fetchPurchaseHistory1(purchase, currentPlan, ProductID);
        } else {
          Alert.alert(
            'Subscription Alert',
            '⚠️ Purchase is missing or invalid.',
            [
              {
                text: 'OK',
                onPress: () => console.log('OK Pressed'),
              },
            ],
          );
        }
      } else {
        throw new Error('No active auto-renewing subscription found');
      }
    } catch (error: any) {
      console.error('Receipt Validation Error:', error);
      throw error; // Re-throw to handle in calling function
    }
  };
  const fetchPurchaseHistory1 = async (
    data: any,
    currentPlan: [],
    ProductID: string,
  ) => {
    const timestamp = data.transactionDate;
    const date = new Date(timestamp);
    const startDate = `${date.getDate()}-${
      date.getMonth() + 1
    }-${date.getFullYear()}`;

    date.setDate(date.getDate() + 30);
    const endDate = `${date.getDate()}-${
      date.getMonth() + 1
    }-${date.getFullYear()}`;
    
    setLoader(true);
    const currentItem = props.products?.filter(
      (item: any) => item.productId == ProductID,
    );
    const planID = sortedMergedData?.filter(
      item => item?.productID == ProductID,
    );

    const payload = new FormData();
    payload.append('user_id', userID);
    payload.append('amount', currentItem[0]?.price);
    payload.append('sub_plan_id', planID[0]?.id);
    payload.append('sub_start_date', startDate);
    payload.append('sub_end_date', endDate);
    payload.append('apple_sub_id', ProductID);
    payload.append('plan_type', 'normal');
    payload.append('trans_id', data?.transactionId);
 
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
    
      props?.setRefresh(true);
      // setLoader(false);
      getPlans();
    } catch (error) {
      setLoader(false);
      
      Toast.show({
        type: 'iPhone',
        text1: 'Try Again Later!!!',
      });
    }
  };
  const handleDeepLink = async ({ url }: any) => {
    console.warn('DYANIMC================', url);
    if (url) {
      // if (url.includes('message=subscription_successfull')) {
      // https://leads.vakmangids.com?message=subscription_successfull
      // getPlans();

      try {
        setLoader(true);
        axios.defaults.params = {
          key: Config.REACT_APP_API_KEY,
        };
        const res = await axios({
          url: API.GET_PLANS + `/${userID}`,
          method: 'GET',
        });
        if (res.data) {
          console.warn('SNSS=>....>>>>', res.data);
          dispatch(setSubscriptionPlans(res.data?.subscription_plan));
          if (res.data?.current_subscription_plan != null) {
            // setPurchaseModal(true);
            currentPlan.length != 0
              ? currentPlan.subscription_plan !=
                  res.data?.current_subscription_plan?.subscription_plan &&
                Toast.show({
                  type: 'iPhone',
                  text1: 'Bedankt voor het aanschaffen van een abonnement',
                  visibilityTime: 10000,
                  props: {
                    numberLines: 2,
                  },
                })
              : Toast.show({
                  type: 'iPhone',
                  text1: 'Bedankt voor het aanschaffen van een abonnement',
                  visibilityTime: 10000,
                  props: {
                    numberLines: 2,
                  },
                });
            dispatch(
              setCurrentSubscription(res.data?.current_subscription_plan),
            );
            const temp = sortedMergedData.filter((item: any, index: number) => {
              if (
                item.plan_type ==
                res.data?.current_subscription_plan?.subscription_plan
              ) {
          
                setPurchaseIndex(index);
                return item;
              }
            });
            setCurrentData(temp);
          } else {
            setPurchaseIndex(-1);
            // setPurchaseModal(true);
            // setPurchaseModalData('Failed');
            dispatch(setCurrentSubscription([]));
          }

          if (res.data?.future_subscription_plan != null) {
            Toast.show({
              type: 'iPhone',
              text1: 'Bedankt voor het aanschaffen van een abonnement',
              visibilityTime: 10000,
              props: {
                numberLines: 2,
              },
            });
            dispatch(
              setDowngradeSubscription(res.data?.future_subscription_plan),
            );
            const temp = allPlans.filter(
              (item: any) =>
                item.plan_type ==
                res.data?.future_subscription_plan.subscription_plan,
            );
            setFutureData(temp);
          } else {
            dispatch(setDowngradeSubscription([]));
          }
          setLoader(false);
        }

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
              
              } else {
                console.log('FREE_CREDIT', res.error);
              }
            },
          );
        } catch (err) {
          console.log('FREE_CREDIT', err);
        }
      } catch (error) {
        console.log('PALNSSSSSS ERRR', error);
        setLoader(false);
      }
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

  const PurchaseSubscription = async (data: any) => {
    console.log(data);
    setLoader(true);
    const payload = new FormData();
    payload.append('user_id', userID);
    payload.append('package_price', data.plan_price);
    payload.append('package_id', data.id);
    // if (walletBalance.total_balance < parseInt(data.plan_price)) {
    //   // setVisible(false);
    //   Toast.show({
    //     type: 'iPhone',
    //     text1: 'Kan deze lead niet kopen, u heeft niet genoeg credits',
    //     props: {numberLines: 2},
    //   });
    //   // : ToastAndroid.show(
    //   //     'Kan deze lead niet kopen, u heeft niet genoeg credits',
    //   //     ToastAndroid.SHORT,
    //   //   );
    //   // return;
    //   // navigationRef.navigate('Payments');
    // }
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.PURCHASE_SUBSCRIPTION,
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        data: payload,
      });
      console.log(res.data);
      if (res.data.status == 'not_allowed') {
        // dispatch(setSubscriptionError(res.data.message));
        Toast.show({
          type: 'iPhone',
          text1: res.data.message,
          props: {
            numberLines: 2,
          },
        });
      } else {
        dispatch(setSubscriptionError(''));
        if (res.data?.message == 'Subscription successfull') {
          Toast.show({
            type: 'iPhone',
            text1: 'Bedankt voor het aanschaffen van een abonnement',
          });
          getWalletBalance();
        } else {
          setHtml(res.data);
          // Linking.openURL('https://leads.vakmangids.com/api/subscription-success?key=63S5k2adGPj1x9FQX9bQgLPMWgJWxJTJ');
          // if (
          //   parseInt(walletBalance.total_balance) >= parseInt(data.plan_price)
          // )
          if (res.data.includes('zero_payment')) setZeroModal(true);
          else {
            Linking.openURL(res.data);
            setZeroModal(false);
            // setModelVisible(true);
          }
        }
      }
      setLoader(false);
    } catch (error) {
      setLoader(false);
      console.log('EE Purchase', error);
      Toast.show({
        type: 'iPhone',
        text1: 'Try Again Later!!!',
      });
    }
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
        props.setRefresh(false);
        setLoader(false);
        dispatch(setSubscriptionPlans(res.data?.subscription_plan));
        if (res.data?.current_subscription_plan != null) {
          dispatch(setCurrentSubscription(res.data?.current_subscription_plan));
          const temp = sortedMergedData.filter((item: any, index: number) => {
            if (
              item.plan_type ==
              res.data?.current_subscription_plan?.subscription_plan
            ) {
              console.log('PLANS', index);
              setPurchaseIndex(index);
              return item;
            }
          });
          setCurrentData(temp);
        } else {
          setPurchaseIndex(-1);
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
        console.log(
          'PLANSS=>....>>>>',
          res.data.subscription_plan.length,
          purchaseIndex,
        );
      }
    } catch (error) {
      console.log('PALNSSSSSS ERRR', error);
      setLoader(false);
    }
  };
  const handleNavigationStateChange = async event => {
    const url = event.url;
    // if (url.includes(html)) setModelVisible(false);
    if (url.includes('subscription-success')) {
      setModelVisible(false);
      setZeroModal(false);
      try {
        axios.defaults.params = {
          key: Config.REACT_APP_API_KEY,
        };
        const res = await axios({
          url: API.GET_PLANS + `/${userID}`,
          method: 'GET',
        });
        if (res.data) {
          console.log('PLANSSS', res.data.subscription_plan.length);
          dispatch(setSubscriptionPlans(res.data?.subscription_plan));
          if (res.data?.current_subscription_plan != null) {
            dispatch(
              setCurrentSubscription(res.data?.current_subscription_plan),
            );
            const temp = sortedMergedData.filter((item: any, index: number) => {
              if (
                item.plan_type ==
                res.data?.current_subscription_plan?.subscription_plan
              ) {
                console.log('NAVSTATE', index);
                setPurchaseIndex(index);
                return item;
              }
            });
            setCurrentData(temp);
            getWalletBalance();
          } else {
            setPurchaseIndex(-1);
            dispatch(setCurrentSubscription([]));
          }
          if (res.data?.future_subscription_plan != null) {
            dispatch(
              setDowngradeSubscription(res.data?.future_subscription_plan),
            );
            const temp = allPlans.filter(
              (item: any) =>
                item.plan_type ==
                res.data?.future_subscription_plan.subscription_plan,
            );
            setFutureData(temp);
            getWalletBalance();
          } else {
            dispatch(setDowngradeSubscription([]));
          }
        }
      } catch (error) {
        console.log('PALNSSSSSS ERRR', error);
      }
    }
  };

  const ModelForZeroPayment = () => {
    return (
      <Modal
        visible={zeroModal}
        transparent
        onRequestClose={() => setZeroModal(!zeroModal)}
      >
        <View
          style={[
            styles.container,
            {
              height: DIMENSIONS.SCREEN_WIDTH * 0.75,
            },
          ]}
        >
          <View style={styles.innerContainer}>
            <Text
              style={{
                color: COLORS.INACTIVE,
                fontSize: 14,
                fontWeight: '400',
                fontFamily: FONTS.ROBOTO_BLACK,
                letterSpacing: 0.25,
                marginHorizontal: 15,
                textAlign: 'justify',
                lineHeight: 20,
              }}
            >
              Voor het opslaan van kaartgegevens dient u een transactie van 0
              Euro te doen verlenging van het abonnement volgende maand.
            </Text>
            <View
              style={{
                alignSelf: 'center',
                justifyContent: 'space-between',
                flexDirection: 'row',
                marginVertical: 10,
              }}
            >
              <Button
                bColor={COLORS.WHITE}
                bgColor={COLORS.DARK_BLUE}
                textColor={COLORS.WHITE}
                bW={1}
                text={'Plan Kopen'}
                textSize={15}
                w={DIMENSIONS.SCREEN_WIDTH * 0.35}
                bR={30}
                pH={1}
                pV={10}
                onPress={() => {
                  Linking.openURL(html);
                  setZeroModal(false);
                }}
              />
              <Button
                bColor={'#D32D2D'}
                bgColor={'#D32D2D'}
                textColor={COLORS.WHITE}
                bW={1}
                onPress={() => setZeroModal(false)}
                text={'Sluiten'}
                textSize={15}
                w={DIMENSIONS.SCREEN_WIDTH * 0.35}
                bR={30}
                pH={5}
                pV={10}
              />
            </View>
          </View>
        </View>
      </Modal>
    );
  };
  const ModelForPayment = () => {
    return (
      // <Modal
      //   visible={modelVisible}
      //   onRequestClose={() => setModelVisible(!modelVisible)}>
      <SafeAreaView style={{ flex: 1, bottom: 0 }}>
        <View
          style={{
            backgroundColor: COLORS.LIGHT_BLUE,
            height: DIMENSIONS.SCREEN_WIDTH * 0.15,
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingHorizontal: 20,
            paddingVertical: PLATFORM_IOS ? 0 : 10,
            alignItems: 'center',
          }}
        >
          <TouchableOpacity
            style={{ width: DIMENSIONS.SCREEN_WIDTH * 0.1 }}
            onPress={() => {
              setModelVisible(false);
              setZeroModal(false);
            }}
          >
            <BackButton />
          </TouchableOpacity>
          <Text
            style={{
              color: COLORS.BLACK,
              fontFamily: FONTS.ROBOTO_BOLD,
              fontSize: 22,
              fontWeight: '400',
              width: DIMENSIONS.SCREEN_WIDTH * 0.7,
              textAlign: 'center',
              lineHeight: 26,
              height: 30,
              textTransform: 'capitalize',
            }}
          >
            Betaling
          </Text>
          <View
            style={{
              width: DIMENSIONS.SCREEN_WIDTH * 0.1,
            }}
          />
        </View>
        <View style={{ height: '100%', width: '100%' }}>
          <WebView
            source={{ uri: html }}
            onShouldStartLoadWithRequest={(request: any) => {
              const url = request.url;
              if (
                url.includes('https://www.kbc.be/olpayment') ||
                isWhitelistedUrl(url)
              ) {
                console.log(request);
                Linking.openURL('secure.paytm.in');
                return true;
                // if (isWhitelistedUrl(url)) {
                //   return true; // Allow navigation to the whitelisted URL
              } else {
                // Handle navigation to unwhitelisted URLs, such as cancelling or opening in an external browser.
                // You can implement your custom logic here.
                return false;
              }
            }}
            // userAgent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36"
            onNavigationStateChange={handleNavigationStateChange}
          />
        </View>
      </SafeAreaView>
      // </Modal>
    );
  };
  const isWhitelistedUrl = (url: any) => {
    // Implement your URL whitelisting logic here
    return (
      url.startsWith('https://mollie.com/') ||
      url.includes('be.kbc://mobilepay') ||
      true
      // Add more whitelisted URLs for different payment providers
    );
  };
  const PlanSubscriptionAPIMAIN = async (currentItem: any) => {
    // console.log('WORKING');
    if (accountEnabled) {
      if (PLATFORM_IOS) {
        if (
          currentPlan.user_id == userID &&
          currentPlan?.apple_sub_id == null &&
          currentPlan?.payment_gateway == null
        ) {
          console.log(currentPlan);
          Toast.show({
            type: 'iPhone',
            text1:
              'U heeft uw abonnement gekocht via Website/Android, dus u kunt vanaf hier geen wijzigingen aanbrengen.',
            props: {
              numberLines: 3,
            },
          });
        } else
          PurchaseSubscriptionIOS(
            currentItem[0]?.productId,
            sortedMergedData[currentIndex],
          );
      } else {
        if (
          // currentPlan.length > 0 &&
          // currentPlan?.apple_sub_id != null &&
          currentPlan?.payment_gateway == 'apple_pay'
        ) {
          console.log(currentPlan);
          Toast.show({
            type: 'iPhone',
            text1: `U heeft uw abonnement gekocht via ${
              !PLATFORM_IOS ? 'IOS' : 'Website/Android'
            }, dus u kunt vanaf hier geen wijzigingen aanbrengen.`,
            props: {
              numberLines: 3,
            },
          });
          return;
        }
        if (currentPlan.length) {
          parseInt(sortedMergedData[currentIndex].plan_price) <
          parseInt(currentData[0].plan_price)
            ? setModalType('downgrade')
            : setModalType('upgrade');
          sortedMergedData[currentIndex].plan_price >
            currentData[0].plan_price &&
            setUpgradeAmt(
              parseInt(sortedMergedData[currentIndex].plan_price) -
                parseInt(currentData[0].plan_price),
            );
          setOpenCancel(true);
        } else {
          console.log('first');
          // allPlans.findIndex((item: any) => item.id == index + 1) &&
          PurchaseSubscription(sortedMergedData[currentIndex]);
        }
      }
    } else setOpenEnableModal(true);
  };
  const SubsPurchaseModal = ({
    visible,
    setVisible,
    leadPrice,
    currentPlan,
    leadLocation,
    country,
    planData,
  }: any) => {
    return (
      <Modal
        visible={visible}
        onRequestClose={() => setVisible(false)}
        transparent={true}
        animationType="slide"
      >
        <TouchableOpacity
          onPress={() => setVisible(!visible)}
          style={{
            // flex: 1,
            height: DIMENSIONS.SCREEN_HEIGHT * 0.55,
            width: DIMENSIONS.SCREEN_WIDTH,
          }}
        />
        <View
          style={{
            flex: 1,
            height: DIMENSIONS.SCREEN_HEIGHT * 0.35,
            width: DIMENSIONS.SCREEN_WIDTH * 0.98,
            alignSelf: 'center',
            backgroundColor: COLORS.LIGHT_BLUE,
            bottom: PLATFORM_IOS
              ? DIMENSIONS.SCREEN_HEIGHT <= 667 // iPhone SE and lower
                ? 56
                : DIMENSIONS.SCREEN_HEIGHT <= 812 // iPhone 6/7/8 Plus
                ? 56
                : 76
              : 56,
            // position: 'absolute',
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            borderWidth: 1,
            borderColor: '#FFFBFE',
            borderBottomColor: COLORS.LIGHT_BLUE,
            paddingVertical: 20,
            paddingHorizontal: 0,
          }}
        >
          <Text
            style={{
              fontWeight: 'bold',
              fontFamily: FONTS.ROBOTO_BOLD,
              letterSpacing: 0.5,
              lineHeight: 24,
              color: COLORS.BLACK,
              textAlign: 'center',
              fontSize: 20,
              marginVertical: 20,
            }}
          >
            Aankoop
          </Text>
          <View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: DIMENSIONS.SCREEN_WIDTH * 0.8,
                marginHorizontal: 20,
                marginVertical: 10,
              }}
            >
              <Text
                style={{
                  fontWeight: '400',
                  fontFamily: FONTS.ROBOTO_BOLD,
                  letterSpacing: 0.5,
                  lineHeight: 18.5,
                  color: COLORS.BLACK,
                  // textAlign: 'center',
                  fontSize: 16,
                }}
              >
                Planprijs
              </Text>
              <Text
                style={{
                  fontWeight: '400',
                  fontFamily: FONTS.ROBOTO_BOLD,
                  letterSpacing: 0.5,
                  lineHeight: 18.5,
                  color: COLORS.INACTIVE,
                  // textAlign: 'center',
                  fontSize: 16,
                }}
              >
                € {planData[currentIndex]?.plan_price}
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: DIMENSIONS.SCREEN_WIDTH * 0.8,
                marginHorizontal: 20,
                marginVertical: 10,
              }}
            >
              <Text
                style={{
                  fontWeight: '400',
                  fontFamily: FONTS.ROBOTO_BOLD,
                  letterSpacing: 0.5,
                  lineHeight: 18.5,
                  color: COLORS.BLACK,
                  // textAlign: 'center',
                  fontSize: 16,
                }}
              >
                Wallet Balance
              </Text>
              <Text
                style={{
                  fontWeight: '400',
                  fontFamily: FONTS.ROBOTO_BOLD,
                  letterSpacing: 0.5,
                  lineHeight: 18.5,
                  color: COLORS.INACTIVE,
                  // textAlign: 'center',
                  fontSize: 16,
                }}
              >
                € {planData[currentIndex]?.wallet_balance}
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: DIMENSIONS.SCREEN_WIDTH * 0.8,
                marginHorizontal: 20,
                marginVertical: 10,
              }}
            >
              <Text
                style={{
                  fontWeight: '400',
                  fontFamily: FONTS.ROBOTO_BOLD,
                  letterSpacing: 0.5,
                  lineHeight: 18.5,
                  color: COLORS.BLACK,
                  // textAlign: 'center',
                  fontSize: 16,
                }}
              >
                Amount without VAT
              </Text>
              <Text
                style={{
                  fontWeight: '400',
                  fontFamily: FONTS.ROBOTO_BOLD,
                  letterSpacing: 0.5,
                  lineHeight: 18.5,
                  color: COLORS.INACTIVE,
                  // textAlign: 'center',
                  fontSize: 16,
                }}
              >
                € {planData[currentIndex]?.amount_without_vat}
              </Text>
            </View>
            {true && (
              // {(country == '1_bl' || country == null) && (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: DIMENSIONS.SCREEN_WIDTH * 0.8,
                  marginHorizontal: 20,
                  marginVertical: 10,
                }}
              >
                <Text
                  style={{
                    fontWeight: '400',
                    fontFamily: FONTS.ROBOTO_BOLD,
                    letterSpacing: 0.5,
                    lineHeight: 18.5,
                    color: COLORS.BLACK,
                    // textAlign: 'center',
                    fontSize: 16,
                  }}
                >
                  21% BTW
                </Text>
                <Text
                  style={{
                    fontWeight: '400',
                    fontFamily: FONTS.ROBOTO_BOLD,
                    letterSpacing: 0.5,
                    lineHeight: 18.5,
                    color: COLORS.INACTIVE,
                    // textAlign: 'center',
                    fontSize: 16,
                  }}
                >
                  € {planData[currentIndex]?.vat}
                </Text>
              </View>
            )}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: DIMENSIONS.SCREEN_WIDTH * 0.8,
                marginHorizontal: 20,
                marginVertical: 10,
              }}
            >
              <Text
                style={{
                  fontWeight: '400',
                  fontFamily: FONTS.ROBOTO_BOLD,
                  letterSpacing: 0.5,
                  lineHeight: 18.5,
                  color: COLORS.BLACK,
                  // textAlign: 'center',
                  fontSize: 16,
                }}
              >
                Totaal
              </Text>
              <Text
                style={{
                  fontWeight: '400',
                  fontFamily: FONTS.ROBOTO_BOLD,
                  letterSpacing: 0.5,
                  lineHeight: 18.5,
                  color: COLORS.INACTIVE,
                  // textAlign: 'center',
                  fontSize: 16,
                }}
              >
                € {planData[currentIndex]?.total}
              </Text>
            </View>
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              alignSelf: 'flex-end',
              width: DIMENSIONS.SCREEN_WIDTH / 2,
              marginHorizontal: 20,
              marginVertical: 10,
            }}
          >
            <Button
              bgColor={COLORS.LIGHT_BLUE}
              onPress={() => setVisible(false)}
              text="Sluiten"
              w={'quarter'}
              pV={10}
              bColor={COLORS.DARK_BLUE}
              textColor={COLORS.DARK_BLUE}
              bR={20}
              bW={1}
            />
            <Button
              bgColor={COLORS.DARK_BLUE}
              onPress={() => {
                setVisible(false);
                PlanSubscriptionAPIMAIN(currentPlan);
              }}
              text="Kopen"
              w={'quarter'}
              pV={10}
              textColor={COLORS.WHITE}
              bR={20}
            />
          </View>
        </View>
      </Modal>
    );
  };
  const getPlanAmount = async (index: number, currentItem: any) => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: `${API.BEFORE_SUBSCRIPTION_PURCHASE}/${userID}`,
        method: 'GET',
      });
      if (res.data) {
        const sortedMergedData = res.data?.subscription_amount_vat.sort(
          (a, b) => a.plan_price - b.plan_price,
        );
        console.log(index, 'TESTINGGGG', sortedMergedData[index]);
        setCurrentIndex(index);
        setVisible(true);
        setPlanData(sortedMergedData);
      }
    } catch (err) {
      console.log('ERRRRR', err?.response);
    }
  };
  const Items = ({ item, index }: any) => {
    const currentItem = props.products?.filter(
      (items: any) => items?.productId == item?.productID,
    );
    // index == 0
    //   ? props.products?.filter(
    //       (item: any) => item.title == 'Plan 1 Taxi & Autocar verhuur',
    //     )
    //   : index == 1
    //   ? props.products?.filter(
    //       (item: any) => item.title == 'Plan 2 Taxi & Autocar verhuur',
    //     )
    //   : index == 2
    //   ? props.products?.filter((item: any) => item.title == 'Basis')
    //   : index == 3
    //   ? props.products?.filter((item: any) => item.title == 'Pro')
    //   : index == 4
    //   ? props.products?.filter((item: any) => item.title == 'Premium')
    //   : props.products?.filter(
    //       (item: any) =>
    //         item.title != 'Pro' &&
    //         item.title != 'Premium' &&
    //         item.title != 'Plan 1 Taxi & Autocar verhuur' &&
    //         item.title != 'Plan 2 Taxi & Autocar verhuur' &&
    //         item.title != 'Basis',
    //     );
    return (
      <View
        key={index}
        style={{
          borderColor: item.color,
          // padding: 10,
          borderRadius: 20,
          borderWidth: 5,
          overflow: 'hidden',
          // width: '100%',
        }}
      >
        <ImageBackground
          source={require('../assets/images/Arc.png')}
          imageStyle={{
            resizeMode: 'cover',
            height:
              DIMENSIONS.SCREEN_HEIGHT < 1024
                ? DIMENSIONS.SCREEN_HEIGHT * 0.125
                : DIMENSIONS.SCREEN_HEIGHT * 0.2,
            tintColor: item.color,
          }}
          style={{
            // height: DIMENSIONS.SCREEN_HEIGHT * 0.1,
            width: '100%',
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              padding: 10,
            }}
          >
            <View style={{ padding: 5 }}>
              <Text
                style={{
                  color: COLORS.WHITE,
                  fontSize: 16,
                  fontWeight: '600',
                  fontFamily: FONTS.ROBOTO_BOLD,
                  lineHeight: 19,
                }}
              >
                {item.plan_name}
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
              >
                <Text
                  style={{
                    color: COLORS.WHITE,
                    fontSize: 22,
                    fontWeight: '700',
                    fontFamily: FONTS.ROBOTO_BOLD,
                    lineHeight: 28,
                  }}
                >
                  €{' '}
                  {PLATFORM_IOS
                    ? currentItem[0]?.price
                    : allPlans.length > 0
                    ? item.plan_price
                    : 0}{' '}
                  / m{' '}
                </Text>
                <Text
                  style={{
                    color: COLORS.WHITE,
                    fontSize: 13,
                    fontWeight: '600',
                    fontFamily: FONTS.ROBOTO_BOLD,
                    lineHeight: 16,
                  }}
                >
                  {PLATFORM_IOS ? `(Incl. BTW)` : '+21% BTW'}
                </Text>
              </View>
            </View>
            {/* <Image source={item.image} style={{height: 60, width: 60}} /> */}
          </View>
        </ImageBackground>
        <View
          style={{
            // height: DIMENSIONS.SCREEN_HEIGHT * 0.55,
            paddingHorizontal: 20,
            paddingTop:
              DIMENSIONS.SCREEN_HEIGHT < 1024
                ? 40
                : DIMENSIONS.SCREEN_HEIGHT * 0.125,
            paddingBottom: 10,
            // marginRight: 10
          }}
        >
          <View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginVertical: 5,
              }}
            >
              <View
                style={{
                  backgroundColor: COLORS.BLACK,
                  height: 5,
                  width: 5,
                  borderRadius: 50,
                  marginRight: 10,
                  // marginTop: 10,
                }}
              />
              <Text style={styles.buttonText}>{item.text.first}</Text>
            </View>
            <Text
              style={{ color: item.color, width: '100%', overflow: 'hidden' }}
              numberOfLines={1}
              ellipsizeMode="clip"
            >
              ---------------------------------------------------------------------------------
            </Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginVertical: 15,
              }}
            >
              <View
                style={{
                  backgroundColor: COLORS.BLACK,
                  height: 5,
                  width: 5,
                  borderRadius: 50,
                  marginRight: 10,
                  // marginTop: 10,
                }}
              />
              <Text style={styles.buttonText}>{item.text.second}</Text>
            </View>
            <Text
              style={{ color: item.color, width: '100%', overflow: 'hidden' }}
              numberOfLines={1}
              ellipsizeMode="clip"
            >
              ---------------------------------------------------------------------------------
            </Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginVertical: 15,
              }}
            >
              <View
                style={{
                  backgroundColor: COLORS.BLACK,
                  height: 5,
                  width: 5,
                  borderRadius: 50,
                  marginRight: 10,
                  marginTop: 7.5,
                  alignSelf: 'flex-start',
                }}
              />
              <Text style={styles.buttonText}>{item.text.third}</Text>
            </View>
            <Text
              style={{ color: item.color, width: '100%', overflow: 'hidden' }}
              numberOfLines={1}
              ellipsizeMode="clip"
            >
              ---------------------------------------------------------------------------------
            </Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginVertical: 15,
              }}
            >
              <View
                style={{
                  backgroundColor: COLORS.BLACK,
                  height: 5,
                  width: 5,
                  borderRadius: 50,
                  marginRight: 10,
                  marginTop: 7.5,
                  alignSelf: 'flex-start',
                }}
              />
              <Text style={styles.buttonText}>{item.text.forth}</Text>
            </View>
          </View>
          {/* {downgradePlan.length == 0 &&
          currentPlan.lead_limit == 2 ? null : downgradePlan.length != 0 &&
            downgradePlan.lead_limit == 2 ? null : ( */}
          {currentPlan &&
          Object.keys(currentPlan).includes('payment_status') &&
          (currentPlan.payment_status == 'pending' ||
            moment().unix() >= moment(currentPlan?.sub_end_date).unix()) ? (
            <Button
              bgColor={item.color}
              onPress={() => {
                Toast.show({
                  text1:
                    'De status van uw abonnementsverlenging is momenteel in behandeling.',
                  type: 'iPhone',
                  props: {
                    numberLines: 2,
                  },
                });
              }}
              // onPress={() => console.log('first',)}
              text={'Not Allowed'}
              // text="Abonnement gekocht"
              w={DIMENSIONS.SCREEN_WIDTH * 0.65}
              pV={15}
              // mH={200}
              bR={10}
              textStyle={[
                // styles.buttonText,
                { color: COLORS.WHITE, textTransform: 'capitalize' },
              ]}
            />
          ) : sortedMergedData &&
            sortedMergedData[index]?.plan_type &&
            downgradePlan.subscription_plan ==
              sortedMergedData[index].plan_type ? (
            <View
              style={{
                backgroundColor: item.color,
                width: DIMENSIONS.SCREEN_WIDTH * 0.65,
                paddingVertical: 15,
                borderRadius: 10,
                alignItems: 'center',
                justifyContent: 'center',
                alignSelf: 'center',
              }}
            >
              <Text
                style={[
                  // styles.buttonText,
                  { color: COLORS.WHITE, textTransform: 'capitalize' },
                ]}
              >{`actief op ${moment(downgradePlan?.sub_end_date)
                .add(3, 'days')
                .format('DD MMMM YYYY')}`}</Text>
            </View>
          ) : (
            <Button
              bgColor={item.color}
              disabled={
                // currentData.length && item.price == currentData[0].plan_price
                currentPlan?.subscription_plan ==
                sortedMergedData[index]?.plan_type
              }
              onPress={() => {
                if (PLATFORM_IOS) {
                  setCurrentIndex(index);
                  // setVisible(true);
                  setPurchaseOpen(currentItem);
                  setLeadPrice(PLATFORM_IOS ? currentItem[0]?.price : 0);
                  PlanSubscriptionAPIMAIN(currentItem);
                } else {
                  if (
                    currentPlan.user_id == userID &&
                    currentPlan?.payment_gateway == 'apple_pay'
                  ) {
                    Toast.show({
                      type: 'iPhone',
                      text1:
                        'U heeft uw abonnement gekocht via Apple, dus u kunt vanaf hier geen wijzigingen aanbrengen.',
                      props: {
                        numberLines: 3,
                      },
                    });
                  } else getPlanAmount(index, currentItem);
                }
              }}
              // onPress={() => console.log('first',)}
              text={
                currentPlan.user_id == userID
                  ? currentPlan?.apple_sub_id == null &&
                    currentPlan?.payment_gateway == null &&
                    PLATFORM_IOS
                    ? 'Niet toegestaan'
                    : currentPlan?.apple_sub_id != null &&
                      currentPlan?.payment_gateway != null &&
                      !PLATFORM_IOS
                    ? 'Niet toegestaan'
                    : index < purchaseIndex
                    ? 'Downgrade Plan'
                    : index == purchaseIndex
                    ? 'Abonnement gekocht'
                    : 'Upgrade Plan'
                  : 'Plan kopen'
              }
              // text="Abonnement gekocht"
              w={DIMENSIONS.SCREEN_WIDTH * 0.65}
              pV={15}
              // mH={200}
              bR={10}
              textStyle={[
                // styles.buttonText,
                { color: COLORS.WHITE, textTransform: 'capitalize' },
              ]}
            />
          )}
          {/* <Text>
            {currentPlan.length > 0 &&
              moment().format('L') >=
                moment(currentPlan?.sub_end_date).format('L')}
          </Text> */}
        </View>
      </View>
    );
  };
  // console.log(
  //   currentPlan &&
  //     Object.keys(currentPlan).includes('payment_status') &&
  //     (currentPlan.payment_status == 'pending' ||
  //       moment().unix() >= moment(currentPlan?.sub_end_date).unix()),
  //   currentPlan,
  //   Object.keys(currentPlan).includes('payment_status'),
  //   moment(currentPlan?.sub_end_date).unix(),
  //   moment().unix(),
  // );

  const CancelSubscriptionIOSAPI = async () => {
    console.log('CANCEL IOS API');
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
        // setOpenCancel(false);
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
          // setOpenCancel(false);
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
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.WHITE, marginBottom: 10 }}>
      <Carousel
        data={sortedMergedData}
        extraData={allPlans}
        renderItem={Items}
        windowSize={10}
        sliderWidth={DIMENSIONS.SCREEN_WIDTH}
        itemWidth={DIMENSIONS.SCREEN_WIDTH * 0.75}
        enableSnap
        firstItem={
          // props.firstIndex != undefined && purchaseIndex == undefined
          props.firstIndex
          // : purchaseIndex
        }
      />
      {/* {!openEnableModal && (
        <CancelSubscription
          openCancel={openCancel}
          setOpenCancel={setOpenCancel}
          type={sortedMergedData[currentIndex]}
          update={modalType}
          price={upgradeAmt}
          okButton={() => {
            PurchaseSubscription(sortedMergedData[currentIndex]);
            setOpenCancel(false);
          }}
        />
      )} */}
      {/* {modelVisible &&<ModelForPayment />}÷ */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'flex-start',
          width: DIMENSIONS.SCREEN_WIDTH * 0.4,
          alignSelf: 'center',
          marginTop: 20,
        }}
      >
        {/* <Info /> */}
        <Text
          style={[
            styles.greybold,
            {
              textDecorationStyle: 'solid',
              textDecorationLine: 'underline',
              marginLeft: 5,
            },
          ]}
          onPress={() => restorePurchase(currentPlan)}
        >
          Aankopen herstellen
        </Text>
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          // width: DIMENSIONS.SCREEN_WIDTH * 0.7,
          alignSelf: 'center',
          marginTop: 20,
          marginBottom: 10,
        }}
      >
        <Text
          style={[
            styles.greybold,
            { textDecorationStyle: 'solid', textDecorationLine: 'underline' },
          ]}
          onPress={() =>
            Linking.openURL('https://vakmangids.com/privacy-policy/')
          }
        >
          Privacybeleid
        </Text>
        <Text style={[styles.greybold, { marginLeft: 5, marginRight: 5 }]}>
          {' '}
          and{' '}
        </Text>
        <Text
          style={[
            styles.greybold,
            { textDecorationStyle: 'solid', textDecorationLine: 'underline' },
          ]}
          onPress={() =>
            Linking.openURL('https://vakmangids.com/algemene-voorwaarden/')
          }
        >
          Algemene Voorwaarden
        </Text>
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          // width: DIMENSIONS.SCREEN_WIDTH * 0.9,
          alignSelf: 'center',
        }}
      >
        <Info />
        <Text
          style={[
            styles.greybold,
            { textAlign: 'justify', width: '82%', marginLeft: 5 },
          ]}
        >
          Betaling kan niet worden gerestitueerd. Wij raden u aan de
          gebruiksvoorwaarden door te nemen voordat u doorgaat met online
          transacties.
        </Text>
      </View>
      <ModelForZeroPayment />
      {openEnableModal && (
        <EnableNowModal
          openEnableModal={openEnableModal}
          setOpenEnableModal={setOpenEnableModal}
        />
      )}

      {visible && (
        <SubsPurchaseModal
          visible={visible}
          setVisible={setVisible}
          leadPrice={leadPrice}
          currentPlan={PurchaseOpen}
          country={country}
          planData={planData}
        />
      )}
      <ActivityLoader visible={loader} />
    </View>
  );
};

export default CarousalComponent;

const styles = StyleSheet.create({
  buttonText: {
    color: COLORS.BLACK,
    fontSize: 14,
    // fontWeight: '500',
    // fontFamily: FONTS.ROBOTO_BOLD,
    letterSpacing: 0.1,
    lineHeight: 20,
    width: '95%',
    // textAlign: 'justify'
  },
  greybold: {
    color: COLORS.INACTIVE,
    fontFamily: FONTS.ROBOTO_BOLD,
    fontWeight: '600',
    fontSize: 14,
    lineHeight: 16,
  },
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: DIMENSIONS.SCREEN_WIDTH * 0.9,
    backgroundColor: COLORS.LIGHT_BLUE,
    borderRadius: 20,
    padding: 15,
    height: DIMENSIONS.SCREEN_HEIGHT * 0.2,
  },
});
