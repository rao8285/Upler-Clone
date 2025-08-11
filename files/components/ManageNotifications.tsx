import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import notifee, {
  AndroidBadgeIconType,
  AndroidImportance,
  AndroidVisibility,
  EventType,
} from '@notifee/react-native';
import {PLATFORM_IOS} from '../constants/DIMENSIONS';
import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {API} from '../api/api';
import Config from 'react-native-config';
import {setShowCodePush} from '../redux/actions';
// import {store} from '../redux/store';

const ManageNotifications = async () => {
  const channelId = await notifee.createChannel({
    id: 'Vakmangids',
    name: 'Vakmangids',
    sound: 'notification_sound',
    badge: true,
    vibration: true,
    bypassDnd: true,
    visibility: AndroidVisibility.PUBLIC,
    importance: AndroidImportance.HIGH,
  });

  // Display a notification
  const display = async (notification: any) => {
    console.log('NOTIFICATION', notification);

    if (notification.data?.secret_code == 61917222024) {
      await notifee.displayNotification({
        title: notification.notification.title,
        body: notification.notification.body,
        android: {
          channelId,
          // sound: 'notification_sound'
        },
        ios: {
          foregroundPresentationOptions: {
            badge: true,
            sound: true,
            banner: true,
            list: true,
          },
          sound: 'notification_sound.wav',
        },
      });
      // store.dispatch(setShowCodePush(true));
    } else {
      await notifee.displayNotification({
        title: notification.notification.title,
        body: notification.notification.body,
        android: {
          channelId,
          //   smallIcon: 'name-of-a-small-icon', // optional, defaults to 'ic_launcher'.
          // pressAction is needed if you want the notification to open the app when pressed
          badgeCount:
            notification.data?.badge ||
            notification?.notification?.android?.badge ||
            0,
          badgeIconType: AndroidBadgeIconType.LARGE,
          pressAction: {
            id: 'Lead_Button',
          },
          // sound: 'notification_sound'
        },
        ios: {
          categoryId: 'Lead_Button',
          foregroundPresentationOptions: {
            badge: true,
            sound: true,
            banner: true,
            list: true,
          },
          badgeCount:
            notification.data?.badge ||
            notification?.notification?.ios?.badge ||
            0,
          sound: 'notification_sound.wav',
        },
      });
      if (notification.data?.url) {
        await AsyncStorage.setItem('lead_id', notification.data?.lead_id);
      }
      getNotificationsList();
    }
  };

  const getNotificationsList = async () => {
    // setRefresh(true);
    axios.defaults.params = {
      key: Config.REACT_APP_API_KEY,
    };
    const userID = await AsyncStorage.getItem('userID');
    try {
      const res = await axios.get(API.NOTIFICATION_LIST + '/' + userID);
      //   if (res.data?.message != 'No notification available') {
      if (res.data?.message != 'No notification available') {
        console.log('USERIDDDDDDDD', res.data?.notificatioins?.length);
        // setRefresh(false);
        // setData(res.data?.notificatioins);
        const count = res.data?.notificatioins?.filter(
          (item: any) => item?.process != 'opened',
        )?.length;
        await notifee.setBadgeCount(count);
      } else {
      }
    } catch (error) {
      // setRefresh(false);
      console.log('NOTI LIST ERRRRRR', error);
    }
  };
  messaging().requestPermission();
  messaging().onMessage(async remoteMessage => display(remoteMessage));
  PLATFORM_IOS && (await notifee.requestPermission());
};

export default ManageNotifications;
