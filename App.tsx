//import liraries
// @ts-ignore
import 'deprecated-react-native-prop-types';

import React, { Profiler, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  PermissionsAndroid,
  Platform,
} from 'react-native';

import {
  CommonActions,
  NavigationContainer,
  TabActions,
  useNavigation,
} from '@react-navigation/native';
import { createNavigationContainerRef } from '@react-navigation/native';
import Toast, { BaseToast, ErrorToast } from 'react-native-toast-message';
import { COLORS } from './files/constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DIMENSIONS, PLATFORM_IOS } from './files/constants/DIMENSIONS';
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { Modal } from 'react-native';
import * as Progress from 'react-native-progress';
import { persistor } from './files/redux/store';
import { setLogout, setSelectedLanguageContext } from './files/redux/actions';
import { useDispatch, useSelector } from 'react-redux';

import { DH, EN } from './files/utils';
import Router from './files/navigation/Router';

export const navigationRef = createNavigationContainerRef();

// create a component
const App = () => {
  // const [loading, setLoading] = useState(true);
  const [initialRoute, setInitialRoute] = useState('Home');
const isAuthorized = useSelector(state => state.isAuthorized);
  const dispatch = useDispatch();
  const checkToken = async () => {
    const fcmToken = await messaging().getToken();
    if (fcmToken) {
      console.log('fcmToken', fcmToken, Platform.OS);
      await AsyncStorage.setItem('fcmToken', fcmToken);
    }
  };
  useEffect(() => {
    dispatch(setSelectedLanguageContext(DH));
    // SplashScreen.hide();
    // checkToken();
    PLATFORM_IOS
      ? request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE).then(result => {
          if (result === RESULTS.GRANTED) {
            console.log('Location permission granted');
          } else {
            console.log('Location permission denied');
          }
        })
      : getAndroidLocation();
  }, []);

  const getAndroidLocation = async () => {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
    );
    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      console.log('You can use the Location');
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log('You can use the Location');
      } else {
        console.log('Location permission denied');
      }
    } else {
      console.log('Location permission denied');
    }
  };

  const toastConfig = {
    success: (props: any) => (
      <BaseToast
        {...props}
        style={{ borderLeftColor: 'pink' }}
        contentContainerStyle={{ paddingHorizontal: 15 }}
        text1Style={{
          fontSize: 15,
          fontWeight: '400',
        }}
      />
    ),

    error: (props: any) => (
      <ErrorToast
        {...props}
        text1Style={{
          fontSize: 17,
        }}
        text2Style={{
          fontSize: 15,
        }}
      />
    ),

    iPhone: ({ text1, props }: any) => (
      <View
        style={{
          height: props.numberLines ? props.numberLines * 30 : 40,
          width: '90%',
          backgroundColor: COLORS.LIGHT_BLUE,
          flexDirection: 'row',
          justifyContent: 'center',
          alignSelf: 'center',
          alignItems: 'center',
          elevation: 1,
          borderRadius: 10,
          padding: 5,
          borderColor: COLORS.LIGHT_BLUE,
          borderWidth: 1,
        }}
      >
        <Image
          source={require('./files/assets/images/unnamed.png')}
          style={{ height: 25, width: 25, marginRight: 10 }}
        />
        <Text
          numberOfLines={props.numberLines ? props.numberLines : 1}
          style={{
            color: props.color ? props.color : COLORS.BLACK,
            fontWeight: props.weight ? props.weight : 'normal',
            fontSize: 14,
            lineHeight: 20,
            width: '80%',
          }}
        >
          {text1}
        </Text>
      </View>
    ),
  };
  const linking = {
    prefixes: [
      'https://testcrm.vakmangids.be/',
      'https://leads.vakmangids.com/',
    ],
    config: {
      screens: {
        Home: 'home',
        LinkLeads: 'LinkLeads/:lead_id', // Define a dynamic route parameter for the Profile screen
      },
    },
  };


  useEffect(() => {
  if (!isAuthorized && navigationRef.isReady()) {
    navigationRef.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  }
}, [isAuthorized]);
  return (
    <>
      <NavigationContainer ref={navigationRef} linking={linking}>
        <Router />
      </NavigationContainer>
      <Toast position="bottom" config={toastConfig} />
    </>
  );
};

export default App;
