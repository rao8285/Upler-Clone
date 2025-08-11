/**
 * @format
 */
// @ts-ignore
import 'deprecated-react-native-prop-types';

import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  AppRegistry,
  Linking,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import App, { navigationRef } from './App';
import { name as appName } from './app.json';
import { Provider, useDispatch } from 'react-redux';

import { PersistGate } from 'redux-persist/integration/react';
import { PLATFORM_IOS } from './files/constants/DIMENSIONS';
import messaging from '@react-native-firebase/messaging';
import Notifications from './files/components/ManageNotifications';
import notifee, { EventType } from '@notifee/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  PERMISSIONS,
  RESULTS,
  request,
  requestMultiple,
} from 'react-native-permissions';
import Orientation from 'react-native-orientation-locker';
import { persistor, store } from './files/redux/store';

notifee.setBadgeCount(1);
notifee.onBackgroundEvent(async notification => {
  const { pressAction } = notification.detail;
  const url = await AsyncStorage.getItem('lead_id');
  console.log('User Backpressed an action with the id: ', notification);
  if (
    EventType.PRESS == 1 &&
    pressAction.id === 'default' &&
    notification.detail.notification.data?.secret_code == 61917222024
  ) {
    console.log('APP UPDATE NOTIFICATION');
  } else if (EventType.PRESS == 1 && pressAction.id === 'default') {
    // For iOS
    // navigationRef.navigate('LinkLeads',{id: 115952})
    // navigationRef.navigate('LinkLeads', {id: url});
    if (url != undefined || url != null)
      navigationRef.navigate('LinkLeads', { id: url });
    else
      navigationRef.navigate('LinkLeads', {
        id: notification.detail.notification.data?.lead_id,
      });
    // getLeads();
    // navigationRef.navigate('BottomTabs');
  } else if (EventType.PRESS == 1 && pressAction.id === 'Lead_Button') {
    // navigationRef.navigate('LinkLeads',{id: 115952})
    navigationRef.navigate('LinkLeads', { id: url });
    // getLeads();
    // navigationRef.navigate('BottomTabs');
  }
});

notifee.onForegroundEvent(async notification => {
  const { pressAction } = notification.detail;
  const url = await AsyncStorage.getItem('lead_id');
  // console.log(
  //   'User pressed an action with the id: ',
  //   notification.detail.notification.data,
  //   url,
  // );
  if (
    EventType.PRESS == 1 &&
    pressAction.id === 'default' &&
    notification.detail.notification.data?.secret_code == 61917222024
  ) {
    console.log('APP UPDATE NOTIFICATION');
  } else if (EventType.PRESS == 1 && pressAction.id === 'default') {
    // For iOS
    // navigationRef.navigate('LinkLeads',{id: 115952})
    if (url != undefined || url != null)
      navigationRef.navigate('LinkLeads', { id: url });
    else
      navigationRef.navigate('LinkLeads', {
        id: notification.detail.notification.data?.lead_id,
      });
    // getLeads();
    // navigationRef.navigate('BottomTabs');
  } else if (EventType.PRESS == 1 && pressAction.id === 'Lead_Button') {
    // navigationRef.navigate('LinkLeads',{id: 115952})
    navigationRef.navigate('LinkLeads', { id: url });
    // getLeads();
    // navigationRef.navigate('BottomTabs');
  }
});
// Handle deep links when the app starts

messaging().onNotificationOpenedApp(remoteMessage => {
  console.log(
    'Notification caused app to open from background state:',
    remoteMessage,
  );
  if (remoteMessage.data?.url) {
    handleDeepLink({ url: remoteMessage.data?.url });
  }
});
export const handleDeepLink = async ({ url }) => {
  console.warn('DYANIMC================', url);
  // // Extract the path and query params from the URL
  // const { path, queryParams } = Linking.parse(url);
  // // Navigate to the corresponding screen based on the path
  // if (path === 'LinkLeads') {
  //   const { lead_id } = queryParams;
  //   navigationRef.navigate('LinkLeads', {id: lead_id});
  // }
  const login = await AsyncStorage.getItem('isAuthorized');
  const parts = url.split('/');

  // The dynamic part is the last segment of the URL
  const dynamicPart =
    url.includes('testcrm.vakmangids.be/view-lead') ||
    url.includes('leads.vakmangids.com/view-lead') ||
    url.includes('testcrm.vakmangids.be/LinkLeads') ||
    url.includes('leads.vakmangids.com/LinkLeads')
      ? parts[parts.length - 1]
      : -1;
  const referral = url.includes('token=') ? url.split('=') : null;
  if (
    url.includes('testcrm.vakmangids.be/view-lead') ||
    url.includes('leads.vakmangids.com/view-lead')
  ) {
    await AsyncStorage.setItem('Whatsapp', 'true');
  }
  if (referral != null) {
    await AsyncStorage.setItem('referralToken', referral[referral.length - 1]);
    navigationRef.navigate('Register1');
  }
  console.log(dynamicPart, parts);
  if (dynamicPart != -1) {
    await AsyncStorage.setItem('externalID', dynamicPart);
    // setTimeout(() => {
    navigationRef.navigate('LinkLeads', { id: dynamicPart });
  }
  if (url.includes('whatsapp')) {
    await AsyncStorage.setItem('whatsapp', 'true');
  }
  if (url.includes('lead_subscription')) {
    navigationRef.navigate('Subscription');
  }
  // console.warn(unsubscibe);
};

// export const requestUserPermission = async () => {
//   if (Platform.OS == 'android') {
//     if (Platform.Version >= 31) {
//       requestMultiple([
//         PERMISSIONS.ANDROID.POST_NOTIFICATIONS,
//         PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION,
//         PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
//       ]).then(async result => {
//         if (result['android.permission.POST_NOTIFICATIONS'] == 'granted') {
//           console.log('Notification permission granted');

//           await messaging().registerDeviceForRemoteMessages();
//           const fcmToken = await messaging().getToken();
//           // dispatch(setFcmToken(token));
//           if (fcmToken) {
//             console.log('Android token is', fcmToken);
//             await AsyncStorage.setItem('fcmToken', fcmToken);
//           }
//         } else {
//           console.log('Notification permission denied');
//           await messaging().registerDeviceForRemoteMessages();
//           const fcmToken = await messaging().getToken();
//           // dispatch(setFcmToken(token));
//           if (fcmToken) {
//             console.log('Android token is', fcmToken);
//             await AsyncStorage.setItem('fcmToken', fcmToken);
//           }
//         }
//         if (result['android.permission.ACCESS_FINE_LOCATION'] == 'granted') {
//           console.log('FINE permission granted');
//         } else {
//           console.log('FINE permission denied');
//         }
//       });
//     } else {
//       requestMultiple([
//         PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION,
//         PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
//       ]).then(async result => {
//         if (result['android.permission.ACCESS_FINE_LOCATION'] == 'granted') {
//           console.log('FINE permission granted');
//         } else {
//           console.log('FINE permission denied');
//         }
//       });
//       await messaging().registerDeviceForRemoteMessages();
//       const fcmToken = await messaging().getToken();
//       // dispatch(setFcmToken(token));
//       if (fcmToken) {
//         console.log('Android token is', fcmToken);
//         await AsyncStorage.setItem('fcmToken', fcmToken);
//       }
//     }
//   } else {
//     const authStatus = await messaging().requestPermission();
//     request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE).then(result => {
//       if (result === RESULTS.GRANTED) {
//         console.log('Location permission granted');
//       } else {
//         console.log('Location permission denied');
//       }
//     });
//     const enabled =
//       authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
//       authStatus === messaging.AuthorizationStatus.PROVISIONAL;

//     if (enabled) {
//       await messaging().registerDeviceForRemoteMessages();
//       fcmToken = await messaging().getToken();
//       // dispatch(setFcmToken(token));
//       if (fcmToken) {
//         console.log('Ios token is', fcmToken);
//         await AsyncStorage.setItem('fcmToken', fcmToken);
//       }
//     }
//   }
// };

export const requestUserPermission = async () => {
  try {
    if (Platform.OS === 'android') {
      // Common permissions for all Android versions
      const androidPermissions = [
        PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION,
        PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
        PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE,
        PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE,
      ];

      // Add notification permission for Android 13+
      if (Platform.Version >= 33) {
        androidPermissions.push(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);
      }

      // Request all permissions
      const result = await requestMultiple(androidPermissions);

      // Handle results
      console.log('Location permissions:', {
        coarse: result[PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION],
        fine: result[PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION]
      });

      if (Platform.Version >= 33) {
        console.log('Notification permission:', 
          result[PERMISSIONS.ANDROID.POST_NOTIFICATIONS]);
      }

    } else {
      // iOS implementation
      const authStatus = await messaging().requestPermission();
      const locationStatus = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
      
      console.log('iOS permissions:', {
        notifications: authStatus,
        location: locationStatus
      });
    }

    // Handle FCM token (common for both platforms)
    await messaging().registerDeviceForRemoteMessages();
    const fcmToken = await messaging().getToken();
    
    if (fcmToken) {
      console.log(`${Platform.OS} FCM token:`, fcmToken);
      await AsyncStorage.setItem('fcmToken', fcmToken);
    }

  } catch (error) {
    console.error('Error in requestUserPermission:', error);
  }
};


Notifications();
messaging().getInitialNotification(async remoteMessage => {
  console.log(
    'Notification caused app to open from QUIT state:',
    remoteMessage,
  );
  if (remoteMessage.data?.url) {
    handleDeepLink({ url: remoteMessage.data?.url });
  }
});
messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('Message handled in the background!', remoteMessage);
  if (remoteMessage.data?.url) {
    handleDeepLink({ url: remoteMessage.data?.url });
  }
  // PushNotificationIOS.addNotificationRequest(remoteMessage)
});

const AppRedux = () => {
  Linking.addEventListener('url', handleDeepLink);
  useEffect(() => {
    Orientation.lockToPortrait();
    initialURL();
    requestUserPermission();
    async () => {
      await notifee.setNotificationCategories([
        {
          id: 'Lead_Button',
          actions: [
            {
              id: 'Lead_Button',
              title: 'Open',
              // Trigger the app to open in the foreground
              foreground: true,
            },
          ],
        },
      ]);
    };
  }, []);
  const initialURL = async () => {
    const initialURL = await Linking.getInitialURL();
    if (initialURL) handleDeepLink({ url: initialURL });
  };
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <App />
      </PersistGate>
    </Provider>
  );
};

AppRegistry.registerComponent(appName, () => AppRedux);
