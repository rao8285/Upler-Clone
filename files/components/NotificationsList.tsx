import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {COLORS, DIMENSIONS, FONTS} from '../constants';
import Header from './Header';
import {useSelector} from 'react-redux';
import {Clock} from '../assets/svgs/Clock';
import {Sold} from '../assets/svgs/Sold';
import axios from 'axios';
import Config from 'react-native-config';
import {API} from '../api/api';
import {RefreshControl} from 'react-native';
import {ActiveNotificationSvg} from '../assets/svgs/ActiveNotificationSvg';
import {InactiveNotificationSvg} from '../assets/svgs/InactiveNotificationSvg';
import moment from 'moment';
import notifee, {EventType} from '@notifee/react-native';
import {Image} from 'react-native';
import {useFocusEffect, useIsFocused} from '@react-navigation/native';
import {PLATFORM_IOS} from '../constants/DIMENSIONS';
import Toast from 'react-native-toast-message';

const NotificationsList = ({navigation, route}: any) => {
  const {leadsData, userID} = useSelector((state: any) => state);
  const [data, setData] = useState([]);
  const [refresh, setRefresh] = useState(false);

  const focused = useIsFocused();
  useFocusEffect(
    useCallback(() => {
      getNotificationsList();
    }, [focused]),
  );

  const getNotificationsList = async () => {
    setRefresh(true);
    axios.defaults.params = {
      key: Config.REACT_APP_API_KEY,
    };
    try {
      const res = await axios.get(API.NOTIFICATION_LIST + '/' + userID);
      console.log("fffffffff",res?.data)
        if (res.data?.message == 'No notification available') {
           setRefresh(false);
            return
        }
         
      if (res?.data) {
        setRefresh(false);
        setData(res?.data?.notificatioins);
        const count = res?.data?.notificatioins?.filter(
          (item: any) => item?.process != 'opened',
        )?.length;
        await notifee?.setBadgeCount(count);
      } else {
        setData([]);
        setRefresh(false);
      }
    } catch (error) {
      setRefresh(false);
      console.log('NOTI LIST ERRRRRR', error);
    }
  };

  const MarkReadAPI = async () => {
    setRefresh(true);
    axios.defaults.params = {
      key: Config.REACT_APP_API_KEY,
    };
    try {
      const res = await axios.get(
        API.MARK_ALL_READ_NOTIFICATIONS + '/' + userID,
      );
      PLATFORM_IOS
        ? Toast.show({
            text1: `Alle meldingen gemarkeerd als gelezen`,
            type: 'success',
            autoHide: true,
            visibilityTime: 3000,
          })
        : ToastAndroid.show(
            `Alle meldingen gemarkeerd als gelezen`,
            ToastAndroid.SHORT,
          );
      if (res?.data) {
        getNotificationsList();
      } else {
        setData([]);
        setRefresh(false);
      }
    } catch (error) {
      setRefresh(false);
      console.log('NOTI LIST ERRRRRR', error);
    }
  };

  const RenderItem = ({item, index}: any) => {
    return (
      <TouchableOpacity
        activeOpacity={0.5}
        onPress={() => navigation.navigate('LinkLeads', {id: item?.lead_id})}
        style={{
          marginTop: index == 0 ? 10 : 0,
          width: DIMENSIONS.SCREEN_WIDTH,
          backgroundColor:
            item?.process != 'opened' ? COLORS.LIGHT_BLUE : COLORS.WHITE,
          padding: 10,
          marginRight: 10,
        }}>
        <View
          style={{
            flexDirection: 'row',
            width: DIMENSIONS.SCREEN_WIDTH * 0.8,
          }}>
          {item?.process != 'opened' ? (
            <ActiveNotificationSvg />
          ) : (
            <InactiveNotificationSvg />
          )}
          <Text
            style={{
              color: item?.process != 'opened' ? COLORS.BLACK : COLORS.INACTIVE,
              fontFamily: FONTS.ROBOTO_BOLD,
              fontSize: 14,
              marginLeft: 10,
            }}>
            Aanvraag voor{' '}
            <Text
              style={{fontWeight: item?.process != 'opened' ? 'bold' : '500'}}>
              {item?.project_type}
            </Text>{' '}
            in{' '}
            <Text
              style={{fontWeight: item?.process != 'opened' ? 'bold' : '500'}}>
              {item?.city}
              {/* {' '}{item?.lead_id} */}
            </Text>
          </Text>
        </View>

        <View
          style={[
            styles.timeRowInner,
            {marginLeft: DIMENSIONS.SCREEN_WIDTH * 0.12},
          ]}>
          <Clock />
          <Text
            style={{
              color: item?.process != 'opened' ? COLORS.BLACK : COLORS.INACTIVE,
              fontFamily: FONTS.ROBOTO_BOLD,
              fontSize: 12,
              fontWeight: '500',
              marginLeft: 5,
            }}>
            {moment().from(moment(item?.created_at), true)}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <Header showRightButton={false} headerName="Meldingen" goToTabs />
      <FlatList
        data={data}
        renderItem={RenderItem}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={{paddingBottom: 50}}
        initialNumToRender={data?.length} // render all items initially
        maxToRenderPerBatch={data?.length}
        windowSize={Math.max(data?.length, 5)}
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
              Er zijn nog geen meldingen beschikbaar
            </Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refresh}
            colors={[COLORS.DARK_BLUE]}
            onRefresh={getNotificationsList}
          />
        }
      />
      <TouchableOpacity style={styles.filter} onPress={MarkReadAPI}>
        <Image
          source={require('../assets/images/DoubleTick.png')}
          style={{
            width: 22,
            height: 22,
            resizeMode: 'contain',
          }}
        />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default NotificationsList;

const styles = StyleSheet.create({
  timeRowInner: {
    flexDirection: 'row',
    alignItems: 'center',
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
    bottom: DIMENSIONS.SCREEN_HEIGHT * 0.12,
    right: DIMENSIONS.SCREEN_WIDTH * 0.03,
  },
});
