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
import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import Menu from '../src/RegisterUser/Menu';

const CustomBottomTabBar = ({
  state,
  descriptors,
  navigation,
  onIndexChange,
}: any) => {
  const [openMenu, setOpenMenu] = useState(false);
  const [lastActiveTab, setLastActiveTab] = useState(0);
  const insets = useSafeAreaInsets();
  const isFocused2 = state.index === 4;
  return (
    <>
      <StatusBar backgroundColor={COLORS.WHITE} />
      <View style={styles.tabContainer}>
      
        {state.routes.map((route: any, index: number) => {
          if(route.name == 'Payments' && PLATFORM_IOS) return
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
                {route.name == 'HomeTabs' ? (
                  <Leads />
                ) : route.name == 'Subscription' ? (
                  <Subscription />
                ) : route.name == 'MyRequests' ? (
                  <BusinessDetails color={COLORS.BLACK} />
                ) : route.name == 'Payments' ? (
                  <PaymentsTab />
                ) : (
                  <MenuTab />
                )}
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
                  // letterSpacing: 0.5,
                  fontWeight: isFocused && !openMenu ? '700' : '400',
                  textAlign: 'center',
                }}>
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
        <TouchableOpacity
          // key={route.key}
          onPress={() => setOpenMenu(!openMenu)}
          style={styles.tabButton}>
          <View
            style={{
              height: 30,
              width: 50,
              borderRadius: 20,
              backgroundColor: openMenu ? COLORS.ACTIVE_TAB : COLORS.LIGHT_BLUE,
              alignItems: 'center',
              justifyContent: 'center',
              padding: 10,
            }}>
            <MenuTab />
          </View>
          <Text
            style={{
              color: openMenu ? COLORS.DARK_BLACK : 'rgba(73, 69, 79, 1)',
              fontFamily: FONTS.ROBOTO_BOLD,
              fontSize: 11,
              lineHeight: 16,
              letterSpacing: 0.5,
              fontWeight: openMenu ? '700' : '400',
            }}>
            Menu
          </Text>
        </TouchableOpacity>
      </View>
      <Menu openMenu={openMenu} setOpenMenu={setOpenMenu} />
    </>
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: 'row',
    height: 66,
    elevation: 8,
    backgroundColor: COLORS.LIGHT_BLUE,
    marginBottom: PLATFORM_IOS
      ? DIMENSIONS.SCREEN_HEIGHT <= 667 // iPhone SE and lower
        ? 0
        : DIMENSIONS.SCREEN_HEIGHT <= 812 // iPhone 6/7/8 Plus
        ? 10
        : 20 // iPhone X and higher
      : DIMENSIONS.SCREEN_WIDTH <= 375  // Android devices with height <= 640
      ? 0
      : 0,
    paddingLeft: 5,
  },
  tabButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default CustomBottomTabBar;
