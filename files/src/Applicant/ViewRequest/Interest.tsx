import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ToastAndroid,
  TextInput,
  ScrollView,
  Linking,
} from 'react-native';
import {API, APPLICANT_API} from '../../../api/api';
import axios from 'axios';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants/index';
import ActivityLoader from '../../../components/ActivityLoader';
import moment from 'moment';
import {useSelector, useDispatch} from 'react-redux';
import Config from 'react-native-config';

// create a component
const Interest = (props: any) => {
  const {route, navigation} = props;
  const {data} = route.params;
  const [loader, setLoader] = useState(false);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [buyer, setBuyer] = useState([]);
  const dispatch = useDispatch();
  const {userID, companyList} = useSelector((state: any) => state);
  let buyerDetails: any = [];

  useEffect(() => {
    getBuyers();
  }, []);

  const handleRefresh = () => {
    setRefresh(true);
    setTimeout(() => {
      setRefresh(false);
    }, 2000);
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

  // const getDetails = () => {
  //   companyList.map((item: any) => {
  //     buyer.filter((but: any) => {
  //       if (but.user_id == item.id) {
  //         console.log(item,'"ITEM"')
  //         buyerDetails.push(item);
  //       }
  //     });
  //   });
  // };

  const getBuyers = async () => {
    try {
      // const user_id = await AsyncStorage.getItem('userID');
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: APPLICANT_API.BUYER_LIST + '/' + data?.lead_id,
        method: 'GET',
      });
      if (res.data) {
        console.log('HAS BUYER', res.data);
        setBuyer(res.data?.lead_buyer_details);
        // getDetails();
      }
    } catch (error) {
      console.log('ERRRR', error);
    }
  };

  return (
    <>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{backgroundColor: COLORS.WHITE, paddingVertical: 10}}>
        {buyer.length >= 1 ? (
          buyer.map((item: any, index) => {
            // console.log('BUYERDETIALS', buyerDetails[0]);
            return (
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
                <View style={{flexDirection: 'row'}}>
                  <Text style={styles.boldText}>Naam :</Text>
                  <Text style={[styles.text, {textTransform: 'capitalize'}]}>
                    {item.user_name}
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('SendMessage', {
                      email: item?.user_email,
                    })
                  }
                  style={{
                    width: '80%',
                    alignSelf: 'center',
                    borderRadius: 20,
                    borderWidth: 1,
                    borderColor: '#79747E',
                    padding: 5,
                    alignItems: 'center',
                    marginVertical: 5,
                  }}>
                  <Text style={styles.text2}>Stuur bericht / herinnering</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => Linking.openURL(item?.user_page_link)}
                  style={{
                    width: '80%',
                    alignSelf: 'center',
                    borderRadius: 20,
                    borderWidth: 1,
                    borderColor: '#79747E',
                    padding: 5,
                    alignItems: 'center',
                    marginVertical: 5,
                  }}>
                  <Text style={styles.text2}>Review schrijven</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => Linking.openURL(item?.user_page_link)}
                  // onPress={() =>
                  //   navigation.navigate('CompanyProfiles', {
                  //     item: buyerDetails[index],
                  //   })
                  // }
                  style={{
                    width: '80%',
                    alignSelf: 'center',
                    borderRadius: 20,
                    borderWidth: 1,
                    borderColor: '#79747E',
                    padding: 5,
                    alignItems: 'center',
                    marginVertical: 5,
                  }}>
                  <Text style={styles.text2}>Profiel bekijken</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => dialCall(item.user_phone)}
                  style={{
                    width: '80%',
                    alignSelf: 'center',
                    borderRadius: 20,
                    borderWidth: 1,
                    borderColor: '#79747E',
                    padding: 5,
                    alignItems: 'center',
                    marginVertical: 5,
                  }}>
                  <Text style={styles.text2}>{item.user_phone}</Text>
                </TouchableOpacity>
              </View>
            );
          })
        ) : (
          <View
            style={{
              alignSelf: 'center',
              alignItems: 'center',
              justifyContent: 'space-around',
              width: DIMENSIONS.SCREEN_WIDTH * 0.8,
              flexDirection: 'row',
              marginTop: DIMENSIONS.SCREEN_HEIGHT * 0.3,
            }}>
            <Text
              style={{
                color: COLORS.BLACK,
                // width: DIMENSIONS.SCREEN_WIDTH * 0.5,
                fontSize: 12,
                fontFamily: FONTS.ROBOTO_BOLD,
                letterSpacing: 0.1,
                lineHeight: 16,
              }}>
              Er heeft nog niemand interesse getoond in uw lead
            </Text>
          </View>
        )}
      </ScrollView>
      <ActivityLoader visible={loader} />
    </>
  );
};

// define your styles
const styles = StyleSheet.create({
  row: {width: '100%', flexDirection: 'row', alignItems: 'center'},
  boldText: {
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.1,
    lineHeight: 28,
    margin: 5,
    color: COLORS.BLACK,
  },
  text: {
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 16,
    fontWeight: '400',
    letterSpacing: 0.1,
    lineHeight: 28,
    margin: 5,
    marginLeft: 0,
    color: COLORS.BLACK,
  },
  text2: {
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.1,
    lineHeight: 24,
    color: COLORS.DARK_BLUE,
  },
});

//make this component available to the app
export default Interest;
