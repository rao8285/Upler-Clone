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
import ViewRequest from './ViewRequest';
import EditRequest from './EditRequest';
import Interest from './Interest';
import {EyeIcon} from '../../../assets/svgs/EyeIcon';
import {EditSVG} from '../../../assets/svgs/EditSVG';
import {Worker} from '../../../assets/svgs/Worker';

const Tab = createMaterialTopTabNavigator();

const EditRequestsTabs = ({navigation, route}: any) => {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <Header showRightButton={false} headerName="Bekijk aanvraag" />

      <Tab.Navigator
        initialRouteName="ViewRequest"
        screenOptions={({navigation, route}) => ({
          tabBarIcon: ({focused, color}) => {
            return route.name == 'ViewRequest' ? (
              <EyeIcon color={focused ? COLORS.DARK_BLUE : COLORS.INACTIVE} />
            ) : route.name == 'EditRequest' ? (
              <EditSVG color={focused ? COLORS.DARK_BLUE : COLORS.INACTIVE} />
            ) : (
              <Worker color={focused ? COLORS.DARK_BLUE : COLORS.INACTIVE} />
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
            width: '21%',
            marginHorizontal: 25,
          },
          tabBarStyle: {
            backgroundColor: '#FFFBFE',
            elevation: 3,
            height: 80,
          },
        })}>
        <Tab.Screen
          name="ViewRequest"
          component={ViewRequest}
          options={{
            tabBarLabel: 'Bekijk Aanvraag',
            tabBarActiveTintColor: COLORS.DARK_BLUE,
            tabBarInactiveTintColor: COLORS.INACTIVE,
          }}
          initialParams={{
            data: route.params.data,
            mainCategory: route.params.mainCategory,
          }}
        />
        <Tab.Screen
          name="EditRequest"
          component={EditRequest}
          options={{
            tabBarLabel: 'Verzoek Bewerken',
            tabBarActiveTintColor: COLORS.DARK_BLUE,
            tabBarInactiveTintColor: COLORS.INACTIVE,
          }}
          initialParams={{
            data: route.params.data,
            mainCategory: route.params.mainCategory,
          }}
        />
        <Tab.Screen
          name="Interest"
          component={Interest}
          options={{
            tabBarLabel: 'Interesse van bedrijven',
            tabBarActiveTintColor: COLORS.DARK_BLUE,
            tabBarInactiveTintColor: COLORS.INACTIVE,
          }}
          initialParams={{
            data: route.params.data,
            mainCategory: route.params.mainCategory,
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

export default EditRequestsTabs;
