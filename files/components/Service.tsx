import React, { useState, useEffect, memo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Animated,
  Easing,
  ToastAndroid,
  Modal,
  Linking,
  ActivityIndicator,
  // Share,
} from 'react-native';
import { COLORS, DIMENSIONS, FONTS } from '../constants';
import moment from 'moment';
import HorizontalLine from './HorizontalLine';
import { PersonalDetails } from '../assets/svgs/PersonalDetails';
import { Message } from '../assets/svgs/Message';
import { Phone } from '../assets/svgs/Phone';
import { LocationPin } from '../assets/svgs/LocationPin';
import { Sold } from '../assets/svgs/Sold';
import { Info } from '../assets/svgs/Info';
import { HomeCalender } from '../assets/svgs/HomeCalender';
import { Clock } from '../assets/svgs/Clock';
import Button from './Button';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { API } from '../api/api';
import Config from 'react-native-config';
import {
  setBelgiumPosCode,
  setCurrentSubscription,
  setDowngradeSubscription,
  setFilters,
  setInvoicesData,
  setLeadsData,
  setMyLeads,
  setRefundsData,
  setRefundsLeads,
  setTransactionsData,
  setWalletBalance,
} from '../redux/actions';
import RequestAPI from '../api/RequestAPI';
import { PLATFORM_IOS } from '../constants/DIMENSIONS';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import 'moment/locale/nl';
import EnableNowModal from './EnableNowModal';
import Share, { ShareOptions } from 'react-native-share';
import { navigationRef } from '../../App';
import { MailBox } from '../assets/svgs/MailBox';
import ActivityLoader from './ActivityLoader';
import getCoordinates from '../src/RegisterUser/Filters/getCoordinates';

interface PurchaseDataType {
  lead_id: any;
  price_type: string;
  lead_price: any;
}

const Service = ({ data, index }: any) => {
  const [opened, setOpened] = useState(false);
  const [visible, setVisible] = useState(false);
  const [loader, setLoader] = useState(false);
  const [purchaseData, setPurchaseData] = useState<PurchaseDataType>({});
  const [leadPrice, setLeadPrice] = useState('');
  const [leadType, setLeadType] = useState('');
  const [leadLocation, setLeadLocation] = useState('');
  const [leadDesc, setLeadDesc] = useState('');
  const [openEnableModal, setOpenEnableModal] = useState(false);
  const {
    userID,
    walletBalance,
    country,
    accountEnabled,
    currentPlan,
    refundsLeads,
  } = useSelector((state: any) => state);

  const [myLeads, setMYLeads] = useState<[]>([]);
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const BoldText = ({ children }: any) => (
    <Text style={{ fontWeight: 'bold' }}>{children}</Text>
  );

  const { coords } = getCoordinates({
    pincode: data?.lead_details?.postal_code,
    radius: 1,
  });
  const dispatch = useDispatch();
  let lead_vat: number;
  useEffect(() => {
    if (data?.my_leads) {
      const leadMine = data?.my_leads.reduce(
        (item: any) => item.user_id == userID && item.lead_id == data?.id,
      );
      setMYLeads(leadMine || null);
    }
    const timestamp = data?.created_at;

   
    setLatitude(coords.latitude?.toString() ?? '');
    setLongitude(coords.longitude?.toString() ?? '');
  }, [data, userID]);

  const getInvoices = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.GET_INVOICES + `/${userID}`,
      });
      if (res) {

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
        console.log('DATA LEADS', res.data);
        dispatch(setMyLeads(res.data?.lead_details));
        dispatch(setRefundsLeads(res.data.refunds_leads));
      }
    } catch (error) {
      console.log('ERRRR', error);
    }
  };
  const getLeads = async () => {
    try {
      console.log('sLEads', userID);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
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
        console.log('leadMine', res.data.leads);
        res.data.leads.map((item: any) => {
          console.log(purchaseData.lead_id);
          console.log(item.lead_id);
          if (item?.my_leads) {
          
            const leadMine = item?.my_leads.reduce(
              (it: any) =>
                it.user_id == parseInt(userID) &&
                it.lead_id == purchaseData.lead_id,
            );
         
            setMYLeads(leadMine);
            // temp.push(leadMine)
            // myLeads
            // ? console.log('Service myLEADA', myLeads)
            // : console.log('Service DATAs', data?.id+" "+ purchaseData.lead_id);
          }
        });
        console.log('Service myLEADA', myLeads);
        getWalletBalance();
      }
    } catch (error) {
      console.log('ERRRR', error);
    }
  };

  const getWalletBalance = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      RequestAPI.getRequest(
        // API.GET_WALLET_BALANCE + '/' + userID,
        `${API.GET_WALLET_BALANCE}?user_id=${userID}`,
        '',
        {},
        {},
        (res: any) => {
          if (!res.error) {
            dispatch(setWalletBalance(res.data));
            console.log('---------------', walletBalance);
            // getMyLeads();
            getInvoices();
            setLoader(false);
          } else {
            setLoader(false);
            console.log('FREE_CREDIT', res.error);
          }
        },
      );
    } catch (err) {
      console.log('FREE_CREDIT', err);
    }
  };

  const PurchaseLead = async () => {
    console.log('PURCHASEDATA', purchaseData);
    // getLeads();
    // if (walletBalance.total_balance < parseInt(purchaseData.lead_price)) {
    //   setVisible(false);
    //   Toast.show({
    //     type: 'iPhone',
    //     text1: 'Kan deze lead niet kopen, u heeft niet genoeg credits',
    //     props: {numberLines: 2},
    //   });
    //   return;
    // }
    setLoader(true);
    setVisible(false);
    try {
      const payload = new FormData();
      payload.append('user_id', userID);
      payload.append('lead_id', purchaseData.lead_id);
      payload.append('price_type', purchaseData.price_type);

   
      // console.log('PAYLOAD', typeof(walletBalance.total_balance));
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.PURCHASE_LEAD,
        method: 'POST',
        data: payload,
        headers: { 'Content-Type': 'multipart/form-data' },
      });
         console.log('PAYLOAD', payload);
      if (res.data) {
        console.log('RES Purchase',res.data);
        if (res.data.message == 'Normal lead limit exhaust') {
          setVisible(false);
          Toast.show({
            type: 'iPhone',
            text1:
              'De normale limiet voor het kopen van leads is bereikt. Er staat niet genoeg geld op uw account, als u deze lead toch wilt kopen, Laad uw portemonnee op',
            props: { numberLines: 5 },
            visibilityTime: 3000,
          });
          setVisible(false);
          navigationRef.navigate('Subscription');
          // return;
        } else if (res.data.message == 'Exclusive lead limit exhaust') {
          setVisible(false);
          Toast.show({
            type: 'iPhone',
            text1:
              'De exclusieve limiet voor het kopen van leads is bereikt. Er staat niet genoeg geld op je account als je deze lead toch wilt kopen, laad dan je portemonnee op.',
            props: { numberLines: 5 },
            visibilityTime: 3000,
          });
          setVisible(false);
          navigationRef.navigate('Subscription');
          // return;
        } else if (res.data.message == 'Wallet balace low') {
          Toast.show({
            type: 'iPhone',
            text1: 'Er is onvoldoende geld op uw account. Geld opladen',
            props: { numberLines: 2 },
            visibilityTime: 2000,
          });
          setVisible(false);
          setLoader(false);
          PLATFORM_IOS
            ? navigationRef.navigate('Subscription')
            : navigationRef.navigate('Payments');
          // return;
        } else if (res.data.message == 'Lead is sold out') {
          setVisible(false);
          Toast.show({
            type: 'iPhone',
            text1: 'Deze lead is uitverkocht',
            props: { numberLines: 1 },
            visibilityTime: 3000,
          });
          setVisible(false);
          // navigationRef.navigate('Payments');
          // return;
        } else {
          Toast.show({
            type: 'iPhone',
            text1: 'Succesvol aangekocht.',
          });
          getLeads();
          setVisible(false);
        }
        // setLoader(false);
        // : ToastAndroid.show('Succesvol aangekocht.', ToastAndroid.SHORT);
        setVisible(false);
        setLoader(false);
      }
    } catch (error) {
      console.log('EE Purchase', error);
      Toast.show({
        type: 'iPhone',
        text1: 'Er is iets fout gegaan',
      });
      // setLoader(false);
      setLoader(false);
      // : ToastAndroid.show('Er is iets fout gegaan', ToastAndroid.SHORT);
      setVisible(false);
    }
  };
  const PurchaseModal = ({
    visible,
    setVisible,
    leadPrice,
    currentPlan,
    leadLocation,
    country,
    PurchaseLead,
    leadType,
    leadDesc,
  }: any) => {
    lead_vat = parseFloat(leadPrice) * 0.21;
    const showText =
      currentPlan?.length != 0 && currentPlan.is_expired != 1
        ? currentPlan?.subscription_plan == 'E' ||
          currentPlan?.subscription_plan == 'F'
          ? currentPlan?.allow_subCats
              ?.split(',')
              ?.includes(data?.lead_details?.lead_sub_category_name)
          : true
        : false;
    // console.log(
    //   data?.lead_details?.lead_sub_category_name,
    //   showText,
    //   currentPlan,
    // );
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
            height:
              showText ||
              (leadType == 'direct' &&
                currentPlan?.plan_down_or_not == 'active')
                ? DIMENSIONS.SCREEN_HEIGHT * 0.5
                : DIMENSIONS.SCREEN_HEIGHT * 0.6,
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
          {showText && leadType != 'direct' && (
            <Text
              style={{
                fontWeight: '400',
                fontFamily: FONTS.ROBOTO_BOLD,
                letterSpacing: 0.5,
                lineHeight: 24,
                color: COLORS.INACTIVE,
                textAlign: 'justify',
                fontSize: 16,
                marginBottom: 10,
                marginHorizontal: 20,
              }}
            >
              Met uw abonnement kunt u nog{' '}
              {currentPlan.lead_available == -1
                ? 'Onbeperkt'
                : currentPlan.lead_available}{' '}
              normale leads en {currentPlan.ex_lead_available} exclusieve lead
              en onbeperkt directe of gratis leads kopen
            </Text>
          )}
          {leadType == 'direct' &&
            currentPlan?.plan_down_or_not == 'active' && (
              <Text
                style={{
                  fontWeight: '400',
                  fontFamily: FONTS.ROBOTO_BOLD,
                  letterSpacing: 0.5,
                  lineHeight: 24,
                  color: COLORS.INACTIVE,
                  textAlign: 'justify',
                  fontSize: 16,
                  marginBottom: 10,
                  marginHorizontal: 20,
                }}
              >
                Deze lead is gratis voor u, omdat u een abonnement heeft
                aangeschaft
              </Text>
            )}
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
                  width: '80%',
                  fontSize: 16,
                }}
              >
                {leadDesc} in {leadLocation}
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
                € {leadPrice}
              </Text>
            </View>
            {(country == '1_bl' || country == null) && (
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
                  € {lead_vat.toFixed(2)}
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
                €{' '}
                {country == '1_bl' || country == null
                  ? (parseFloat(leadPrice) + lead_vat).toFixed(2)
                  : leadPrice}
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
                PurchaseLead();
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

  const dialCall = async (phone: string) => {
    try {
      let phoneNumber = `tel:${phone}`;
      // PLATFORM_IOS
      //   ? (phoneNumber = `telprompt:${phone}`)
      //   : (phoneNumber = `tel:${phone}`);
      await Linking.openURL(phoneNumber);
    } catch (error) {
      console.log('DIAL ERRRR', error);
    }
  };

  const handleGeocode = () => {
    axios
      .get('https://maps.googleapis.com/maps/api/geocode/json', {
        params: {
          address:
            data?.lead_details?.house_number +
            ' ' +
            data?.lead_details?.location +
            ', ' +
            data?.lead_details?.city +
            '-' +
            data?.lead_details?.postal_code +
            ', ' +
            data?.lead_details?.country_name,
          key: '',
        },
      })
      .then(response => {
        const { results } = response.data;
        if (results.length > 0) {
          const { lat, lng } = results[0].geometry.location;
          setLatitude(lat);
          setLongitude(lng);
        }
      })
      .catch(error => {
        console.log('Error:', error);
      });
  };

  const openMaps = async () => {
    const mapsUrl = PLATFORM_IOS
      ? `http://maps.apple.com/?ll=${latitude},${longitude}`
      : `geo:${latitude},${longitude}`;
    await Linking.openURL(mapsUrl);
  };

  const freeLeadsAPI = async (lead_id: string, success: any) => {
    let payload = new FormData();
    payload.append('user_id', userID);
    payload.append('key', Config.REACT_APP_API_KEY);
    payload.append('lead_id', lead_id);
    payload.append('social_media', userID);
    payload.append('response', success);
    payload.append('sitename', 'App');
    payload.append('is_shared', 1);
    try {
      const res = await axios({
        url: API.PURCHASE_FREE_LEADS,
        method: 'POST',
        data: payload,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (res) {
        console.log(res.data);
        Toast.show({
          type: 'iPhone',
          text1: 'Succesvol aangekocht.',
        });
        // : ToastAndroid.show('Succesvol aangekocht.', ToastAndroid.SHORT);
        getLeads();
        setVisible(false);
      }
    } catch (error) {
      console.log('EE Purchase', error);
      Toast.show({
        type: 'iPhone',
        text1: 'Er is iets fout gegaan',
      });
      // : ToastAndroid.show('Er is iets fout gegaan', ToastAndroid.SHORT);
      setVisible(false);
    }
  };

  const share = async (lead_id: string) => {
    try {
      const options: ShareOptions = {
        message: 'Word nu lid van Vakmangids',
        url: 'https://vakmangids.com/',
        failOnCancel: true,
      };
      Share.open(options)
        .then(res => {
          console.log(res);
          if (res.success) freeLeadsAPI(lead_id, res.message);
        })
        .catch(err => {
          err && console.log(err);
        });
      // const result = await Share.share({
      //   message:
      //     'React Native | A framework for building native apps using React',
      // });
      // if (result.action === Share.sharedAction) {
      //   console.log('Activity', result);
      //   console.log('Activity', Share.dismissedAction);
      //   console.log('Activity', Share.sharedAction);
      //   if (result.activityType) {
      //     // shared with activity type of result.activityType
      //   } else {
      //     console.log('result', result);
      //     console.log('result', Share.dismissedAction);
      //     console.log('result', Share.sharedAction);
      //     // shared
      //   }
      // } else if (result.action === Share.dismissedAction) {
      //   console.log('cancel', result);
      //   console.log('cancel', Share.dismissedAction);
      //   console.log('cancel', Share.sharedAction);
      //   // dismissed
      // }
    } catch (error: any) {
      console.log(error);
    }
  };
  const segments = data?.lead_details?.lead_main_desc.split(/<\/?b>/g) || [];
  moment.locale('nl');
  return (
    <View key={index}>
      {!opened ? (
        <TouchableOpacity
          onPress={() => {
            setOpened(!opened);
          }}
          activeOpacity={0.9}
          style={[
            styles.container,
            styles.elevation,
            {
              flex: 1,
              marginVertical: 10,
              paddingTop: 20,
              paddingBottom: 0,
              // height: DIMENSIONS.SCREEN_WIDTH * 0.85,
              // overflow: 'hidden',
              backgroundColor: myLeads
                ? COLORS.LIGHT_BLUE
                : parseInt(data?.lead_details?.limit) == 0
                ? '#EDEDED'
                : COLORS.WHITE,
            },
          ]}
        >
          <View style={[styles.timeRow, { width: '100%' }]}>
            <View style={[styles.timeRowInner, { width: '30%' }]}>
              <HomeCalender />
              <Text
                style={{
                  color: COLORS.BLACK,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontSize: 12,
                  fontWeight: 'bold',
                  marginLeft: 5,
                }}
              >
                {/* {data?.lead_details?.lead_sub_category_name}{' '} */}
                {moment(data?.created_at?.split('T')[0]).format('L')}
                {/* {' ' + data.id} */}
              </Text>
            </View>
            {/* <View style={[styles.timeRow, {width: '30%'}]}></View> */}
            <View style={[styles.timeRowInner, {}]}>
              <Clock />
              <Text
                style={{
                  color: COLORS.LIGHT_BLACK,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontSize: 12,
                  fontWeight: '500',
                  marginLeft: 5,
                }}
              >
                {data?.lead_details?.execution_date}
              </Text>
            </View>
          </View>
          <View>
            <Text
              style={{
                color: COLORS.BLACK,
                fontFamily: FONTS.ROBOTO_LIGHT,
                fontSize: 16,
                fontWeight: '400',
                marginTop: 10,
                textAlign: 'left',
                marginHorizontal: 10,
                lineHeight: 24,
              }}
            >
              Aanvraag voor {data.lead_details?.project_type} in{' '}
              {data.lead_details?.city}
            </Text>
            <HorizontalLine mV={15} height={1.5} />
            <Text
              style={{
                color: COLORS.INACTIVE,
                fontFamily: FONTS.ROBOTO_REGULAR,
                fontSize: 14,
                fontWeight: '300',
                // textAlign: 'left',
                marginHorizontal: 10,
                lineHeight: 22,
                // height: opened ? 'auto' : '40%',
              }}
            >
              {segments?.map((text: any, index: number) => {
                if (index % 2 === 1) {
                  // Not a bold section, just return the text
                  return <BoldText key={index}>{text}</BoldText>;
                } else {
                  return text;
                  // Bold section, wrap in <BoldText>
                }
              })}
            </Text>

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
              <TouchableOpacity
                onPress={() => {
                  setOpened(!opened);
                }}
                activeOpacity={0.9}
                style={[
                  styles.timeRowInner,
                  {
                    // width: '50%',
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
              </TouchableOpacity>
              <View style={[styles.timeRowInner, { width: '30%' }]}>
                <Sold />
                <Text
                  style={{
                    color: COLORS.LIGHT_BLACK,
                    fontFamily: FONTS.ROBOTO_BOLD,
                    fontSize: 12,
                    fontWeight: '500',
                    marginLeft: 5,
                    width: '80%',
                  }}
                >
                  {parseInt(data?.lead_details?.limit) == 0
                    ? data?.my_leads[0]?.user_id == userID
                      ? 'Lead gekocht'
                      : 'Deze Lead is Uitverkocht'
                    : data.totalSale +
                      '/ 3' +
                      // data?.lead_details?.limit +
                      ' verkocht'}
                </Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={() => {
            setOpened(!opened);
          }}
          activeOpacity={0.9}
          style={[
            styles.container,
            styles.elevation,
            {
              flex: 1,
              marginVertical: 10,
              paddingTop: 20,

              overflow: 'hidden',
              backgroundColor: myLeads
                ? COLORS.LIGHT_BLUE
                : parseInt(data?.lead_details?.limit) == 0
                ? '#EDEDED'
                : '#EFF4FB',
            },
          ]}
        >
          <View style={{}}>
            <View style={[styles.timeRow, { width: '100%' }]}>
              <View style={[styles.timeRowInner, { width: '30%' }]}>
                <HomeCalender />
                <Text
                  style={{
                    color: COLORS.BLACK,
                    fontFamily: FONTS.ROBOTO_BOLD,
                    fontSize: 12,
                    fontWeight: 'bold',
                    marginLeft: 5,
                  }}
                >
                  {moment(data?.created_at?.split('T')[0]).format('L')}
                </Text>
              </View>

              <View style={[styles.timeRowInner, {}]}>
                <Clock />
                <Text
                  style={{
                    color: COLORS.LIGHT_BLACK,
                    fontFamily: FONTS.ROBOTO_BOLD,
                    fontSize: 12,
                    fontWeight: '500',
                    marginLeft: 5,
                  }}
                >
                  {data?.lead_details?.execution_date}
                </Text>
              </View>
            </View>
            <View>
              <Text
                style={{
                  color: COLORS.BLACK,
                  fontFamily: FONTS.ROBOTO_LIGHT,
                  fontSize: 16,
                  fontWeight: '400',
                  marginTop: 10,
                  textAlign: 'left',
                  marginHorizontal: 10,
                  lineHeight: 24,
                }}
              >
                Aanvraag voor {data.lead_details?.project_type} in{' '}
                {data.lead_details?.city}
              </Text>
              <HorizontalLine mV={15} height={1.5} />
              <Text style={styles.leadDetails}>
                {segments.map((text: any, index: number) => {
                  if (index % 2 === 1) {
                    // Not a bold section, just return the text
                    return <BoldText key={index}>{text}</BoldText>;
                  } else {
                    return text;
                    // Bold section, wrap in <BoldText>
                  }
                })}
              </Text>
              <Text style={styles.leadDetails} />
              <Text style={[styles.leadDetails, { fontWeight: '600' }]}>
                Uitvoeringsdatum:{' '}
                <Text style={styles.leadDetails2}>
                  {data?.lead_details?.execution_date}
                </Text>
              </Text>
              <View style={{ height: 5 }} />
              <Text style={[styles.leadDetails, { fontWeight: '600' }]}>
                Beschrijving opdracht:{' '}
                <Text style={styles.leadDetails2}>
                  {data?.lead_details?.job_description}
                </Text>
              </Text>

              <View
                style={[
                  styles.timeRow,
                  {
                    width: '100%',
                    marginVertical: 10,
                    // paddingBottom: 10,
                    // paddingTop: 0,
                  },
                ]}
              >
                <TouchableOpacity
                  onPress={() => {
                    setOpened(!opened);
                  }}
                  activeOpacity={0.9}
                  style={[
                    styles.timeRowInner,
                    {
                      // width: '45%',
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
                    Extra info sluiten
                  </Text>
                </TouchableOpacity>
                <View style={[styles.timeRowInner, { width: '30%' }]}>
                  <Sold />
                  <Text
                    style={{
                      color: COLORS.LIGHT_BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontSize: 12,
                      fontWeight: '500',
                      marginLeft: 5,
                      width: '80%',
                    }}
                  >
                    {parseInt(data?.lead_details?.limit) == 0
                      ? data?.my_leads[0]?.user_id == userID
                        ? 'Lead gekocht'
                        : 'Deze Lead is Uitverkocht'
                      : data.totalSale +
                        '/ 3' +
                        // data?.lead_details?.limit +
                        ' verkocht'}
                  </Text>
                </View>
              </View>
            </View>
            <View
              style={{
                width: '95%',
                alignSelf: 'center',
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                marginVertical: 5,
                padding: 5,
                // borderRadius: 10,
                // borderColor: COLORS.INACTIVE,
                borderWidth: 1,
                marginBottom:
                  myLeads || parseInt(data?.lead_details?.limit) == 0 ? 20 : 0,
              }}
            >
              {myLeads ? (
                <View
                  style={{
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingVertical: 5,
                  }}
                >
                  <TouchableOpacity
                    style={{
                      flexDirection: 'row',
                      width: DIMENSIONS.SCREEN_WIDTH * 0.7,
                      alignSelf: 'center',
                      alignItems: 'center',
                      // justifyContent: 'center',
                      marginVertical: 5,
                    }}
                  >
                    <View style={{ alignSelf: 'flex-start' }}>
                      <PersonalDetails color={COLORS.INACTIVE} />
                    </View>
                    <Text style={styles.hiddenText}>
                      {data?.lead_details?.first_name +
                        ' ' +
                        data?.lead_details?.last_name}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() =>
                      Linking.openURL(`mailto:${data?.lead_details?.email}`)
                    }
                    style={{
                      flexDirection: 'row',
                      width: DIMENSIONS.SCREEN_WIDTH * 0.7,
                      alignSelf: 'center',
                      alignItems: 'center',
                      // justifyContent: 'center',
                      marginVertical: 5,
                    }}
                  >
                    <View style={{ alignSelf: 'flex-start' }}>
                      <Message />
                    </View>
                    <Text style={[styles.hiddenText, { marginLeft: 8 }]}>
                      {data?.lead_details?.email}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => dialCall(data?.lead_details?.telephone)}
                    style={{
                      flexDirection: 'row',
                      width: DIMENSIONS.SCREEN_WIDTH * 0.7,
                      alignSelf: 'center',
                      alignItems: 'center',
                      // justifyContent: 'center',
                      marginVertical: 5,
                    }}
                  >
                    <View style={{ alignSelf: 'flex-start' }}>
                      <Phone />
                    </View>
                    <Text style={styles.hiddenText}>
                      {data?.lead_details?.telephone}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={openMaps}
                    style={{
                      flexDirection: 'row',
                      width: DIMENSIONS.SCREEN_WIDTH * 0.7,
                      alignSelf: 'center',
                      alignItems: 'center',
                      // justifyContent: 'center',
                      marginVertical: 5,
                    }}
                  >
                    <View style={{ alignSelf: 'flex-start' }}>
                      <LocationPin />
                    </View>
                    <Text style={styles.hiddenText}>
                      {data?.lead_details?.house_number +
                        ' ' +
                        data?.lead_details?.location +
                        ', ' +
                        data?.lead_details?.country_name}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={openMaps}
                    style={{
                      flexDirection: 'row',
                      width: DIMENSIONS.SCREEN_WIDTH * 0.7,
                      alignSelf: 'center',
                      alignItems: 'center',
                      // justifyContent: 'center',
                      marginVertical: 5,
                    }}
                  >
                    <View style={{ alignSelf: 'flex-start' }}>
                      <MailBox />
                    </View>
                    <Text style={styles.hiddenText}>
                      {data?.lead_details?.city +
                        '-' +
                        data?.lead_details?.postal_code}
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '50%',
                    paddingVertical: 5,
                  }}
                >
                  <TouchableOpacity
                    disabled={parseInt(data?.lead_details?.limit) == 0}
                    onPress={() => {
                      Toast.show({
                        text1: 'Koop deze lead om details te krijgen',
                        type: 'iPhone',
                      });
                    }}
                  >
                    <PersonalDetails color={COLORS.INACTIVE} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    disabled={parseInt(data?.lead_details?.limit) == 0}
                    onPress={() => {
                      Toast.show({
                        text1: 'Koop deze lead om details te krijgen',
                        type: 'iPhone',
                      });
                    }}
                  >
                    <Message />
                  </TouchableOpacity>
                  <TouchableOpacity
                    disabled={parseInt(data?.lead_details?.limit) == 0}
                    onPress={() => {
                      Toast.show({
                        text1: 'Koop deze lead om details te krijgen',
                        type: 'iPhone',
                      });
                    }}
                  >
                    <Phone />
                  </TouchableOpacity>
                  <TouchableOpacity
                    disabled={parseInt(data?.lead_details?.limit) == 0}
                    onPress={() => {
                      Toast.show({
                        text1: 'Koop deze lead om details te krijgen',
                        type: 'iPhone',
                      });
                    }}
                  >
                    <LocationPin />
                  </TouchableOpacity>
                  <TouchableOpacity
                    disabled={parseInt(data?.lead_details?.limit) == 0}
                    style={{ marginTop: -5 }}
                    onPress={() => {
                      Toast.show({
                        text1: 'Koop deze lead om details te krijgen',
                        type: 'iPhone',
                      });
                    }}
                  >
                    <MailBox />
                  </TouchableOpacity>
                </View>
              )}
            </View>
            {!myLeads && parseInt(data?.lead_details?.limit) != 0 ? (
              <View style={{ marginBottom: 15 }}>
                <View
                  style={[styles.timeRow, { width: '100%', marginVertical: 5 }]}
                >
                  <Button
                    bgColor={COLORS.DARK_BLUE}
                    onPress={() => {
                      if (accountEnabled) {
                        if (
                          data?.lead_discount &&
                          data?.lead_discount[0]?.discount_price
                        ) {
                          setVisible(true);
                          setLeadPrice(data?.lead_discount[0]?.discount_price);
                          setLeadLocation(data?.lead_details?.city);
                          setLeadDesc(data?.lead_details?.project_type);
                          setPurchaseData({
                            lead_id: data.id,
                            price_type: 'discount',
                            lead_price: data?.lead_discount[0]?.discount_price,
                          });
                          setLeadType(data?.lead_type);
                        } else {
                          setVisible(true);
                          setLeadPrice(data?.lead_details?.normal_price);
                          setLeadLocation(data?.lead_details?.city);
                          setLeadDesc(data?.lead_details?.project_type);
                          setPurchaseData({
                            lead_id: data.id,
                            price_type: 'normal',
                            lead_price: data?.lead_details?.normal_price,
                          });
                          setLeadType(data?.lead_type);
                        }
                      } else setOpenEnableModal(true);
                    }}
                    text="Aanvraag Kopen"
                    bR={30}
                    pV={12}
                    pH={15}
                    textColor={COLORS.WHITE}
                    w={DIMENSIONS.SCREEN_WIDTH * 0.35}
                  />
                  <View style={[{ width: '40%' }]}>
                    <Text
                      style={{
                        color: data?.lead_discount[0]?.discount_price
                          ? 'red'
                          : COLORS.LIGHT_BLACK,
                        fontFamily: FONTS.ROBOTO_BOLD,
                        fontSize: 12,
                        fontWeight: '500',
                        textDecorationLine: data?.lead_discount[0]
                          ?.discount_price
                          ? 'line-through'
                          : 'none',
                      }}
                    >
                      Normale prijs: €{data?.lead_details?.normal_price}
                    </Text>
                    {data?.lead_discount[0]?.discount_price && (
                      // data?.lead_discount[0]?.is_free != 1 && (
                      <Text
                        style={{
                          color: COLORS.LIGHT_BLACK,
                          fontFamily: FONTS.ROBOTO_BOLD,
                          fontSize: 12,
                          fontWeight: '500',
                          marginTop: 5,
                        }}
                      >
                        Normale prijs: €{data?.lead_discount[0]?.discount_price}
                      </Text>
                    )}
                  </View>
                </View>
                <View
                  style={[styles.timeRow, { width: '100%', marginBottom: 15 }]}
                >
                  <Button
                    bgColor={
                      data?.lead_details?.limit != 3
                        ? '#E3E3E3'
                        : COLORS.SKY_BLUE
                    }
                    disabled={data?.lead_details?.limit != 3}
                    onPress={() => {
                      if (accountEnabled) {
                        if (
                          data?.lead_discount &&
                          data?.lead_discount[0]?.ex_discount_price
                        ) {
                          setVisible(true);
                          setLeadPrice(
                            data?.lead_discount[0]?.ex_discount_price,
                          );
                          setLeadLocation(data?.lead_details?.city);
                          setLeadDesc(data?.lead_details?.project_type);
                          setPurchaseData({
                            lead_id: data.id,
                            price_type: 'exclusive_discount',
                            lead_price:
                              data?.lead_discount[0]?.ex_discount_price,
                          });
                        } else {
                          setVisible(true);
                          setLeadPrice(data?.lead_details?.exclusive_price);
                          setLeadLocation(data?.lead_details?.city);
                          setLeadDesc(data?.lead_details?.project_type);
                          setPurchaseData({
                            lead_id: data.id,
                            price_type: 'exclusive',
                            lead_price: data?.lead_details?.exclusive_price,
                          });
                        }
                      } else setOpenEnableModal(true);
                    }}
                    text="Exclusief Aankopen"
                    bR={30}
                    pV={12}
                    pH={15}
                    textColor={COLORS.BLACK}
                    textStyle={{
                      fontWeight: '700',
                      fontFamily: FONTS.ROBOTO_BOLD,
                      color: COLORS.BLACK,
                    }}
                    w={'half'}
                  />
                  <View style={[{ width: '40%' }]}>
                    <Text
                      style={{
                        color: data?.lead_discount[0]?.discount_price
                          ? 'red'
                          : COLORS.LIGHT_BLACK,
                        fontFamily: FONTS.ROBOTO_BOLD,
                        fontSize: 12,
                        fontWeight: '500',
                        textDecorationLine: data?.lead_discount[0]
                          ?.ex_discount_price
                          ? 'line-through'
                          : 'none',
                      }}
                    >
                      Exclusieve prijs: €{data?.lead_details?.exclusive_price}
                    </Text>
                    {data?.lead_discount[0]?.ex_discount_price && (
                      <Text
                        style={{
                          color: COLORS.LIGHT_BLACK,
                          fontFamily: FONTS.ROBOTO_BOLD,
                          fontSize: 12,
                          fontWeight: '500',
                          marginTop: 5,
                        }}
                      >
                        Exclusieve prijs: €
                        {data?.lead_discount[0]?.ex_discount_price}
                      </Text>
                    )}
                  </View>
                </View>
                {data?.lead_discount[0]?.is_free == 1 && (
                  <Button
                    bgColor={'#B0DAF9'}
                    onPress={() => share(data.id)}
                    text="Deel om deze lead gratis te krijgen"
                    bR={30}
                    pV={15}
                    pH={15}
                    textColor={COLORS.BLACK}
                    textStyle={{
                      fontWeight: '700',
                      fontFamily: FONTS.ROBOTO_BOLD,
                      color: COLORS.BLACK,
                    }}
                    w={DIMENSIONS.SCREEN_WIDTH * 0.78}
                  />
                )}
              </View>
            ) : (
              <>
                <View
                  style={[
                    styles.timeRow,
                    { width: '100%', marginVertical: 5, marginBottom: 15 },
                  ]}
                >
                  <Text
                    style={{
                      color: COLORS.LIGHT_BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontSize: 12,
                      fontWeight: '500',
                    }}
                  >
                    Normale prijs: €{data?.lead_details?.normal_price}
                  </Text>
                  <Text
                    style={{
                      color: COLORS.LIGHT_BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontSize: 12,
                      fontWeight: '500',
                    }}
                  >
                    Exclusieve prijs: €{data?.lead_details?.exclusive_price}
                  </Text>
                </View>
              </>
            )}
          </View>
        </TouchableOpacity>
      )}
      <ActivityLoader visible={loader} />
      {visible && (
        <PurchaseModal
          visible={visible}
          setVisible={setVisible}
          leadPrice={leadPrice}
          currentPlan={currentPlan}
          leadLocation={leadLocation}
          country={country}
          PurchaseLead={PurchaseLead}
          leadType={leadType}
          leadDesc={leadDesc}
        />
      )}
      <EnableNowModal
        openEnableModal={openEnableModal}
        setOpenEnableModal={setOpenEnableModal}
      />
    </View>
  );
};

const styles = StyleSheet.create({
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
  hiddenText: {
    color: COLORS.BLACK,
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 14,
    lineHeight: 16,
    letterSpacing: 0.5,
    fontWeight: '600',
    marginLeft: 10,
    textAlign: 'left',
    width: '90%',
  },
  leadDetails: {
    color: COLORS.INACTIVE,
    fontFamily: FONTS.ROBOTO_REGULAR,
    fontSize: 14,
    fontWeight: '300',
    // textAlign: 'left',
    marginHorizontal: 10,
    lineHeight: 22,
  },
  leadDetails2: {
    color: COLORS.BLACK,
    fontFamily: FONTS.ROBOTO_REGULAR,
    fontSize: 14,
    fontWeight: '300',
    // textAlign: 'left',
    marginHorizontal: 10,
    lineHeight: 22,
  },
});

export default memo(Service);
