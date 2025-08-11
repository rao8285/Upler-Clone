import React, {useState} from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Text,
  StatusBar,
} from 'react-native';
import {COLORS, DIMENSIONS, FONTS} from '../constants';
import HomeTab from '../assets/svgs/HomeTab';
import {DirectRequestsTab} from '../assets/svgs/DirectRequestsTab';
import {MenuTab} from '../assets/svgs/MenuTab';
import {PaymentsTab} from '../assets/svgs/PaymentsTab';
import {BusinessDetails} from '../assets/svgs/BusinessDetails';
import Menu from '../src/RegisterUser/Menu';
import {PLATFORM_IOS} from '../constants/DIMENSIONS';
import {Leads} from '../assets/svgs/Leads';
import ProfileTabs from '../src/RegisterUser/EditProfile/Tabs';
import {ProfileMenu} from '../assets/svgs/ProfileMenu';
import {Subscription} from '../assets/svgs/Subscription';
import {ApplicantRequestsTab} from '../assets/svgs/ApplicantRequestsTab';
import {ApplicantProfileTab} from '../assets/svgs/ApplicantProfileTab';
import {SearchRegisterUserTab} from '../assets/svgs/SearchRegisterUserTab';
// import Menu from '../src/RegisterUser/Menu';

const ApplicantBottomTabBar = ({
  state,
  descriptors,
  navigation,
  onIndexChange,
}: any) => {
  const [openMenu, setOpenMenu] = useState(false);
  const [lastActiveTab, setLastActiveTab] = useState(0);

  return (
    <>
      <StatusBar backgroundColor={COLORS.WHITE} />
      <View style={styles.tabContainer}>
        {state.routes.map((route: any, index: number) => {
          const {options} = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;

          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
              // state.index == 4
              //   ? setOpenMenu(!openMenu)
              //   : navigation.navigate(route.name);
            }
          };

          const icon = options.tabBarIcon
            ? options.tabBarIcon({focused: isFocused})
            : null;

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={[styles.tabButton, {width: DIMENSIONS.SCREEN_WIDTH / 3}]}>
              <View
                style={{
                  height: 30,
                  width: 50,
                  borderRadius: 20,
                  backgroundColor:
                    isFocused && !openMenu
                      ? COLORS.ACTIVE_TAB
                      : COLORS.LIGHT_BLUE,
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 10,
                }}>
                {route.name == 'ApplicantRequestsStack' ? (
                  <ApplicantRequestsTab />
                ) : route.name == 'SearchRegisterUserStack' ? (
                  <SearchRegisterUserTab />
                ) : route.name == 'ApplicantProfile' ? (
                  <ApplicantProfileTab />
                ) : null}
              </View>
              <Text
                style={{
                  color:
                    isFocused && !openMenu
                      ? COLORS.DARK_BLACK
                      : 'rgba(73, 69, 79, 1)',
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontSize: 11,
                  lineHeight: 16,
                  letterSpacing: 0.5,
                  fontWeight: isFocused && !openMenu ? '700' : '400',
                  textAlign: 'center',
                }}>
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: 'row',
    height: 66,
    elevation: 8,
    backgroundColor: COLORS.LIGHT_BLUE,
    marginBottom: PLATFORM_IOS ? 20 : 0,
    paddingLeft: 5,
  },
  tabButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ApplicantBottomTabBar;
