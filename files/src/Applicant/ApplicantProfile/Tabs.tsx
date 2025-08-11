import React, {FC, useEffect} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import {navigationRef} from '../../../../App';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import AccountDetails from './AccountDetails';
import AccountResetPassword from './AccountResetPassword';
import {ContactMenu} from '../../../assets/svgs/ContactMenu';
import {Security} from '../../../assets/svgs/Security';

const Tab = createMaterialTopTabNavigator();

const ApplicantProfileTabs = () => {
  return (
    <Tab.Navigator
      initialRouteName="AccountDetails"
      screenOptions={({navigation, route}) => ({
        tabBarIcon: ({focused, color}) => {
          return route.name == 'AccountDetails' ? (
            // return (
            <ContactMenu color={focused ? COLORS.DARK_BLUE : COLORS.INACTIVE} />
          ) : (
            <Security color={focused ? COLORS.DARK_BLUE : COLORS.INACTIVE} />
          );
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
          lineHeight: 20,
          letterSpacing: 0.1,
          textTransform: 'capitalize',
        },
        tabBarIndicatorStyle: {
          height: 3,
          // marginTop: 5,
          borderTopLeftRadius: 10,
          borderTopRightRadius: 10,
          backgroundColor: COLORS.DARK_BLUE,
          width: '40%',
          marginHorizontal: 25,
        },
        tabBarStyle: {
          backgroundColor: COLORS.WHITE,
          elevation: 3,
          height: 85,
          // borderColor: '#EDEDED',
          // borderBottomWidth: 1
        },
      })}>
      <Tab.Screen
        name="AccountDetails"
        component={AccountDetails}
        options={{
          tabBarLabel: 'Uw contactgegevens',
          tabBarActiveTintColor: COLORS.DARK_BLUE,
          tabBarInactiveTintColor: COLORS.INACTIVE
        }}
      />
      <Tab.Screen
        name="AccountResetPassword"
        component={AccountResetPassword}
        options={{
          tabBarLabel: 'Wachtwoord resetten',
          tabBarActiveTintColor: COLORS.DARK_BLUE,
          tabBarInactiveTintColor: COLORS.INACTIVE
        }}
      />
    </Tab.Navigator>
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
});

export default ApplicantProfileTabs;
