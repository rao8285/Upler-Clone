import React, {useEffect, useRef, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  RefreshControl,
  ToastAndroid,
  ScrollView,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {COLORS, FONTS, DIMENSIONS} from '../../../constants';
import ReviewsHeader from '../../../components/ReviewsHeader';
import * as yup from 'yup';
import {Formik} from 'formik';
import {HomeCalender} from '../../../assets/svgs/HomeCalender';
import {InvoiceIcon} from '../../../assets/svgs/InvoiceIcon';
import {Info} from '../../../assets/svgs/Info';
import ActivityLoader from '../../../components/ActivityLoader';
import moment from 'moment';
import {InvoicePrice} from '../../../assets/svgs/InvoicePrice';
import {Star} from '../../../assets/svgs/Star';
import {HalfStar} from '../../../assets/svgs/HalfStar';
import Config from 'react-native-config';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import axios from 'axios';
import {API} from '../../../api/api';
import {PLATFORM_IOS} from '../../../constants/DIMENSIONS';
import Toast from 'react-native-toast-message';
import RequestAPI from '../../../api/RequestAPI';
import {sendreviewmail} from '../../../redux/actions';
import Radio from '../../../components/Radio';
import Header from '../../../components/Header';
import ReviewsNew from '../../../components/ReviewsNew';

const Reviews = ({navigation}: any) => {
  const [loader, setLoader] = useState(false);
  const [refresh, setRefresh] = useState<boolean>(false);
  const {userID} = useSelector((state: any) => state);
  const [review, setReviews] = useState([]);
  const [postId, setPostId] = useState<number>();
  const [checked, setChecked] = useState('GOEDKEUREN');
  const [activeFlatList, setActiveFlatList] = useState('');
  const [show, setShow] = useState(false);
  // const [email, setEmail] =useState('');

  const RadioData = [
    {id: 1, value: 'GOEDKEUREN', label: 'first'},
    {id: 2, value: 'AFWIJZEN', label: 'second'},
  ];

  useEffect(() => {
    // console.log('propsssssssss',getdata)
    // console.log('getreview ---------',review)
    // console.log('getreviewwwwwwwwwwwwwwwwwwmmmm',getreviewmail)
    getReview();
  }, []);

  const getReview = async () => {
    try {
      RequestAPI.getRequest(
        `${API.GET_REVIEW}/${userID}?key=${Config.REACT_APP_API_KEY}`,
        '',
        {},
        {},
        (res: any) => {
          if (!res.error) {
            setReviews(res.data.reviews);
          } else {
            console.log('GET_REVIEW', res.error);
          }
        },
      );
    } catch (err) {
      console.log('GET_REVIEW', err);
    }
  };

  const handleRadioChange = (value: string) => {
    if (value === 'GOEDKEUREN') {
      setChecked('first');
      const approve_status = 1;
      ReviewUpdates(approve_status);
      setShow(false);
    } else if (value === 'AFWIJZEN') {
      setChecked('second');
      const reject_status = 0;
      ReviewUpdates(reject_status);
      setShow(false);
    }
    getReview();
  };
  const handleFlatListPress = (flatListKey: string) => {
    setActiveFlatList(flatListKey);
    if (!show) {
      setShow(true);
    } else {
      setShow(false);
    }
  };

  const ReviewUpdates = async (value: any) => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      let payload = new FormData();
      payload.append('key', Config.REACT_APP_API_KEY);
      payload.append('post_id', postId);
      payload.append('approve_status', value);
      payload.append('activateid', value == 0 ? 0 : -1);

      const res = await axios({
        url: API.REVIEW_UPDATE,
        data: payload,
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (res.data.message === 'Status Updated') {
        // console.log(res.data)
        // console.log("Status Updated")
        Toast.show({
          type: 'iPhone',
          text1: 'Status Succesvol Bijgewerkt',
        })
      }
    } catch (err) {
      console.log('ERROR', err);
    }
  };
  const handleRefresh = () => {
    setRefresh(true);
    setTimeout(() => {
      setRefresh(false);
    }, 2000);
    getReview()
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <Header
        headerName="Recensies"
        showRightButton={true}
        onPress={() => navigation.navigate('ReviewsFAQ')}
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
        <ReviewsNew />
        <View style={{flex: 1}}>
          {review.length >= 1 ? (
            review.map((item: any, index: number) => {
              const isActive = activeFlatList === item.id;
              const average =
                (item.friend_ness +
                  item.deskun +
                  item.price_quality +
                  item.keeping_appointment) /
                4;
              const roundedAverage = Math.round(average * 2) / 2;
              const hasHalfStar = roundedAverage % 1 !== 0;
              const fullStars = Math.floor(roundedAverage);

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
                  <View style={styles.row}>
                    <HomeCalender />
                    <Text style={styles.boldText}>NUMMER :</Text>
                    <Text style={styles.text}>{index + 1}</Text>
                  </View>
                  <View style={styles.row}>
                    <InvoiceIcon />
                    <Text style={styles.boldText}>NAAM :</Text>
                    <Text style={styles.text}>{item.name}</Text>
                  </View>
                  <View style={styles.row}>
                    <InvoicePrice />
                    <Text style={styles.boldText}>E-MAIL : </Text>
                    <Text style={styles.text}>{item.email_id}</Text>
                  </View>
                  <View style={styles.row}>
                    <Info />
                    <Text style={styles.boldText}>BESCHRIJVING : </Text>

                    {Array.from({length: fullStars}, (_, index) => (
                      <Star key={index} />
                    ))}
                    {hasHalfStar && <HalfStar />}
                    {/* <Text style={styles.text}>{average}</Text> */}
                    {/* <Star /> */}
                    {/* <StarRating
        disabled={true}
        maxStars={5}
        rating={3}
        fullStarColor="yellow"
        // selectedStar={(rating) => this.onStarRatingPress(rating)}
      /> */}
                  </View>
                  <Text style={styles.text}>{item.description}</Text>
                  <TouchableOpacity
                    onPress={() => {
                      handleFlatListPress(item.id);
                      setPostId(item.id);
                    }}
                    style={{
                      margin: 10,
                      marginVertical: 15,
                      borderRadius: 5,
                      borderWidth: 1,
                      borderColor: COLORS.INACTIVE,
                      padding: 5,
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: DIMENSIONS.SCREEN_WIDTH * 0.4,
                    }}>
                    <Text
                      style={{
                        color: COLORS.INACTIVE,
                        fontSize: 14,
                        fontFamily: FONTS.ROBOTO_BOLD,
                        lineHeight: 20,
                        letterSpacing: 0.1,
                      }}>
                      REVIEW VERIFIËREN
                    </Text>
                  </TouchableOpacity>

                  {show && isActive && (
                    <Radio
                      data={RadioData}
                      radioColor={COLORS.DARK_BLUE}
                      selected={item?.approve == 1 ? 'GOEDKEUREN' : 'AFWIJZEN'}
                      setSelected={(val: any) => {
                        handleRadioChange(val);
                      }}
                      heading=""
                      errors={undefined}
                      touched={false}
                      // disabled={true}
                    />
                  )}
                  {/* <><RadioButton.Group onValueChange={handleRadioChange} value={checked}>
        <RadioButton.Item label="GOEDKEUREN" value="first" />
        <RadioButton.Item label="AFWIJZEN" value="second" />
      </RadioButton.Group>
      </> */}
                </View>
              );
            })
          ) : (
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                flex: 1,
              }}>
              <Text
                style={{
                  color: COLORS.BLACK,
                  fontFamily: FONTS.ROBOTO_BLACK,
                  fontSize: 14,
                  fontWeight: '400',
                  marginTop: 50,
                }}>
                Geen beoordelingen beschikbaar
              </Text>
            </View>
          )}
        </View>
        {/* <FlatList
          // data={InvoicesData}
          data={review}
          style={{backgroundColor: COLORS.WHITE, paddingVertical: 10}}
          ListEmptyComponent={() => {
            return (
              <View
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  flex: 1,
                }}>
                <Text
                  style={{
                    color: COLORS.BLACK,
                    fontFamily: FONTS.ROBOTO_BLACK,
                    fontSize: 14,
                    fontWeight: '400',
                    marginTop: DIMENSIONS.SCREEN_WIDTH,
                  }}>
                  Geen beoordelingen beschikbaar
                </Text>
              </View>
            );
          }}
          renderItem={({item, index}: any) => {
            const isActive = activeFlatList === item.id;
            const average =
              (item.friend_ness +
                item.deskun +
                item.price_quality +
                item.keeping_appointment) /
              4;
            const roundedAverage = Math.round(average * 2) / 2;
            const hasHalfStar = roundedAverage % 1 !== 0;
            const fullStars = Math.floor(roundedAverage);

          }}
        /> */}
      </ScrollView>
      <ActivityLoader visible={loader} />
    </SafeAreaView>
  );
};
export default Reviews;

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
  text: {
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 12,
    fontWeight: '400',
    letterSpacing: 0.1,
    lineHeight: 24,
    margin: 5,
    color: COLORS.BLACK,
  },
});
