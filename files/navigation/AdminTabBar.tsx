import React, {useState} from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Text,
  StatusBar,
  Image,
  Modal,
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
import AsyncStorage from '@react-native-async-storage/async-storage';
import {navigationRef} from '../../App';
import {persistor} from '../redux/store';
import {setLogout} from '../redux/actions';
import {useDispatch} from 'react-redux';
import Button from '../components/Button';
import {Customers} from '../assets/svgs/Customers';
import {Duplicate} from '../assets/svgs/Duplicate';
import {Logout} from '../assets/svgs/Logout';
import {SpamTabs} from '../assets/svgs/SpamTabs';
import {RefundTabs} from '../assets/svgs/RefundTabs';
// import Menu from '../src/RegisterUser/Menu';

const AdminTabBar = ({state, descriptors, navigation, onIndexChange}: any) => {
  const [openMenu, setOpenMenu] = useState(false);
  const [lastActiveTab, setLastActiveTab] = useState(0);
  const [visible, setVisible] = useState(false);
  const dispatch = useDispatch();
  const handleLogout = async () => {
    AsyncStorage.clear();
    setOpenMenu(!openMenu);
    dispatch(setLogout());
    persistor.purge();
    navigationRef.navigate('Login');
  };

  const LogoutModal = () => {
    return (
      <Modal visible={visible} transparent>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
          }}>
          <View
            style={{
              width: DIMENSIONS.SCREEN_WIDTH * 0.8,
              height: DIMENSIONS.SCREEN_WIDTH / 2,
              backgroundColor: COLORS.WHITE,
              elevation: 5,
              padding: 20,
              borderRadius: 10,
              borderColor: COLORS.LIGHT_GREY,
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '65%',
                alignSelf: 'flex-end',
                marginBottom: 15,
              }}>
              <Text
                style={{
                  fontSize: 18,
                  color: COLORS.BLACK,
                  fontWeight: 'bold',
                  lineHeight: 18,
                  textAlign: 'center',
                }}>
                Afmelden
              </Text>
              <TouchableOpacity
                onPress={() => {
                  setVisible(false);
                }}>
                <Text
                  style={{
                    fontSize: 20,
                    color: COLORS.SUBS_RED,
                    fontWeight: 'bold',
                    lineHeight: 18,
                    textAlign: 'center',
                  }}>
                  X
                </Text>
              </TouchableOpacity>
            </View>
            <Text
              style={{color: COLORS.BLACK, fontSize: 15, textAlign: 'center'}}>
              Wilt u uitloggen ?
            </Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 50,
              }}>
              <Button
                bgColor={COLORS.SUBS_RED}
                onPress={handleLogout}
                text={'Afmelden'}
                bR={30}
                pV={12}
                pH={15}
                textColor={COLORS.WHITE}
                w={DIMENSIONS.SCREEN_WIDTH * 0.25}
              />
              <Button
                bgColor={COLORS.DARK_BLUE}
                onPress={() => {
                  setVisible(false);
                }}
                text={'Annuleren'}
                bR={30}
                pV={12}
                pH={15}
                textColor={COLORS.WHITE}
                w={DIMENSIONS.SCREEN_WIDTH * 0.25}
              />
            </View>
          </View>
        </View>
      </Modal>
    );
  };

  const isFocused2 = state.index === 4;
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
                {route.name == 'Customer' ? (
                  <Customers />
                ) : route.name == 'DuplicateLeads' ? (
                  <Duplicate />
                ) : route.name == 'SpamLeads' ? (
                  <SpamTabs />
                ) : route.name == 'AdminRefunds' ? (
                  <RefundTabs />
                ) : null}
              </View>
              <Text
                style={{
                  color:
                    isFocused && !openMenu
                      ? COLORS.DARK_BLACK
                      : 'rgba(73, 69, 79, 1)',
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontSize: 10,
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
        <TouchableOpacity
          onPress={() => setVisible(!visible)}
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
            <Logout />
          </View>
          <Text
            style={{
              color: openMenu ? COLORS.DARK_BLACK : COLORS.INACTIVE,
              fontFamily: FONTS.ROBOTO_BOLD,
              fontSize: 10,
              lineHeight: 16,
              letterSpacing: 0.5,
              fontWeight: openMenu ? '700' : '200',
            }}>
            Afmelden
          </Text>
        </TouchableOpacity>
      </View>
      <LogoutModal />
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
      ? 20 // iPhone X and higher
      : 0,
    paddingLeft: 5,
  },
  tabButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AdminTabBar;
