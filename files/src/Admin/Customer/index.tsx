import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  SafeAreaView,
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import Header from '../../../components/Header';
import Orientation from 'react-native-orientation-locker';
import axios from 'axios';
import Config from 'react-native-config';
import {ADMIN_API} from '../../../api/api';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {EyeIcon} from '../../../assets/svgs/EyeIcon';
import {EditSVG} from '../../../assets/svgs/EditSVG';
import {Worker} from '../../../assets/svgs/Worker';
import Applicant from './Applicant';
import User from './User';
import {HeaderQ} from '../../../assets/svgs/HeaderQ';
import {navigationRef} from '../../../../App';
import LogoSmall from '../../../assets/svgs/logoSmall';
import { Customers_user } from '../../../assets/svgs/Customers_user';
import { Customers_applicant } from '../../../assets/svgs/Customers_applicant';

const Tab = createMaterialTopTabNavigator();

const Customer = () => {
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
      {/* {loader ? (
        <View style={{alignItems: 'center', justifyContent: 'center'}}>
          <ActivityIndicator color={COLORS.LIGHT_BLUE} size="large" />
          <Text style={{}}>Loading ...</Text>
        </View>
      ) : ( */}
        <Tab.Navigator
          initialRouteName="User"
          screenOptions={({navigation, route}) => ({
            tabBarIcon: ({focused, color}) => {
              return route.name == 'User' ? (
                <Customers_user color={focused ? COLORS.DARK_BLUE : COLORS.INACTIVE} />
              ) : (
                <Customers_applicant color={focused ? COLORS.DARK_BLUE : COLORS.INACTIVE} />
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
            name="User"
            component={User}
            options={{
              tabBarLabel: 'Register User',
              tabBarActiveTintColor: COLORS.DARK_BLUE,
              tabBarInactiveTintColor: COLORS.INACTIVE,
            }}
          />
          <Tab.Screen
            name="Applicant"
            component={Applicant}
            options={{
              tabBarLabel: 'Applicant',
              tabBarActiveTintColor: COLORS.DARK_BLUE,
              tabBarInactiveTintColor: COLORS.INACTIVE,
            }}
          />
        </Tab.Navigator>
      {/* )} */}
    </SafeAreaView>
  );
};

export default Customer;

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
});
