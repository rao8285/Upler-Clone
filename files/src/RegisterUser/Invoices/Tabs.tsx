import React, {FC, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import {CompanyDetailsTab} from '../../../assets/svgs/CompanyDetailsTab';
import {AccountsTab} from '../../../assets/svgs/AccountsTab';
import {navigationRef} from '../../../../App';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import Invoices from './Invoices';
import Header from '../../../components/Header';
import {SafeAreaView} from 'react-native-safe-area-context';
import RecentTransactions from './RecentTransactions';
import Restituties from './Restituties';
import {InvoicesTab} from '../../../assets/svgs/InvoicesTab';
import {RecentTransactionsTab} from '../../../assets/svgs/RecentTransactionsTab';
import {RestitutesTab} from '../../../assets/svgs/RestitutesTab';

const Tab = createMaterialTopTabNavigator();

const InvoiceTabs = () => {
  return (
    <SafeAreaView style={{flex: 1}}>
      <Header
        showRightButton={true}
        headerName="Facturen"
        onPress={() => navigationRef.navigate('InvoiceFAQ')}
        goToTabs={true}
      />

      <Tab.Navigator
        initialRouteName="Invoices"
        screenOptions={({navigation, route}) => ({
          tabBarIcon: ({focused, color}) => {
            return route.name == 'Invoices' ? (
              <InvoicesTab
                color={focused ? COLORS.DARK_BLUE : COLORS.INACTIVE}
              />
            ) : route.name == 'RecentTransactions' ? (
              <RecentTransactionsTab
                color={focused ? COLORS.DARK_BLUE : COLORS.INACTIVE}
              />
            ) 
            : (
              <RestitutesTab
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
            fontSize: 13.5,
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
            width: '21%',
            marginHorizontal: 25,
          },
          tabBarStyle: {
            backgroundColor: '#FFFBFE',
            elevation: 3,
            height: 75,
            width: 'auto'
          },
        })}>
        <Tab.Screen
          name="Invoices"
          component={Invoices}
          options={{
            tabBarLabel: 'Facturen',
            tabBarActiveTintColor: COLORS.DARK_BLUE,
            tabBarInactiveTintColor: COLORS.INACTIVE,
          }}
        />
        <Tab.Screen
          name="RecentTransactions"
          component={RecentTransactions}
          options={{
            tabBarLabel: 'Recente transacties',
            tabBarActiveTintColor: COLORS.DARK_BLUE,
            tabBarInactiveTintColor: COLORS.INACTIVE,
          }}
        />
        <Tab.Screen
          name="Restituties"
          component={Restituties}
          options={{tabBarLabel: 'Terugbetaling',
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

export default InvoiceTabs;
