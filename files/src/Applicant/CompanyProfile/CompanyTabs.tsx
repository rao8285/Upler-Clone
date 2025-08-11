import React, {FC, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import {navigationRef} from '../../../../App';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import Header from '../../../components/Header';
import {Worker} from '../../../assets/svgs/Worker';
import {DirectRequestsTab} from '../../../assets/svgs/DirectRequestsTab';
import {ProfileMenu} from '../../../assets/svgs/ProfileMenu';
import CompanyProfiles from '.';
import CompanyContact from './CompanyContact';

const Tab = createMaterialTopTabNavigator();

const CompanyTabs = ({navigation, route}: any) => {
  const {item} = route.params;
  console.log(item)
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <Header
        headerName={item.business_name}
        showRightButton={false}
        // noWidth={false}
      />

      <Tab.Navigator
        initialRouteName="CompanyProfiles"
        screenOptions={({navigation, route}) => ({
          tabBarIcon: ({focused, color}) => {
            return route.name == 'CompanyProfiles' ? (
              <ProfileMenu color={focused ? COLORS.DARK_BLUE : '#000'}  />
            ) : (
              <DirectRequestsTab color={focused ? COLORS.DARK_BLUE : '#000'} />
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
            width: '31%',
            marginHorizontal: 35,
          },
          tabBarStyle: {
            backgroundColor: '#FFFBFE',
            elevation: 3,
            height: 75,
          },
        })}>
        <Tab.Screen
          name="CompanyProfiles"
          component={CompanyProfiles}
          options={{
            tabBarLabel: 'Over bedrijf',
            tabBarActiveTintColor: COLORS.DARK_BLUE,
            tabBarInactiveTintColor: COLORS.INACTIVE,
          }}
          initialParams={{
            item: item
          }}
        />
        <Tab.Screen
          name="CompanyContact"
          component={CompanyContact}
          options={{
            tabBarLabel: 'Contact',
            tabBarActiveTintColor: COLORS.DARK_BLUE,
            tabBarInactiveTintColor: COLORS.INACTIVE,
          }}
          initialParams={{
            item: item
          }}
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

export default CompanyTabs;
