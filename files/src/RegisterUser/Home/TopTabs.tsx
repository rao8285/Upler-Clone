import React, {FC, useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Linking,
} from 'react-native';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import {navigationRef} from '../../../../App';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import Home from '.';
import DirectRequests from '../DirectRequests';
import FreeCredits from '../FreeCredits';
import MyRequests from '../MyRequests';
import HomeTab from '../../../assets/svgs/HomeTab';
import {DirectRequestsTab} from '../../../assets/svgs/DirectRequestsTab';
import {BusinessDetails} from '../../../assets/svgs/BusinessDetails';
import FreeTab from '../../../assets/svgs/FreeTab';
// import {SafeAreaView} from 'react-native-safe-area-context';
import LogoSmall from '../../../assets/svgs/logoSmall';
import {HeaderQ} from '../../../assets/svgs/HeaderQ';
import FreeLeads from './FreeLeads';
import {useSelector} from 'react-redux';
import {NotificationDot} from '../../../assets/svgs/NotificationDot';
import notifee, {EventType} from '@notifee/react-native';
import {PLATFORM_IOS} from '../../../constants/DIMENSIONS';
import {useFocusEffect, useIsFocused} from '@react-navigation/native';
import axios from 'axios';
import Config from 'react-native-config';
import {API} from '../../../api/api';

const Tab = createMaterialTopTabNavigator();

const TopTabs = () => {
  const [notificationsCount, setNotificationsCount] = useState(0);
  const [tabName, setTabName] = useState('');
  const {currentPlan, userID} = useSelector((state: any) => state);
  const focused = useIsFocused();
  useFocusEffect(
    useCallback(() => {
      notifee
        .getBadgeCount()
        .then(count =>
          count > 0 ? setNotificationsCount(count) : getNotificationsList(),
        );
    }, [focused]),
  );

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
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <StatusBar backgroundColor={COLORS.WHITE} barStyle={'dark-content'} />
      {/* {showAppLogo && ( */}
      <TouchableOpacity
        onPress={() => null}
        activeOpacity={1}
        onLongPress={() => {
          Linking.openURL('https://leads.vakmangids.com/');
        }}
        style={[
          styles.timeRowInner,
          // {transform: [{translateY: showAppLogo}]}
        ]}>
        <LogoSmall />
        <View
          style={{
            width: DIMENSIONS.SCREEN_WIDTH * 0.3,
            flexDirection: 'row',
            justifyContent: 'space-around',
            alignSelf: 'center',
            alignItems: 'flex-end',
          }}>
       
          <TouchableOpacity
            onPress={() => navigationRef.navigate('NotificationsList')}>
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
          <TouchableOpacity onPress={() => navigationRef.navigate('FAQ')}>
            <HeaderQ />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
      {/* <Button
              bgColor="white"
              onPress={() => navigation.navigate('FAQ')}
              textStyle={{
                fontSize: 12,
                fontFamily: FONTS.ROBOTO_BOLD,
                color: COLORS.BLACK,
              }}
              text="Hoe werkt het?"
            /> */}
      {/* )} */}
      <Tab.Navigator
        initialRouteName="Home"
        screenOptions={({navigation, route}) => ({
          // tabBarScrollEnabled: true,
          animationEnabled: true,
          tabBarIcon: ({focused, color}) => {
            return route.name == 'Home' ? (
              <HomeTab color={focused ? COLORS.DARK_BLUE : '#000'} />
            ) : route.name == 'DirectRequests' ? (
              <DirectRequestsTab color={focused ? COLORS.DARK_BLUE : '#000'} />
            ) : // ) : route.name == 'MyRequests' ? (
            //   <BusinessDetails color={focused ? COLORS.DARK_BLUE : '#000'} />
            route.name == 'FreeRequests' ? (
              <FreeTab color={focused ? COLORS.DARK_BLUE : '#000'} />
            ) : null;
          },
          // tabBarLabel: ({focused, color}) => {
          //   return (
          //     <Text
          //       style={{
          //         color: focused ? COLORS.DARK_BLUE : COLORS.INACTIVE,
          //         fontFamily: FONTS.ROBOTO_BOLD,
          //         fontSize: 14,
          //         fontWeight: '500',
          //         lineHeight: 20,
          //         textTransform: 'capitalize'
          //       }}>
          //       {route.name}
          //     </Text>
          //   );
          // },
          tabBarShowIcon: true,
          tabBarShowLabel: true,
          tabBarLabelStyle: {
            fontFamily: FONTS.ROBOTO_BOLD,
            fontSize: 14,
            fontWeight: '700',
            lineHeight: 15,
            letterSpacing: 0.1,
            textTransform: 'capitalize',
          },
          tabBarIndicatorStyle: {
            height: 3,
            // marginTop: 5,
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
            backgroundColor: COLORS.DARK_BLUE,
            // width: currentPlan.user_id == userID ? '15%' : '35%',
            // marginHorizontal: 30,
            // alignSelf: 'center'
          },
          tabBarStyle: {
            backgroundColor: COLORS.WHITE,
            elevation: 3,
            height: 75,
            width: 'auto',
          },
        })}>
        <Tab.Screen
          name="Home"
          component={Home}
          // initialParams={{
          //   setShowAppLogo: setShowAppLogo,
          //   showAppLogo: showAppLogo,
          // }}
          options={{
            tabBarLabel: 'Alle Leads',
            tabBarActiveTintColor: COLORS.DARK_BLUE,
            tabBarInactiveTintColor: COLORS.INACTIVE,
          }}
        />
        <Tab.Screen
          name="DirectRequests"
          component={DirectRequests}
          options={{
            tabBarLabel: 'Directe leads',
            tabBarActiveTintColor: COLORS.DARK_BLUE,
            tabBarInactiveTintColor: COLORS.INACTIVE,
          }}
        />
        {currentPlan && currentPlan.user_id == userID && (
          <Tab.Screen
            name="FreeRequests"
            component={FreeLeads}
            options={{
              tabBarLabel: 'Gratis leads',
              tabBarActiveTintColor: COLORS.DARK_BLUE,
              tabBarInactiveTintColor: COLORS.INACTIVE,
            }}
          />
        )}
        {/* <Tab.Screen
          name="MyRequests"
          component={MyRequests}
          options={{tabBarLabel: 'Gekochte leads'}}
        /> */}
      </Tab.Navigator>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFBFE',
    width: DIMENSIONS.SCREEN_WIDTH,
    padding: 10,
    paddingBottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    elevation: 3,
  },
  text: {
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
  },
  timeRowInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: 10,
    paddingVertical: 20,
    backgroundColor: COLORS.WHITE,
    elevation: 5,
  },
});

export default TopTabs;
