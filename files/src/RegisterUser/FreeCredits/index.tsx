import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ToastAndroid,
  Image,
  ScrollView,
  // Share,
} from 'react-native';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants/index';
import {HomeCalender} from '../../../assets/svgs/HomeCalender';
import {InvoiceIcon} from '../../../assets/svgs/InvoiceIcon';
import {Info} from '../../../assets/svgs/Info';
import ActivityLoader from '../../../components/ActivityLoader';
import moment from 'moment';
import {InvoicePrice} from '../../../assets/svgs/InvoicePrice';
import {SafeAreaView} from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import HorizontalLine from '../../../components/HorizontalLine';
import axios from 'axios';
import Config from 'react-native-config';
import {API} from '../../../api/api';
import {useDispatch, useSelector} from 'react-redux';
import {setFreeCredits} from '../../../redux/actions';
import Share from 'react-native-share';
import {PLATFORM_IOS} from '../../../constants/DIMENSIONS';
import {Toast} from 'react-native-toast-message/lib/src/Toast';

const FreeCredits = ({navigation}: any) => {
  const [userLink, setUserLink] = useState('');
  const dispatch = useDispatch();
  const {freeCredits, userID} = useSelector((state: any) => state);

  useEffect(() => {
  !PLATFORM_IOS&&  getFreeCreditsAPI();
  }, []);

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
        setUserLink(res.data?.share_link);
        dispatch(setFreeCredits(res.data?.users));
      }
    } catch (error) {
      dispatch(setFreeCredits([]));
      console.log('Free CREDITS Er', error);
    }
  };

  const share = async () => {
    try {
      const options = {
        message: 'Word nu lid van Vakmangids',
        url: userLink,
      };
      Share.open(options)
        .then(res => {
          if (res.success) {
          Toast.show({type: 'iPhone', text1: 'Succesvol gedeeld'})
          }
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

  return (
    <SafeAreaView style={{backgroundColor: COLORS.WHITE, flex: 1}}>
      <Header
        headerName="Ontvang Gratis Credits"
        showRightButton={false}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{paddingVertical: 10}}>
        <Text style={[styles.boldText2, {fontWeight: 'bold'}]}>
          Hoe kan ik gratis credits krijgen?
        </Text>
        <HorizontalLine mV={10} width={DIMENSIONS.SCREEN_WIDTH * 0.9} />
        <Text style={styles.text2}>
          Kopieer de link hieronder en stuur deze door per mail, sms, Whatsapp,
          Messenger, ... naar een collega. Wanneer deze collega zich inschrijft
          bij Vakmangids krijg jij € 10 gratis credits.
        </Text>
        <Text style={styles.boldText3}>
          Wat is het voordeel voor degene die zich inschrijft via jouw link?
        </Text>
        <Text style={[styles.text2, {marginVertical: 0}]}>
          Door te klikken op jouw link en zich zo in te schrijven i.p.v.
          zichzelf rechtstreeks op onze website in te schrijven, krijgen ze zelf
          € 25 welkomstbonus i.p.v. € 15.
        </Text>
        <Text style={[styles.text2, {marginVertical: 0}]}>
          Win-win voor jullie beiden dus. Je kan zoveel personen uitnodigen als
          je zelf wilt.
        </Text>
        <Text style={[styles.text2, {marginVertical: 0}]}>
          Wanneer hun account actief staat, zie je dat hieronder in het
          overzicht. Dan verschijnt deze in het groen en ontvang jij je gratis
          credits.
        </Text>
        <Text style={[styles.text2]}>{userLink}</Text>
        <TouchableOpacity
          onPress={share}
          style={{
            width: '30%',
            alignSelf: 'center',
            borderRadius: 5,
            borderWidth: 1,
            padding: 5,
            borderColor: COLORS.INACTIVE,
            paddingHorizontal: 10,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <Image source={require('../../../assets/images/IconShare.png')} />
          <Text
            style={{
              fontFamily: FONTS.ROBOTO_BOLD,
              fontSize: 14,
              color: '#79747E',
              fontWeight: '500',
              lineHeight: 20,
              letterSpacing: 0.1,
            }}>
            Copy Link
          </Text>
        </TouchableOpacity>
        {freeCredits.map((item: any, index: number) => (
          <View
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
              <Text style={styles.boldText4}>NUMMER :</Text>
              <Text style={styles.text4}>{index + 1}</Text>
            </View>
            <View style={styles.row}>
              <HomeCalender />
              <Text style={styles.boldText}>NAAM :</Text>
              <Text style={styles.text4}>{item.user_name}</Text>
            </View>
            <View style={styles.row}>
              <InvoicePrice />
              <Text style={styles.boldText4}>EMAIL : </Text>
              <Text style={styles.text4}>{item.user_email}</Text>
            </View>
            <View style={styles.row}>
              <InvoicePrice />
              <Text style={styles.boldText4}>STATUS : </Text>
              <Text style={styles.text4}>{item.status}</Text>
            </View>
            <View style={styles.row}>
              <InvoicePrice />
              <Text style={styles.boldText4}>ONTAVANGEN CREDITS : </Text>
              <Text style={styles.text4}>
                {/* {'€'} */}
                {item.received_credits}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
      {/* <ActivityLoader visible={loader} /> */}
    </SafeAreaView>
  );
};

// define your styles
const styles = StyleSheet.create({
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
  boldText2: {
    fontFamily: FONTS.ROBOTO_MEDIUM,
    fontSize: 16,
    fontWeight: '400',
    letterSpacing: 0.1,
    lineHeight: 24,
    margin: 10,
    marginHorizontal: 20,
    color: COLORS.BLACK,
  },
  boldText4: {
    fontFamily: FONTS.ROBOTO_MEDIUM,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.1,
    lineHeight: 24,
    margin: 5,
    color: COLORS.INACTIVE,
  },
  boldText3: {
    fontFamily: FONTS.ROBOTO_MEDIUM,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
    lineHeight: 24,
    marginTop: 10,
    marginHorizontal: 20,
    color: COLORS.INACTIVE,
  },
  text2: {
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 14,
    fontWeight: '400',
    letterSpacing: 0.5,
    lineHeight: 24,
    margin: 10,
    marginHorizontal: 20,
    color: COLORS.INACTIVE,
    textAlign: 'left',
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
  text4: {
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 12,
    fontWeight: '400',
    letterSpacing: 0.1,
    lineHeight: 24,
    margin: 5,
    color: COLORS.INACTIVE,
  },
});

export default FreeCredits;
