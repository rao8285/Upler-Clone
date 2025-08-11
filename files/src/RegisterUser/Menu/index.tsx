import React, { useCallback, useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  Image,
  FlatList,
  Linking,
} from 'react-native';
import { COLORS, DIMENSIONS, FONTS } from '../../../constants';
import Header from '../../../components/Header';
import { FreeCredits } from '../../../assets/svgs/FreeCredits';
import { navigationRef } from '../../../../App';
import { useDispatch, useSelector } from 'react-redux';
import {
  setEmailSubscribe,
  setLogout,
  setUserLoginDATA,
} from '../../../redux/actions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PLATFORM_IOS } from '../../../constants/DIMENSIONS';
import { persistor } from '../../../redux/store';
import { ReviewsMenu } from '../../../assets/svgs/ReviewsMenu';
import { InvoicesMenu } from '../../../assets/svgs/InvoicesMenu';
import { ProfileMenu } from '../../../assets/svgs/ProfileMenu';
import { FaqMenu } from '../../../assets/svgs/FaqMenu';
import { ContactMenu } from '../../../assets/svgs/ContactMenu';
import { PrivacyMenu } from '../../../assets/svgs/PrivacyMenu';
import { TermsMenu } from '../../../assets/svgs/TermsMenu';
import EnableNowModal from '../../../components/EnableNowModal';
import axios from 'axios';
import Config from 'react-native-config';
import { API } from '../../../api/api';

const Menu = (props: any) => {
  const { openMenu, setOpenMenu } = props;
  const dispatch = useDispatch();
  const { userID, profileDetails, accountEnabled, getEmail } = useSelector(
    (state: any) => state,
  );
  const [openEnableModal, setOpenEnableModal] = useState(false);
  const MenuDataIOS = [
    // {
    //   id: 1,
    //   name: `Ontvang Gratis Credits`,
    //   onPress: 'FreeCredits',
    // },
    {
      id: 2,
      name: 'Reviews',
      onPress: 'Reviews',
    },
    {
      id: 3,
      name: 'Facturen',
      onPress: 'InvoiceTabs',
    },
    {
      id: 4,
      name: `Bedrijfs-gegevens`,
      onPress: 'ProfileTabs',
    },
    {
      id: 5,
      name: 'FAQ',
      onPress: 'MenuFAQ',
    },
    {
      id: 6,
      name: 'Contact',
      onPress: 'ContactUs',
    },
    {
      id: 7,
      name: 'Privacy',
      onPress: 'https://vakmangids.com/privacy-policy/',
    },
    {
      id: 8,
      name: 'A. voorwaarden',
      onPress: 'https://vakmangids.com/algemene-voorwaarden/',
    },
    {
      id: 9,
      name: '',
      onPress: '',
    },
    {
      id: 10,
      name: '',
      onPress: '',
    },
  ];
  const MenuData = [
    {
      id: 1,
      name: `Ontvang Gratis Credits`,
      onPress: 'FreeCredits',
    },
    {
      id: 2,
      name: 'Reviews',
      onPress: 'Reviews',
    },
    {
      id: 3,
      name: 'Facturen',
      onPress: 'InvoiceTabs',
    },
    {
      id: 4,
      name: `Bedrijfs-gegevens`,
      onPress: 'ProfileTabs',
    },
    {
      id: 5,
      name: 'FAQ',
      onPress: 'MenuFAQ',
    },
    {
      id: 6,
      name: 'Contact',
      onPress: 'ContactUs',
    },
    {
      id: 7,
      name: 'Privacy',
      onPress: 'https://vakmangids.com/privacy-policy/',
    },
    {
      id: 8,
      name: 'A. voorwaarden',
      onPress: 'https://vakmangids.com/algemene-voorwaarden/',
    },
    {
      id: 9,
      name: '',
      onPress: '',
    },
  ];

  useEffect(() => {
    console.log('IOS SCREEN HEIGHT', PLATFORM_IOS && DIMENSIONS.SCREEN_HEIGHT);
    console.log(
      'ANDROID SCREEN HEIGHT',
      !PLATFORM_IOS && DIMENSIONS.SCREEN_HEIGHT,
    );
    console.log('accountEnabled', accountEnabled);
  }, []);

  const handleLogout = async () => {
    try {
      const res = await axios({
        url: API.LOGOUT + '/' + userID + '/' + getEmail,
        method: 'get',
      });
      if (res.data.message == 'Logout Successfull') {
        dispatch(setLogout());
        await AsyncStorage.clear();
        setOpenMenu(false);
        // persistor.purge(); // Clear persisted Redux state
        // navigationRef.navigate('Login');
        setTimeout(() => {
          persistor.purge();
          navigationRef.navigate('Login');
        }, 100);
      } else {
        dispatch(setLogout());
        await AsyncStorage.clear();
        setOpenMenu(false);
        // persistor.purge(); // Clear persisted Redux state
        // navigationRef.navigate('Login');
        setTimeout(() => {
          persistor.purge();
          navigationRef.navigate('Login');
        }, 100);
      }
    } catch (error) {
      console.log('LOGOUT ERRRR', error);
      dispatch(setLogout());
      await AsyncStorage.clear();
      setOpenMenu(false);
      // persistor.purge(); // Clear persisted Redux state
      // navigationRef.navigate('Login');
      setTimeout(() => {
        persistor.purge();
        navigationRef.navigate('Login');
      }, 100);
    }
  };

  const subscribeEmailAPI = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.EMAIL_SUBSCRIBE + userID,
        method: 'GET',
      });
      if (res) {
        console.log('SUBSCRIBE ENAI', res.data);
        dispatch(setEmailSubscribe(true));
      }
    } catch (error) {
      console.log('SUBSCRIBE ENAIL ERRRR', error);
    }
  };

  const unSubscribeEmailAPI = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.EMAIL_UN_SUBSCRIBE + userID,
        method: 'GET',
      });
      if (res) {
        console.log('SUBSCRIBE ENAI', res.data);
        dispatch(setEmailSubscribe(false));
      }
    } catch (error) {
      console.log('SUBSCRIBE ENAIL ERRRR', error);
    }
  };

  const openFilter = () => {
    setOpenMenu(false);
    accountEnabled
      ? navigationRef.navigate('Filter')
      : setOpenEnableModal(true);
  };

  const renderItem: any = ({ item }: any, index: number) => {
    if (item?.id == 1 && PLATFORM_IOS) return;
    return (
      <TouchableOpacity
        key={index}
        onPress={() => {
          setOpenMenu(false);
          item.id == 7 || item.id == 8
            ? Linking.openURL(item.onPress)
            : accountEnabled
            ? navigationRef.navigate(item.onPress)
            : item.id == 1 || item.id == 4 || item.id == 6
            ? setOpenEnableModal(true)
            : navigationRef.navigate(item.onPress);
        }}
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          flex: 1,
          margin: 16,
          paddingTop: item.icon == '' ? 10 : 0,
          // backgroundColor: 'red',
        }}
      >
        {item.id == 1 ? (
          <FreeCredits />
        ) : item.id == 2 ? (
          <ReviewsMenu />
        ) : item.id == 3 ? (
          <InvoicesMenu />
        ) : item.id == 4 ? (
          <ProfileMenu />
        ) : item.id == 5 ? (
          <FaqMenu />
        ) : item.id == 6 ? (
          <ContactMenu />
        ) : item.id == 7 ? (
          <PrivacyMenu />
        ) : item.id == 8 ? (
          <TermsMenu />
        ) : // ) : null}
        // <ContactMenu />
        null}
        <Text
          style={{
            color: COLORS.INACTIVE,
            fontFamily: FONTS.ROBOTO_BOLD,
            fontSize: 11,
            fontWeight: 'bold',
            letterSpacing: 0.5,
            lineHeight: 16,
            textAlign: 'center',
            marginTop: 10,
          }}
        >
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };
  return (
    <>
      <Modal
        animationType="fade"
        visible={openMenu}
        transparent
        onRequestClose={() => {
          setOpenMenu(!openMenu);
        }}
      >
        <TouchableOpacity
          onPress={() => setOpenMenu(!openMenu)}
          style={{
            flex: 1,
            // height: PLATFORM_IOS
            //   ? DIMENSIONS.SCREEN_HEIGHT <= 667 // iPhone SE and lower
            //     ? DIMENSIONS.SCREEN_HEIGHT * 0.5 - 56
            //     : DIMENSIONS.SCREEN_HEIGHT <= 812 // iPhone 6/7/8 Plus
            //     ? DIMENSIONS.SCREEN_HEIGHT * 0.5 - 56
            //     : DIMENSIONS.SCREEN_HEIGHT * 0.6 - 76
            //   : DIMENSIONS.SCREEN_HEIGHT <= 684 // ANDROID
            //   ? DIMENSIONS.SCREEN_HEIGHT * 0.5 - 56
            //   : DIMENSIONS.SCREEN_HEIGHT <= 760 // ANDROID
            //   ? DIMENSIONS.SCREEN_HEIGHT * 0.5 - 56
            //   : DIMENSIONS.SCREEN_HEIGHT <= 780 // ANDROID
            //   ? DIMENSIONS.SCREEN_HEIGHT * 0.5 - 56
            //   : DIMENSIONS.SCREEN_HEIGHT <= 812 // ANDROID
            //   ? DIMENSIONS.SCREEN_HEIGHT * 0.5 - 56
            //   : DIMENSIONS.SCREEN_HEIGHT <= 820 // ANDROID
            //   ? DIMENSIONS.SCREEN_HEIGHT * 0.5 - 56
            //   : DIMENSIONS.SCREEN_HEIGHT * 0.5 - 76,
            width: DIMENSIONS.SCREEN_WIDTH,
          }}
        />
        <View
          style={{
            bottom: 10,
            // flex: 1,
            // top: '40%',
            // height: DIMENSIONS.SCREEN_HEIGHT * 0.55,
            width: DIMENSIONS.SCREEN_WIDTH,
            alignSelf: 'center',
            backgroundColor: COLORS.LIGHT_BLUE,
            // bottom: ,
            // position: 'absolute',
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            borderWidth: 1,
            borderColor: '#FFFBFE',
            borderBottomColor: COLORS.LIGHT_BLUE,
            padding: DIMENSIONS.SCREEN_HEIGHT * 0.04,
            paddingHorizontal: 10,
            justifyContent: 'flex-end',
            // bottom: PLATFORM_IOS
            //   ? DIMENSIONS.SCREEN_HEIGHT <= 667 // iPhone SE and lower
            //     ? 56
            //     : DIMENSIONS.SCREEN_HEIGHT <= 812 // iPhone 6/7/8 Plus
            //     ? 56
            //     : 76
            //   : 56,
          }}
        >
          <View
            style={[
              styles.row,
              { width: DIMENSIONS.SCREEN_WIDTH, display: 'flex' },
            ]}
          >
            <View style={[styles.row, { width: '30%' }]}>
              {/* <TouchableOpacity style={styles.ImgContainer}></TouchableOpacity> */}
              <Text
                style={{
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontSize: 16,
                  color: COLORS.BLACK,
                  fontWeight: '400',
                  lineHeight: 18,
                  marginLeft: 5,
                }}
              >
                {profileDetails?.user_details?.first_name +
                  ' ' +
                  profileDetails?.user_details?.last_name}
              </Text>
              <View style={[styles.row, { width: '10%' }]}></View>
            </View>
            <TouchableOpacity
              onPress={openFilter}
              style={[
                styles.row,
                {
                  // width: '25%',
                  marginRight: 10,
                  borderRadius: 5,
                  borderWidth: 1,
                  padding: 5,
                  borderColor: '#79747E',
                  paddingLeft: 10,
                },
              ]}
            >
              <Image
                source={require('../../../assets/images/Filter.png')}
                style={{
                  tintColor: COLORS.BLACK,
                  width: 12,
                  height: 12,
                }}
              />
              <Text
                style={{
                  fontFamily: FONTS.ROBOTO_REGULAR,
                  fontSize: 14,
                  color: '#1C1B1F',
                  fontWeight: '700',
                  lineHeight: 20,
                  marginLeft: 10,
                }}
              >
                Filter
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleLogout}
              style={[
                styles.row,
                {
                  // width: '30%',
                  marginRight: '10%',
                  borderRadius: 5,
                  borderWidth: 1,
                  padding: 5,
                  borderColor: '#79747E',
                  paddingRight: 10,
                },
              ]}
            >
              <Image
                source={require('../../../assets/images/Logout.png')}
                style={{
                  width: 18,
                  height: 18,
                }}
              />
              <Text
                style={{
                  fontFamily: FONTS.ROBOTO_REGULAR,
                  fontSize: 14,
                  color: '#1C1B1F',
                  fontWeight: '700',
                  lineHeight: 20,
                  marginLeft: 10,
                }}
              >
                Afmelden
              </Text>
            </TouchableOpacity>
          </View>
          <View style={{ display: 'flex' }}>
            <FlatList
              data={PLATFORM_IOS ? MenuDataIOS : MenuData}
              contentContainerStyle={{
                paddingHorizontal: 0,
                paddingVertical: 0,
              }}
              scrollEnabled={false}
              numColumns={3}
              keyExtractor={(item: any) => item.id}
              renderItem={renderItem}
            />
            {/* <Text
              style={{
                color: COLORS.INACTIVE,
                fontFamily: FONTS.ROBOTO_REGULAR,
                fontSize: 14,
                fontWeight: '400',
                lineHeight: 24,
                letterSpacing: 0.5,
                textAlign: 'center',
              }}>
              Schrijf je in & blijf instant op de hoogte van de nieuwste & beste
              aanvragen Inschrijven
            </Text>
            {!emailSubscribe ? (
              <TouchableOpacity
                onPress={() => {
                  setOpenMenu(false);
                  accountEnabled
                    ? subscribeEmailAPI()
                    : setOpenEnableModal(true);
                }}
                style={[
                  styles.row,
                  {
                    alignSelf: 'center',
                    borderRadius: 10,
                    paddingVertical: 10,
                    paddingHorizontal: 20,
                    elevation: 1,
                    backgroundColor: '#BED3EE',
                    marginVertical: 10,
                    borderColor: COLORS.INACTIVE,
                    alignItems: 'center',
                    justifyContent: 'center',
                  },
                ]}>
                <Image
                  source={require('../../../assets/images/subscribe.png')}
                  style={{width: 20, height: 20, resizeMode: 'contain'}}
                />
                <Text
                  style={{
                    fontFamily: FONTS.ROBOTO_MEDIUM,
                    fontSize: 14,
                    color: '#1C1B1F',
                    fontWeight: '700',
                    lineHeight: 20,
                    marginLeft: 10,
                  }}>
                  Inschrijven
                </Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                onPress={() => {
                  setOpenMenu(false);
                  accountEnabled
                    ? unSubscribeEmailAPI()
                    : setOpenEnableModal(true);
                }}
                style={[
                  styles.row,
                  {
                    alignSelf: 'center',
                    borderRadius: 10,
                    paddingVertical: 10,
                    paddingHorizontal: 20,
                    elevation: 1,
                    marginVertical: 10,
                    borderColor: COLORS.INACTIVE,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#FF6C6C',
                  },
                ]}>
                <Image
                  source={require('../../../assets/images/unSubscribe.png')}
                  style={{width: 20, height: 20, resizeMode: 'contain'}}
                />
                <Text
                  style={{
                    fontFamily: FONTS.ROBOTO_MEDIUM,
                    fontSize: 14,
                    color: '#1C1B1F',
                    fontWeight: '700',
                    lineHeight: 20,
                    marginLeft: 10,
                  }}>
                  Uitschrijven
                </Text>
              </TouchableOpacity>
            )} */}
          </View>
        </View>
        <TouchableOpacity
          onPress={() => setOpenMenu(!openMenu)}
          style={{
            // flex: 1,
            height: PLATFORM_IOS
              ? DIMENSIONS.SCREEN_HEIGHT <= 667 // iPhone SE and lower
                ? 56
                : DIMENSIONS.SCREEN_HEIGHT <= 812 // iPhone 6/7/8 Plus
                ? 56
                : 76
              : 56,
            width: DIMENSIONS.SCREEN_WIDTH,
          }}
        />
      </Modal>
      {openEnableModal && (
        <EnableNowModal
          openEnableModal={openEnableModal}
          setOpenEnableModal={setOpenEnableModal}
        />
      )}
    </>
  );
};
export default Menu;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  ImgContainer: {
    backgroundColor: '#D9D9D9',
    height: 60,
    width: 60,
    borderRadius: 100,
  },
});
