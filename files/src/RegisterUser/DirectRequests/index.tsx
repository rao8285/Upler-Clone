import React, {useEffect, useState} from 'react';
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
} from 'react-native';
import Service from '../../../components/Service';
import {SafeAreaView} from 'react-native-safe-area-context';
import {COLORS, FONTS, DIMENSIONS} from '../../../constants';
import LogoSmall from '../../../assets/svgs/logoSmall';
import Button from '../../../components/Button';
import {useBottomTabBarHeight} from '@react-navigation/bottom-tabs';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch, useSelector} from 'react-redux';
import axios from 'axios';
import {API} from '../../../api/api';
import {setDirectLeads} from '../../../redux/actions';
import DirectService from '../../../components/DirectService';
import Config from 'react-native-config';
import {HeaderQ} from '../../../assets/svgs/HeaderQ';

const DirectRequests = (props: any) => {
  const tabHeight = useBottomTabBarHeight();
  const {navigation} = props;
  const {isAuthorized, userID, directLeads} = useSelector(
    (state: any) => state,
  );
  const [leadData, setLeadData] = useState<any>([]);
  const [refresh, setRefresh] = useState<boolean>(false);
  const dispatch = useDispatch();

  const handleRefresh = () => {
    setRefresh(true);
    setTimeout(() => {
      setRefresh(false);
    }, 2000);
    getDirectLeads();
  };

  useEffect(() => {
    console.log('isAuthorized', directLeads);
    // const checkLogin = async () => {
    //   const login = await AsyncStorage.getItem('isAuthorized');
    //   console.log('login',login);
    // };
    // if (directLeads.length < 1) getDirectLeads();
    // else console.log('DATA DIRECT LEADS', directLeads);
  }, []);

  const getDirectLeads = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.DIRECT_LEADS + `?user_id=${userID}`,
        method: 'GET',
      });
      if (res.data.message == 'You have no direct leads') {
        dispatch(setDirectLeads([]));
      }
      if (res) {
        dispatch(setDirectLeads(res.data?.leads));
        console.log('DATA DIRECT LEADS', directLeads);
      }
    } catch (error) {
      console.log('ERRRR DIRECT', error);
    }
  };

  return (
    <View style={{backgroundColor: COLORS.WHITE, flex: 1}}>
      {/* <StatusBar backgroundColor={COLORS.WHITE} barStyle={'dark-content'} />
      <View style={styles.timeRowInner}>
        <LogoSmall />
        <Button
          bgColor="white"
          onPress={() => navigation.navigate('DirectRequestsFAQ')}
          textStyle={{
            fontSize: 12,
            fontFamily: FONTS.ROBOTO_BOLD,
            color: COLORS.BLACK,
          }}
          text="Hoe werkt het?"
        />
        <TouchableOpacity
          onPress={() => navigation.navigate('FAQ')}
          style={{
            width: DIMENSIONS.SCREEN_WIDTH * 0.3,
            alignItems: 'flex-end',
            justifyContent: 'center',
            paddingRight: 10
          }}>
          <HeaderQ />
        </TouchableOpacity>
      </View> */}
      <FlatList
        data={directLeads}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item: any) => item.id}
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
        renderItem={({item, index}: any) => {
          if (index == 0) {
            return (
              <>
                <Text
                  style={{
                    marginTop: 10,
                    fontFamily: FONTS.ROBOTO_BOLD,
                    fontSize: 14,
                    fontWeight: '400',
                    lineHeight: 24,
                    letterSpacing: 0.5,
                    color: COLORS.BLACK,
                    textAlign: 'center',
                    width: '90%',
                    alignSelf: 'center',
                  }}>
                  Wanneer een klant specifiek om uw firma vraagt, zal u de
                  aanvraag hier zien staan.
                </Text>
                <DirectService data={item} index={index} refresh={refresh}/>
              </>
            );
          }
          return <DirectService data={item} index={item.index} refresh={refresh} />;
        }}
      />
      <TouchableOpacity
        style={styles.filter}
        onPress={() => navigation.navigate('Filter')}>
        <Image
          source={require('../../../assets/images/Filter.png')}
          style={{
            width: 22,
            height: 22,
          }}
        />
      </TouchableOpacity>
    </View>
  );
};

export default DirectRequests;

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
    bottom: 50,
    right: 30,
  },
});
