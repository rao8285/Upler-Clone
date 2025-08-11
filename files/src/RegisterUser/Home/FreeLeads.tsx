import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  FlatList,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ToastAndroid,
  RefreshControl,
  Animated,
} from 'react-native';
import Service from '../../../components/Service';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, DIMENSIONS, FONTS } from '../../../constants';
import LogoSmall from '../../../assets/svgs/logoSmall';
import Button from '../../../components/Button';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch, useSelector } from 'react-redux';
import { API } from '../../../api/api';
import axios from 'axios';
import Config from 'react-native-config';
import { useFocusEffect } from '@react-navigation/native';
import {
  setBelgiumPosCode,
  setCurrentSubscription,
  setDirectLeads,
  setDowngradeSubscription,
  setEmailSubscribe,
  setFilters,
  setFreeCredits,
  setInvoicesData,
  setLeadsData,
  setMyLeads,
  setProfileDetails,
  setRefundsData,
  setRefundsLeads,
  setTransactionsData,
  setWalletBalance,
} from '../../../redux/actions';
import RequestAPI from '../../../api/RequestAPI';
import EnableNowModal from '../../../components/EnableNowModal';
import ActivityLoader from '../../../components/ActivityLoader';
import { HeaderQ } from '../../../assets/svgs/HeaderQ';
import TopTabs from './TopTabs';
import FreeService from '../../../components/FreeService';

const FreeLeads = (props: any) => {
  const tabHeight = useBottomTabBarHeight();
  const { navigation, route } = props;
  const dispatch = useDispatch();
  const {
    isAuthorized,
    userID,
    walletBalance,
    belgiumPostCodes,
    leadsData,
    country,
    accountEnabled,
    directLeads,
    refundsLeads,
  } = useSelector((state: any) => state);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [openEnableModal, setOpenEnableModal] = useState(false);
  const [loader, setLoader] = useState(false);
  const [freeIndex, setFreeIndex] = useState(-1);
  const [freeLeads, setFreedLeads] = useState([]);

  const handleRefresh = () => {
    setRefresh(true);
    setTimeout(() => {
      setRefresh(false);
    }, 2000);
    getLeads();
  };
  const getLeads = async () => {
    try {
      console.log('sLEads', userID);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        // url: API.GET_LEADS  + '/' + userID,
        url: API.FREE_LEAD + '/' + userID,
        method: 'GET',
      });
      console.log('Ddddddddd', res?.data?.leads);
      if (res) {
        setFreedLeads(res?.data?.leads);
      } else {
        setFreedLeads([]);
      }

      //   dispatch(setLeadsData(res.data?.leads));
      //   if (res.data?.current_subscription_plan != null) {
      //     dispatch(setCurrentSubscription(res.data?.current_subscription_plan));
      //   } else {
      //     dispatch(setCurrentSubscription([]));
      //   }
      //   if (res.data?.future_subscription_plan != null) {
      //     dispatch(
      //       setDowngradeSubscription(res.data?.future_subscription_plan),
      //     );
      //   } else {
      //     dispatch(setDowngradeSubscription([]));
      //   }
      //   console.log('DATA LEADS');
      //   console.log('country', country);
      // }
    } catch (error) {
      console.log('ERRRR', error);
    }
  };

  // let freeLeads: any = [];
  // useEffect(() => {
  //   // getLeads();
  //   freeLeads = leadsData.filter(
  //     (item: any) =>
  //       item?.lead_discount != null && item?.lead_discount[0]?.is_free == 1,
  //   );
  //   setFreeIndex(
  //     leadsData.findIndex((item: any) => item.id == freeLeads[0]?.id),
  //   );
  // }, [refresh]);

  useFocusEffect(
    useCallback(() => {
      getLeads();

      // Optional cleanup function
      return () => {
        // Clean up if necessary
      };
    }, []),
  );
  const openFilter = () => {
    accountEnabled ? navigation.navigate('Filter') : setOpenEnableModal(true);
  };

  return (
    <View style={{ backgroundColor: COLORS.WHITE, flex: 1 }}>
      {!freeLeads && (
        <View
          style={{
            alignSelf: 'center',
            alignItems: 'center',
            justifyContent: 'space-around',
            width: DIMENSIONS.SCREEN_WIDTH * 0.8,
            // flexDirection: 'row',
            marginTop: DIMENSIONS.SCREEN_HEIGHT * 0.3,
          }}>
          <Text
            style={{
              color: COLORS.BLACK,
              // width: DIMENSIONS.SCREEN_WIDTH * 0.5,
              fontSize: 12,
              fontFamily: FONTS.ROBOTO_BOLD,
              letterSpacing: 0.1,
              lineHeight: 16,
            }}>
            Er zijn momenteel geen leads beschikbaar!
          </Text>
          <Button
            bgColor={'#2E67B1'}
            onPress={() => getLeads()}
            textStyle={{
              fontSize: 14,
              fontFamily: FONTS.ROBOTO_BOLD,
              color: COLORS.WHITE,
            }}
            text="Probeer het nog eens"
            mH={0}
            pV={20}
            pH={10}
            bR={10}
            mV={10}
          />
        </View>
      )}
      <FlatList
        // onScroll={handleScroll}
        data={freeLeads}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refresh}
            colors={[COLORS.DARK_BLUE]}
            onRefresh={handleRefresh}
          />
        }
        ListEmptyComponent={
          <View
            style={{
              alignSelf: 'center',
              alignItems: 'center',
              justifyContent: 'space-around',
              width: DIMENSIONS.SCREEN_WIDTH * 0.8,
              flexDirection: 'row',
              marginTop: DIMENSIONS.SCREEN_HEIGHT * 0.3,
            }}>
            <Text
              style={{
                color: COLORS.BLACK,
                // width: DIMENSIONS.SCREEN_WIDTH * 0.5,
                fontSize: 12,
                fontFamily: FONTS.ROBOTO_BOLD,
                letterSpacing: 0.1,
                lineHeight: 16,
              }}>
              Momenteel zijn er geen leads beschikbaar!
            </Text>
          </View>
        }
        keyExtractor={(item: any) => item.id}
        initialNumToRender={leadsData.length}
        renderItem={({item, index}: any) => {
          // let userExclusive = i
          // if (item.my_leads != '' && parseInt(item.lead_details.limit) == 0) {
          //   item.my_leads.reduce(
          //     (lead: any) => lead?.user_id == parseInt(userID),
          //   );
          //   if (userExclusive) {
          //     // console.log('EXCLUSIVE', item?.id)
          //     console.log('LEAD ID USER', userExclusive);
          //   } else return;
          // }
          // if (item.lead_discount[0]?.is_free != 1) return;
          // else {
          //   if (freeIndex == index) {
          //     return (
          //       <>
          //         <Text
          //           style={{
          //             marginTop: 10,
          //             fontFamily: FONTS.ROBOTO_BOLD,
          //             fontSize: 14,
          //             fontWeight: '400',
          //             lineHeight: 24,
          //             letterSpacing: 0.5,
          //             color: COLORS.BLACK,
          //             textAlign: 'center',
          //           }}>
          //           Leads die u van ons gratis krijgt.
          //         </Text>
          //         <FreeService data={item} index={index} />
          //       </>
          //     );
          //   }
          // 
          // }
            return <FreeService data={item} index={index} />;
        }}
      />
      <TouchableOpacity style={styles.filter} onPress={() => openFilter()}>
        <Image
          source={require('../../../assets/images/Filter.png')}
          style={{
            width: 22,
            height: 22,
          }}
        />
      </TouchableOpacity>
      {loader && <ActivityLoader loader={loader} />}
      {openEnableModal && (
        <EnableNowModal
          openEnableModal={openEnableModal}
          setOpenEnableModal={setOpenEnableModal}
        />
      )}
    </View>
  );
};

export default FreeLeads;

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
  filter: {
    backgroundColor: '#2E67B1',
    borderRadius: 10,
    elevation: 10,
    shadowColor: COLORS.BLACK,
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: DIMENSIONS.SCREEN_HEIGHT * 0.02,
    right: DIMENSIONS.SCREEN_WIDTH * 0.03,
  },
});
