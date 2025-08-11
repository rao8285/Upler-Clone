
import {
  ActivityIndicator,
  FlatList,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import Header from '../../../components/Header';
import Orientation from 'react-native-orientation-locker';
import axios from 'axios';
import Config from 'react-native-config';
import Toast from 'react-native-toast-message';
import {ADMIN_API} from '../../../api/api';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {EyeIcon} from '../../../assets/svgs/EyeIcon';
import {EditSVG} from '../../../assets/svgs/EditSVG';
import {Worker} from '../../../assets/svgs/Worker';
import Normal from './Normal';
import Subscription from './Subscription';
import LogoSmall from '../../../assets/svgs/logoSmall';
import { Refund_normal } from '../../../assets/svgs/Refunds_normal';
import { Refund_subs } from '../../../assets/svgs/Refunds_subs';

const Tab = createMaterialTopTabNavigator();

const AdminRefunds = () => {
  const [loader, setLoader] = useState(false);

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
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
      <TouchableOpacity
        onPress={() => null}
        style={{
          width: DIMENSIONS.SCREEN_WIDTH * 0.3,
          alignItems: 'flex-end',
          justifyContent: 'center',
          paddingRight: 10,
        }}>
        {/* <HeaderQ /> */}
      </TouchableOpacity>
      </TouchableOpacity>
      {loader ? (
        <View style={{alignItems: 'center', justifyContent: 'center'}}>
          <ActivityIndicator color={COLORS.LIGHT_BLUE} size="large" />
          <Text style={{}}>Loading ...</Text>
        </View>
      ) : (
        <Tab.Navigator
          // initialRouteName="ViewSpam"
          screenOptions={({navigation, route}) => ({
            tabBarIcon: ({focused, color}) => {
              return route.name == 'Normal' ? (
                <Refund_normal color={focused ? COLORS.DARK_BLUE : COLORS.INACTIVE} />
              ) : (
                <Refund_subs color={focused ? COLORS.DARK_BLUE : COLORS.INACTIVE} />
              );
            },
            tabBarShowIcon: true,
            tabBarShowLabel: true,
            tabBarLabelStyle: {
              fontFamily: FONTS.ROBOTO_BOLD,
              fontSize: 14,
              fontWeight: '700',
              lineHeight: 15,
              letterSpacing: 0.1,
              textTransform: 'none',
            },
            tabBarIndicatorStyle: {
              height: 3,
              // marginTop: 5,
              borderTopLeftRadius: 10,
              borderTopRightRadius: 10,
              backgroundColor: COLORS.DARK_BLUE,
              width: '35%',
              marginHorizontal: 35,
            },
            tabBarStyle: {
              backgroundColor: 'white',
              elevation: 3,
              height: 75,
            },
          })}>
          <Tab.Screen
            name="Normal"
            component={Normal}
            options={{
              tabBarLabel: 'Normal Refund',
              tabBarActiveTintColor: COLORS.DARK_BLUE,
              tabBarInactiveTintColor: COLORS.INACTIVE,
            }}
          />
          <Tab.Screen
            name="Subscription"
            component={Subscription}
            options={{
              tabBarLabel: 'Subscription Refund',
              tabBarActiveTintColor: COLORS.DARK_BLUE,
              tabBarInactiveTintColor: COLORS.INACTIVE,
            }}
          />
        </Tab.Navigator>
      )}
    </SafeAreaView>
  );
};

export default AdminRefunds;

const styles = StyleSheet.create({
  headerText: {
    color: COLORS.BLACK,
    fontSize: 14,
    padding: 10,
    textAlign: 'center',
    borderWidth: 0.7,
    borderColor: COLORS.INACTIVE,
  },
  img: {
    height: 30,
    width: 30,
    marginVertical: 10,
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