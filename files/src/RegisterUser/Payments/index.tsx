import React, {useState, useEffect, useRef} from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Linking,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  SafeAreaView,
  TouchableOpacity,
  View,
  RefreshControl,
} from 'react-native';
// import {SafeAreaView} from 'react-native-safe-area-context';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import Header from '../../../components/Header';
import {TotalPayments} from '../../../assets/svgs/TotalPayments';
import {Credits} from '../../../assets/svgs/Credits';
import Button from '../../../components/Button';
import {API} from '../../../api/api';
import RequestAPI from '../../../api/RequestAPI';
import {useDispatch, useSelector} from 'react-redux';
import {addmoney, setWalletBalance} from '../../../redux/actions';
import {WebView} from 'react-native-webview';
import axios from 'axios';
import Config from 'react-native-config';
import {useNavigation} from '@react-navigation/native';
import {PLATFORM_IOS} from '../../../constants/DIMENSIONS';
import Toast from 'react-native-toast-message';
import EnableNowModal from '../../../components/EnableNowModal';
import {BackButton} from '../../../assets/svgs/BackButton';

let Payments = ({navigation}: any) => {
  const [selected, setSelected] = useState(0);
  const [freeCredit, setCredit] = useState<[]>([]);
  const [modelVisible, setModelVisible] = useState(false);
  const [loader, setLoader] = useState(false);
  const [openEnableModal, setOpenEnableModal] = useState(false);
  const [html, setHtml] = useState('');
  const [money, setMoney] = useState(50);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [visible, setVisible] = useState(false);
  const [leadPrice, setLeadPrice] = useState('');
  const [PurchaseOpen, setPurchaseOpen] = useState(false);

  const dispatch = useDispatch();

  const {userID, walletBalance, accountEnabled, currentPlan, country} =
    useSelector((state: any) => state);

  const handleRefresh = () => {
    setRefresh(true);
    getWalletBalance(userID);
  };
  useEffect(() => {
    getWalletBalance(userID);
  }, []);
  const getWalletBalance = async (user_id: number) => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      RequestAPI.getRequest(
        `${API.GET_WALLET_BALANCE}?user_id=${user_id}`,
        '',
        {},
        {},
        (res: any) => {
          setRefresh(false);
          if (!res.error) {
            dispatch(setWalletBalance(res.data));
            console.log('---------------', res.data);
          } else {
            console.log('FREE_CREDIT', res.error);
          }
        },
      );
    } catch (err) {
      setRefresh(false);
      console.log('FREE_CREDIT', err);
    }
  };

  const amt = [
    {
      id: 1,
      value: 50,
    },
    {
      id: 2,
      value: 100,
    },
    {
      id: 3,
      value: 150,
    },
    {
      id: 4,
      value: 300,
    },
  ];

  const handleMolliePayment = async () => {
    try {
      setLoader(true);
      // axios.defaults.params = {
      //   key: Config.REACT_APP_API_KEY,
      // };
      let payload = new FormData();
      payload.append('key', Config.REACT_APP_API_KEY);
      payload.append('user_id', userID);
      // console.log('user_id for this User:---------', userID);
      payload.append('package_price', money);
      // console.log("---------------------------", money)
      const res = await axios({
        url: API.ADD_MONEY,
        data: payload,
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      // console.log( res.data)
      // setHtml(res.data);
      // setModelVisible(true);
      if (res.data) {
        Linking.openURL(res.data);
      }
      setLoader(false);
    } catch (error) {
      setLoader(false);
      console.log('DATA EE', error);
      // ToastAndroid.show('ERROR', ToastAndroid.SHORT);
    }
  };

  useEffect(() => {
    Linking.addEventListener('url', handleDeepLink);
  }, [Linking]);
  const handleDeepLink = async ({url}: any) => {
    console.warn('DYANIMC================', url);
    if (url) {
      // if (url.includes('message=subscription_successfull')) {
      // https://leads.vakmangids.com?message=subscription_successfull
      getWalletBalance(userID);
    }
  };

  const handleNavigationStateChange = async event => {
    const url = event.url;
    if (url.includes('payment-success')) {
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
              setModelVisible(!modelVisible);
              Toast.show({type: 'iPhone', text1: 'Betaling Succesvol'});
              // : ToastAndroid.show('Betaling Succesvol', ToastAndroid.SHORT);
            } else {
              console.log('FREE_CREDIT', res.error);
            }
          },
        );
      } catch (err) {
        console.log('FREE_CREDIT', err);
      }
    }
  };

  const ModelForPayment = () => {
    return (
      <Modal
        visible={modelVisible}
        onRequestClose={() => setModelVisible(!modelVisible)}>
        <SafeAreaView style={{flex: 1}}>
          <View
            style={{
              backgroundColor: COLORS.LIGHT_BLUE,
              height: DIMENSIONS.SCREEN_WIDTH * 0.15,
              flexDirection: 'row',
              justifyContent: 'space-between',
              paddingHorizontal: 20,
              paddingVertical: PLATFORM_IOS ? 0 : 10,
              alignItems: 'center',
            }}>
            <TouchableOpacity
              style={{width: DIMENSIONS.SCREEN_WIDTH * 0.1}}
              onPress={() => setModelVisible(false)}>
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
              }}>
              Betaling
            </Text>
            <View
              style={{
                width: DIMENSIONS.SCREEN_WIDTH * 0.1,
              }}
            />
          </View>
          <View style={{height: '100%', width: '100%'}}>
            <WebView
              source={{uri: html}}
              onNavigationStateChange={handleNavigationStateChange}
            />
          </View>
        </SafeAreaView>
      </Modal>
    );
  };
  const WALLETOPEN = () => {
    accountEnabled ? handleMolliePayment() : setOpenEnableModal(true);
  };
  const SubsPurchaseModal = ({
    visible,
    setVisible,
    leadPrice,
    leadLocation,
    country,
    setPurchaseOpen,
  }: any) => {
    const lead_vat = parseFloat(leadPrice) * 0.21;
    return (
      <Modal
        visible={visible}
        onRequestClose={() => setVisible(false)}
        transparent={true}
        animationType="slide">
        <TouchableOpacity
          onPress={() => setVisible(!visible)}
          style={{
            // flex: 1,
            height: DIMENSIONS.SCREEN_HEIGHT * 0.65,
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
          }}>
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
            }}>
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
              }}>
              <Text
                style={{
                  fontWeight: '400',
                  fontFamily: FONTS.ROBOTO_BOLD,
                  letterSpacing: 0.5,
                  lineHeight: 18.5,
                  color: COLORS.BLACK,
                  // textAlign: 'center',
                  fontSize: 16,
                }}>
                Hoeveelheid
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
                }}>
                € {leadPrice}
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
                }}>
                <Text
                  style={{
                    fontWeight: '400',
                    fontFamily: FONTS.ROBOTO_BOLD,
                    letterSpacing: 0.5,
                    lineHeight: 18.5,
                    color: COLORS.BLACK,
                    // textAlign: 'center',
                    fontSize: 16,
                  }}>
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
                  }}>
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
              }}>
              <Text
                style={{
                  fontWeight: '400',
                  fontFamily: FONTS.ROBOTO_BOLD,
                  letterSpacing: 0.5,
                  lineHeight: 18.5,
                  color: COLORS.BLACK,
                  // textAlign: 'center',
                  fontSize: 16,
                }}>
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
                }}>
                € {' ' + (parseFloat(leadPrice) + lead_vat).toFixed(2)}
                {/* €{' '}
                {country == '1_bl' || country == null
                  ? (parseFloat(leadPrice) + lead_vat).toFixed(2)
                  : leadPrice} */}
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
            }}>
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
                WALLETOPEN()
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
  return (
    <>
      <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
        <Header
          headerName="Betalingen"
          showRightButton={true}
          onPress={() => navigation.navigate('PaymentFAQ')}
        />
        <ScrollView
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refresh}
              colors={[COLORS.DARK_BLUE]}
              onRefresh={handleRefresh}
            />
          }>
          <View style={{marginVertical: 10, marginHorizontal: 20}}>
            <Text style={[styles.bigText, {fontWeight: 'bold'}]}>
              Mijn portefeuille
            </Text>
            <View style={styles.row}>
              <Credits />
              <Text style={styles.boldText}>Totaal huidige credits : </Text>
              <Text style={styles.text}>
                € {walletBalance ? walletBalance.total_balance : 0}
              </Text>
            </View>
            <View style={styles.row}>
              <TotalPayments />
              <Text style={styles.boldText}>
                Totaal bedrag van terugbetalingen :{' '}
              </Text>
              <Text style={styles.text}>
                € {walletBalance ? walletBalance.total_refund : 0}
              </Text>
            </View>
            <Image
              source={require('../../../assets/images/PaymentOptions.png')}
              resizeMode="contain"
              style={{
                // margin: 10,
                width: DIMENSIONS.SCREEN_WIDTH,
                alignSelf: 'center',
              }}
            />
            {/* <Text style={[styles.text2, {textDecorationLine: 'underline'}]}>
              Kies zelf het bedrag dat u wilt opladen
            </Text> */}
            {/* <View style={{marginVertical: 5}} /> */}
            <Text style={styles.bigText2}>Voeg krediet toe</Text>
          </View>
          <View
            style={{
              width: DIMENSIONS.SCREEN_WIDTH * 0.9,
              alignSelf: 'center',
              borderRadius: 30,
              borderColor: COLORS.DARK_BLUE,
              borderWidth: 1,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              overflow: 'hidden',
            }}>
            {amt.map((item, index) => {
              return (
                <TouchableOpacity
                  onPress={() => {
                    setSelected(index);
                    setMoney(item.value);
                  }}
                  key={item.id}
                  style={{
                    backgroundColor:
                      selected == index ? COLORS.DARK_BLUE : COLORS.WHITE,
                    flexDirection: 'row',
                    justifyContent: 'space-around',
                    alignItems: 'center',
                    padding: 10,
                    paddingVertical: 15,
                    width: '25%',
                    borderRightWidth: item.id == 4 ? 0 : 1,
                    borderColor: COLORS.DARK_BLUE,
                  }}>
                  {selected == index && (
                    <Image
                      source={require('../../../assets/images/iconTick.png')}
                    />
                  )}
                  <Text
                    style={{
                      color: selected == index ? '#E8DEF8' : COLORS.DARK_BLUE,
                      fontFamily: FONTS.ROBOTO_BLACK,
                      fontSize: 13,
                      fontWeight: '400',
                    }}>
                    {'€ '}
                    {item.value}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Button
              bgColor={COLORS.DARK_BLUE}
              text={'Toevoegen'}
              onPress={() => {
                setVisible(true);
              }}
              textColor={COLORS.WHITE}
              textSize={15}
              w={DIMENSIONS.SCREEN_WIDTH * 0.35}
              bR={30}
              pH={20}
              pV={15}
              mH={20}
              mV={25}
              alignSelf={'flex-start'}
            />
            {loader && (
              <ActivityIndicator color={COLORS.DARK_BLUE} size={'small'} />
            )}
          </View>
          {currentPlan.length == 0 && (
            <View
              style={{
                width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                alignItems: 'center',
                justifyContent: 'center',
                padding: 5,
                paddingVertical: 10,
                backgroundColor: 'rgba(176, 218, 249, 0.3)',
                alignSelf: 'center',
                borderRadius: 20,
              }}>
              <Text
                style={[
                  styles.text,
                  {letterSpacing: 0.5, fontSize: 14, textAlign: 'center'},
                ]}>
                Wilt u op een goedkopere manier leads aankopen?{'\n'} Bespaar
                geld met een voordelig abonnement (maandelijks opzegbaar)
              </Text>

              <Button
                bgColor={'rgba(92, 175, 236, 0.8)'}
                onPress={() => navigation.navigate('Subscription')}
                text="Ja, toon me meer info"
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
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
      <ModelForPayment />
      <EnableNowModal
        openEnableModal={openEnableModal}
        setOpenEnableModal={setOpenEnableModal}
      />
      {visible && (
        <SubsPurchaseModal
          visible={visible}
          setVisible={setVisible}
          leadPrice={money}
          currentPlan={currentPlan}
          country={country}
          setPurchaseOpen={setPurchaseOpen}
        />
      )}
    </>
  );
};

export default Payments;

const styles = StyleSheet.create({
  bigText: {
    fontFamily: FONTS.ROBOTO_MEDIUM,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
    lineHeight: 24,
    marginVertical: 10,
    color: COLORS.BLACK,
  },
  bigText2: {
    fontFamily: FONTS.ROBOTO_MEDIUM,
    fontSize: 16,
    fontWeight: '400',
    letterSpacing: 0.1,
    lineHeight: 24,
    margin: 10,
    color: COLORS.BLACK,
  },
  row: {width: '100%', flexDirection: 'row', alignItems: 'center'},
  boldText: {
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.1,
    lineHeight: 24,
    margin: 5,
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
  text2: {
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 14,
    fontWeight: '400',
    letterSpacing: 0.1,
    lineHeight: 24,
    margin: 5,
    color: COLORS.INACTIVE,
  },
});
