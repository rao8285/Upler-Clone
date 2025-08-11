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
import DeleteRequest from './RejectRefund';
import {
  setApplicantLeads,
  setOpenDrawer,
} from '../../../redux/actions';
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
import {Reject} from '../../../assets/svgs/Reject';
import ActivityLoaderSVG from '../../../assets/svgs/ActivityLoaderSVG';

const Normal = ({navigation, route}: any) => {
  const [openDelete, setOpenDelete] = useState(false);
  const [data, setData] = useState([]);
  const [status, setStatus] = useState<Array<any>>([]);
  const dispatch = useDispatch();
  const {leadsData, mainCategories, userID, normalRefunds} = useSelector(
    (state: any) => state,
  );
  const [loader, setLoader] = useState<boolean>(false);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [lead, setLead] = useState([]);
  const [scrollY] = useState(new Animated.Value(0));
  const [activeTabs, setActiveTabs] = useState<[]>([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(false);

  const handleRefresh = () => {
    setRefresh(true);
    getUserData(1);
  };

  useEffect(() => {
    // getApplicantData();
    getUserData(1);
    setStatus([]);
  }, []);

  const getUserData = async (p: any) => {
    console.log(p, 'page');
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
        page: p,
      };
      const res = await axios({
        url: ADMIN_API.NORMAL_REFUND,
        method: 'GET',
      });
      // console.log("REEEEE----------",res.data?.normal_refund_leads[0])
      if (res.data) {
        // dispatch(
        const newData =
          p == 1
            ? res.data?.normal_refund_leads
            : [...data, ...res.data?.normal_refund_leads];
        setData(newData);
        setPage(p + 1);
        p + 1 >= 1 &&
          res.data?.normal_refund_leads?.length == 0 &&
          setLastPage(true);
        console.log(
          'HAS Noraml Refund DATA',
          status,
          res.data?.normal_refund_leads?.[3],
          p,
        );
        setTimeout(() => {
          const d = newData?.map((item, index) => {
            // if(index == 2)return {
            //   status: 'completed',
            // };
            // console.log(item?.status)
            return {
              status: item?.status,
            };
          });
          setStatus(d);
          setRefresh(false);
        }, 2000);
        // setData(res.data?.normal_refund_leads);
        // setTimeout(() => {
        // }, 4000);
      }
    } catch (error) {
      console.log('ERRRR REFUND', error?.response);
      setRefresh(false);
    }
  };

  const Refund_Initiated = async (item: any) => {
    console.log(item.user_id);
    try {
      setLoader(true);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      let payload = new FormData();
      payload.append('user_id', item.user_id);
      payload.append('key', Config.REACT_APP_API_KEY);
      payload.append('lead_id', item.lead_id);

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
        // dispatch(setNormalRefunds([]))
        setTimeout(() => {
          setLoader(false);
          Toast.show({
            type: 'iPhone',
            text1: 'Leadterugbetaling succesvol',
          });
        }, 2000);
        // const d = data?.map((i, index) => {
        //   if (item.user_id == i.user_id)
        //     return {
        //       status: 'completed',
        //     };
        //   // console.log(i?.status)
        //   return {
        //     status: i?.status,
        //   };
        // });
        // setStatus(d);
        getUserData(page - 1);
      } else if (res.data?.message == 'Lead Already Refund') {
        setLoader(false);
        Toast.show({
          type: 'iPhone',
          text1: 'Lead al terugbetaald',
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

  const Refund_Rejection = async () => {
    try {
      setLoader(true);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      let payload = new FormData();
      payload.append('user_id', lead?.user_id);
      payload.append('key', Config.REACT_APP_API_KEY);
      payload.append('lead_id', lead?.lead_id);

      const res = await axios({
        url: ADMIN_API.REFUND_REJECTED,
        data: payload,
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log(res.data);
      if (res.data.message == 'Refund request is rejected') {
        setLoader(false);
        Toast.show({
          type: 'iPhone',
          text1: 'Lead wordt afgewezen',
        });
        getUserData(page - 1);
      } else if (res.data?.message == 'Refund request is already rejected') {
        setLoader(false);
        Toast.show({
          type: 'iPhone',
          text1: 'Lead is al afgewezen',
        });
      } else {
        setLoader(false);
        Toast.show({
          type: 'iPhone',
          text1: 'Server reageert niet',
        });
      }
      setOpenDelete(false);
    } catch (error) {
      console.log('DATA EE', error);
      setLoader(false);
      Toast.show({
        type: 'iPhone',
        text1: 'Server reageert niet',
      });
    }
  };
  const BoldText = ({children}: any) => (
    <Text style={{fontWeight: 'bold'}}>{children}</Text>
  );
  const addCategories = (categoryID: string) => {
    setActiveTabs((prevOpenCategories: any) => {
      if (prevOpenCategories.includes(categoryID)) {
        return prevOpenCategories.filter(
          (category: any) => category !== categoryID,
        );
      }
      return [...prevOpenCategories, categoryID];
    });
  };

  const renderItem = ({item, index}: any) => {
    const segments = item?.lead_lead_main_desc?.split(/<\/?b>/g) || [];
    const isOpen = activeTabs.includes(index);
    // console.log('item',index == 0 && item);
    // console.log('item',index == 1 && item);
    // if(item?.first_name != 'Shubham') return
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => {
          addCategories(index);
        }}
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
          <Text style={styles.boldText}>NUMMER :</Text>
          <Text style={styles.boldText}>{index + 1}</Text>
        </View>
        <View style={styles.row}>
          {/* <HomeCalender /> */}
          <Text style={styles.boldText}>NAAM :</Text>
          <Text style={styles.text}>
            {item.first_name + ' ' + item.last_name}
          </Text>
        </View>
        <View style={styles.row}>
          {/* <HomeCalender /> */}
          <Text style={styles.boldText}>E-MAIL :</Text>
          <Text style={styles.text}>{item.email}</Text>
        </View>
        <View style={styles.row}>
          {/* <HomeCalender /> */}
          <Text style={styles.boldText}>TELEFOONNUMMER :</Text>
          <Text style={styles.text}>{item.phone}</Text>
        </View>
        {isOpen && (
          <>
            <View style={styles.row}>
              {/* <InvoiceIcon /> */}
              <Text style={styles.boldText}>CITY :</Text>
              <Text style={styles.text}>{item.lead_lead_city}</Text>
            </View>
            <View style={styles.row}>
              {/* <HomeCalender /> */}
              <Text style={[styles.boldText, {textTransform: 'uppercase'}]}>
                Uitvoeringsdatum :
              </Text>
              <Text style={styles.text}>{item?.lead_execution_date}</Text>
            </View>
            <View style={styles.row}>
              {/* <HomeCalender /> */}
              <Text
                style={[
                  styles.boldText,
                  {textTransform: 'uppercase', alignSelf: 'flex-start'},
                ]}>
                Beschrijving opdracht :
              </Text>
              <Text
                style={[
                  styles.text,
                  {width: '40%', lineHeight: 20, marginTop: 5},
                ]}>
                {item.lead_job_description}
              </Text>
            </View>
            <View style={{height: 10}} />
            <View style={styles.row}>
              <Text style={styles.text}>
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
            </View>
          </>
        )}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '50%',
          }}>
          {status[index]?.status == 'requested' && (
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
              <Button
                bgColor={COLORS.WHITE}
                onPress={() => {
                  setOpenDelete(true);
                  setLead(item);
                }}
                Image={() => <Reject color={'#bbbbbb'} />}
                text="Weigeren"
                bR={5}
                bColor={'#79747E'}
                bW={1}
                pH={10}
                pV={5}
              />
            </>
          )}
          {status[index]?.status == 'rejected' && (
            <View>
              <Button
                bgColor={COLORS.WHITE}
                disabled={true}
                onPress={() => null}
                Image={() => <Reject color={'#bbbbbb'} />}
                text="Afgewezen"
                bR={5}
                bColor={'#79747E'}
                bW={0}
                pH={10}
                pV={5}
              />
            </View>
          )}
          {status[index]?.status == 'completed' && (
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
          )}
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

  return (
    <>
      <View style={{backgroundColor: COLORS.WHITE, flex: 1}}>
        {/* {data?.length != 0 && */}
        <FlatList
          // extraData={status}
          data={data}
          // data={Subscription}
          keyExtractor={(_, index) => index.toString()}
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
          onEndReached={() => getUserData(page)}
          overScrollMode="always"
          getItemLayout={(data, index) => ({
            length: 20,
            offset: 100 * index,
            index,
          })}
          scrollToOverflowEnabled
          onEndReachedThreshold={2}
          // pagingEnabled
          ListFooterComponent={
            <View
              style={{
                height: DIMENSIONS.SCREEN_HEIGHT / 4,
                // justifyContent: 'center',
                alignItems: 'flex-start',
                backgroundColor: COLORS.WHITE,
                marginHorizontal: DIMENSIONS.SCREEN_WIDTH / 3,
              }}>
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
                  }}>
                  {lastPage}
                </Text>
              )}
            </View>
          }
        />
        <DeleteRequest
          openDelete={openDelete}
          setOpenDelete={setOpenDelete}
          deletes={Refund_Rejection}
        />
      </View>
      <ActivityLoader visible={loader} />
    </>
  );
};

export default Normal;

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
    // margin: 5,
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