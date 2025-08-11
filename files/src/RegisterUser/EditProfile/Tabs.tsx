import React, {FC, useEffect} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import {CompanyDetailsTab} from '../../../assets/svgs/CompanyDetailsTab';
import {AccountsTab} from '../../../assets/svgs/AccountsTab';
import {navigationRef} from '../../../../App';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import CompanyDetails from './CompanyDetails';
import Header from '../../../components/Header';
import {SafeAreaView} from 'react-native-safe-area-context';
import Accounts from './Accounts';

const Tab = createMaterialTopTabNavigator();

const ProfileTabs = () => {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE,}}>
      <Header showRightButton={false} headerName="Profiel Aanpassen" goToTabs={true} />

      <Tab.Navigator
        initialRouteName="CompanyDetails"
        screenOptions={({navigation, route}) => ({
          tabBarIcon: ({focused, color}) => {
            return route.name == 'CompanyDetails' ? (
              // return (
              <CompanyDetailsTab
                color={focused ? COLORS.DARK_BLUE : COLORS.INACTIVE}
              />
            ) : (
              <AccountsTab
                color={focused ? COLORS.DARK_BLUE : COLORS.INACTIVE}
              />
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
            backgroundColor: '#FFFBFE',
            elevation: 3,
            height: 70,
          },
        })}>
        <Tab.Screen
          name="CompanyDetails"
          component={CompanyDetails}
          options={{tabBarLabel: 'Bedrijfsgegevens',
          tabBarActiveTintColor: COLORS.DARK_BLUE,
          tabBarInactiveTintColor: COLORS.INACTIVE}}
        />
        <Tab.Screen
          name="Accounts"
          component={Accounts}
          options={{tabBarLabel: 'Instellingen',
          tabBarActiveTintColor: COLORS.DARK_BLUE,
          tabBarInactiveTintColor: COLORS.INACTIVE}}
        />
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
});

export default ProfileTabs;
