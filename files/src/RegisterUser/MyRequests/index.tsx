import React, {useCallback, useEffect, useState} from 'react';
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
  SafeAreaView,
} from 'react-native';
import MyService from '../../../components/MyService';
// import {SafeAreaView} from 'react-native-safe-area-context';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import LogoSmall from '../../../assets/svgs/logoSmall';
import Button from '../../../components/Button';
import {useBottomTabBarHeight} from '@react-navigation/bottom-tabs';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch, useSelector} from 'react-redux';
import {setMyLeads, setRefundsLeads} from '../../../redux/actions';
import {API} from '../../../api/api';
import Config from 'react-native-config';
import axios from 'axios';
import {HeaderQ} from '../../../assets/svgs/HeaderQ';
import ActivityLoaderSVG from '../../../assets/svgs/ActivityLoaderSVG';
import {NotificationDot} from '../../../assets/svgs/NotificationDot';
import notifee, {EventType} from '@notifee/react-native';
import {useFocusEffect, useIsFocused} from '@react-navigation/native';
import moment from 'moment';

const MyRequests = (props: any) => {
  const tabHeight = useBottomTabBarHeight();
  const {navigation} = props;
  const {myLeads, userID} = useSelector((state: any) => state);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(false);
  const dispatch = useDispatch();
  const [notificationsCount, setNotificationsCount] = useState(0);

  const handleRefresh = () => {
    setRefresh(true);
    getMyLeads();
  };
  useEffect(() => {
    getNotificationsList();
    getMyLeads()
  }, []);

  const getNotificationsList = async () => {
    // setRefresh(true);
    axios.defaults.params = {
      key: Config.REACT_APP_API_KEY,
    };
    try {
      const res = await axios.get(API.NOTIFICATION_LIST + '/' + userID);
      //   if (res.data?.message != 'No notification available') {
      if (res.data?.message != 'No notification available') {
        // console.log('USERIDDDDDDDD', res.data);
        // setRefresh(false);
        // setData(res.data?.notificatioins);
        const count = res.data?.notificatioins?.filter(
          (item: any) => item?.process != 'opened',
        )?.length;
        await notifee.setBadgeCount(count);
        setNotificationsCount(count);
      } else {
      }
    } catch (error) {
      // setRefresh(false);
      console.log('NOTI LIST ERRRRRR', error);
    }
  };

  const getMyLeads = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
        page: page,
      };
      console.log('PAGEEEEEEE', page, moment().format('LTS'));
      const res = await axios({
        url: API.MY_LEADS + `?user_id=${userID}`,
        method: 'GET',
      });
      if (res.data) {
        page > 1
          ? dispatch(setMyLeads([...myLeads, ...res.data?.lead_details]))
          : dispatch(setMyLeads(res.data?.lead_details));
        setRefresh(false);
        // console.log('DATAMY LEADS',myLeads?.length+res.data?.lead_details.length);
        // dispatch(setMyLeads(res.data));
        dispatch(setRefundsLeads(res.data.refunds_leads));
        setPage(page + 1);
        page + 1 >= 1 && res.data?.lead_details == null && setLastPage(true);
      }
      if (res.status == 500) {
        setRefresh(false);
        dispatch(setMyLeads([]));
      }
    } catch (error) {
      setRefresh(false);
      console.log('ERRRR', error);
    }
    setRefresh(false)
    console.log('NEw', page, moment().format('LTS'));
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <StatusBar backgroundColor={COLORS.WHITE} barStyle={'dark-content'} />
      <View style={styles.timeRowInner}>
        <LogoSmall />
        {/* <Button
          bgColor="white"
          onPress={() => navigation.navigate('MyRequestsFAQ')}
          textStyle={{
            fontSize: 12,
            fontFamily: FONTS.ROBOTO_BOLD,
            color: COLORS.BLACK,
          }}
          text="Hoe werkt het?"
        /> */}
        <View
          style={{
            width: DIMENSIONS.SCREEN_WIDTH * 0.3,
            flexDirection: 'row',
            justifyContent: 'space-around',
            alignSelf: 'center',
            alignItems: 'flex-end',
          }}>
          <TouchableOpacity
            onPress={() => navigation.navigate('NotificationsList')}>
            {notificationsCount > 0 ? (
              <View>
                <View
                  style={{
                    backgroundColor: '#2E67B1',
                    width: notificationsCount > 999 ? 25 : 20,
                    height: notificationsCount > 999 ? 25 : 20,
                    borderRadius: 30,
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginLeft: DIMENSIONS.SCREEN_WIDTH * 0.0225,
                    marginBottom: -5,
                    zIndex: 1,
                  }}>
                  <Text
                    style={{
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontSize: notificationsCount > 99 ? 10 : 13,
                      color: COLORS.WHITE,
                    }}>
                    {notificationsCount > 999 ? '999+' : notificationsCount}
                  </Text>
                </View>
                <NotificationDot count={notificationsCount} />
              </View>
            ) : (
              <NotificationDot count={notificationsCount} />
            )}
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('MyRequestsFAQ')}>
            <HeaderQ />
          </TouchableOpacity>
        </View>
      </View>
      <FlatList
        data={myLeads}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item: any) => item.id}
        refreshControl={
          <RefreshControl
            refreshing={refresh}
            colors={[COLORS.DARK_BLUE]}
            onRefresh={handleRefresh}
          />
        }
        onEndReached={getMyLeads}
        overScrollMode="always"
        scrollToOverflowEnabled
        onEndReachedThreshold={1}
        ListFooterComponent={
          <View
            style={{
              height: DIMENSIONS.SCREEN_HEIGHT / 4,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: COLORS.WHITE,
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
        ListEmptyComponent={
          <View
            style={{
              alignSelf: 'center',
              alignItems: 'center',
              justifyContent: 'space-around',
              width: DIMENSIONS.SCREEN_WIDTH * 0.8,
              // flexDirection: 'row',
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
              Koop leads om aan de slag te gaan
            </Text>
            <Button
              bgColor={'#2E67B1'}
              onPress={() => navigation.jumpTo('HomeTabs')}
              textStyle={{
                fontSize: 14,
                fontFamily: FONTS.ROBOTO_BOLD,
                color: COLORS.WHITE,
              }}
              text="Klik hier"
              w={'quarter'}
              mH={0}
              pV={20}
              pH={10}
              bR={10}
              mV={10}
            />
          </View>
        }
        renderItem={({item}: any, index: number) => {
          return <MyService data={item} index={index} />;
        }}
      />
      <TouchableOpacity
        style={styles.filter}
        onPress={() => navigation.navigate('Filter')}>
        <Image
          source={require('../../../assets/images/Filter.png')}
          style={{
            width: 22,
            height: 22,
          }}
        />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default MyRequests;

const styles = StyleSheet.create({
  timeRowInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: 10,
    paddingVertical: 20,
    backgroundColor: COLORS.WHITE,
    elevation: 5,
  },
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
});
