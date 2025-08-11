import React, {useEffect, useState, useCallback} from 'react';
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
  SafeAreaView
} from 'react-native';
import Service from '../../../components/Service';
// import {SafeAreaView} from 'react-native-safe-area-context';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import LogoSmall from '../../../assets/svgs/logoSmall';
import Button from '../../../components/Button';
import {useBottomTabBarHeight} from '@react-navigation/bottom-tabs';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch, useSelector} from 'react-redux';
import {API} from '../../../api/api';
import axios from 'axios';
import Config from 'react-native-config';
import {useFocusEffect} from '@react-navigation/native';
import {
  setBelgiumPosCode,
  setDirectLeads,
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
import {HeaderQ} from '../../../assets/svgs/HeaderQ';
import TopTabs from './TopTabs';

const LEads = (props: any) => {
  const tabHeight = useBottomTabBarHeight();
  const {navigation} = props;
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
  const [loader, setLoader] = useState(true);

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      {/* <StatusBar backgroundColor={COLORS.WHITE} barStyle={'dark-content'} /> */}
      <TopTabs />
    </SafeAreaView>
  );
};

export default LEads;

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
