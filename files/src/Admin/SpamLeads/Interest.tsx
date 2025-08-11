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
// import DeleteRequest from './DeleteSpam';
import {setApplicantLeads, setOpenDrawer} from '../../../redux/actions';
import {useDispatch, useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';
import axios from 'axios';
import {ADMIN_API, APPLICANT_API} from '../../../api/api';
import Config from 'react-native-config';
import moment from 'moment';
import {BackButton} from '../../../assets/svgs/BackButton';
import {Delete} from '../../../assets/svgs/Delete';
import {Refund_accept} from '../../../assets/svgs/Refund_accept';
import Toast from 'react-native-toast-message';
import {Refund_initiated} from '../../../assets/svgs/Refund_initiated';
import ActivityLoader from '../../../components/ActivityLoader';

const Interest = ({navigation, route}: any) => {
  const {data} = route.params;
  const [openDelete, setOpenDelete] = useState(false);
  const dispatch = useDispatch();
  const {leadsData, mainCategories, userID, Normal} = useSelector(
    (state: any) => state,
  );
  const [loader, setLoader] = useState<boolean>(false);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [isTextVisible, setIsTextVisible] = useState(true);
  const [scrollY] = useState(new Animated.Value(0));

  const handleRefresh = () => {
    setRefresh(true);
    setTimeout(() => {
      setRefresh(false);
    }, 2000);
  };

  const Refund_Initiated = async (data: any) => {
    console.log(data);
    try {
      setLoader(true);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      let payload = new FormData();
      payload.append('user_id', data.user_id);
      payload.append('key', Config.REACT_APP_API_KEY);
      payload.append('lead_id', data.lead_id);

      const res = await axios({
        url: ADMIN_API.REFUND_INITIATED,
        data: payload,
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log(res.data);
      if (res.data.message == 'Lead Refund Successfull') {
        setLoader(false);
        Toast.show({
          type: 'iPhone',
          text1: 'Leadterugbetaling succesvol',
        });
      } else {
        setLoader(false);
        Toast.show({
          type: 'iPhone',
          text1: 'Server reageert niet',
        });
      }
    } catch (error) {
      console.log('DATA EE', error);
      setLoader(false);
      // ToastAndroid.show('ERROR', ToastAndroid.SHORT);
    }
  };

  const renderItem = ({item, index}: any) => {
    // const newData: any = Object.entries(mainCategories).map(([key, value]) => ({
    //   label: key,
    //   value: value,
    // }));
    // const getCategoryName = newData.filter(
    //   (val: any) => val.label == item?.details?.lead_category_name,
    // );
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
          <InvoiceIcon />
          <Text style={styles.boldText}>NUMMER :</Text>
          <Text style={styles.boldText}>{index + 1}</Text>
        </View>
        <View style={styles.row}>
          <HomeCalender />
          <Text style={styles.boldText}>NAAM :</Text>
          <Text style={styles.text}>
            {item.first_name + ' ' + item.last_name}
          </Text>
        </View>
        <View style={styles.row}>
          <HomeCalender />
          <Text style={styles.boldText}>E-MAIL :</Text>
          <Text style={styles.text}>{item.email}</Text>
        </View>
        <View style={styles.row}>
          <HomeCalender />
          <Text style={styles.boldText}>TELEFOONNUMMER :</Text>
          <Text style={styles.text}>{item.phone}</Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '50%',
          }}>
          {item.status == 'requested' ? (
            <>
              <Button
                bgColor={COLORS.WHITE}
                onPress={() => Refund_Initiated(item)}
                Image={() => <Refund_accept color={COLORS.BLUE} />}
                text="Terugbetalen"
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
                }}
                Image={() => <Delete />}
                text="Weigeren"
                bR={5}
                bColor={'#79747E'}
                bW={1}
                pH={10}
                pV={5}
              />
            </>
          ) : item.status == 'completed' ? (
            <View>
              <Button
                bgColor={COLORS.WHITE}
                disabled={true}
                onPress={() => null}
                Image={() => <Refund_initiated color={COLORS.SUBS_GREEN} />}
                text="Terugbetaald"
                bR={5}
                bColor={'#79747E'}
                bW={0}
                pH={10}
                pV={5}
              />
            </View>
          ) : null}
        </View>
      </View>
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

  return (
    <>
      <View style={{backgroundColor: COLORS.WHITE, flex: 1}}>
        <FlatList
          data={data}
          // data={Subscription}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          // onScroll={handleScroll}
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
              <Text style={{color: COLORS.BLACK, fontSize: 14}}>
                Geen gegevens beschikbaar
              </Text>
              {/* <Image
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
            </View> */}
            </View>
          }
        />
        {/* <DeleteRequest
            openDelete={openDelete}
            setOpenDelete={setOpenDelete}
            data={leadDetail}
          /> */}
      </View>
      <ActivityLoader visible={loader} />
    </>
  );
};

export default Interest;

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
    bottom: 50,
    right: 30,
    flexDirection: 'row',
  },
});
