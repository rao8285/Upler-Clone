import {
  ActivityIndicator,
  FlatList,
  Linking,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {COLORS, DIMENSIONS} from '../../../constants';
import Header from '../../../components/Header';
import Orientation from 'react-native-orientation-locker';
import axios from 'axios';
import Config from 'react-native-config';
import {ADMIN_API} from '../../../api/api';
import {useDispatch, useSelector} from 'react-redux';
import {setDuplicateLeads} from '../../../redux/actions';
import DuplicateService from '../../../components/DuplicateService';
import LogoSmall from '../../../assets/svgs/logoSmall';
import {useFocusEffect} from '@react-navigation/native';
import { StatusBar } from 'react-native';

const DuplicateLeads = ({navigation, route}: any) => {
  const [data, setData] = useState([]);
  const [loader, setLoader] = useState(false);
  const [refresh, setRefresh] = useState(false);

  const handleRefresh = () => {
    getLeads();
  };
  const {userID, getDuplicateLeads} = useSelector((state: any) => state);
  const dispatch = useDispatch();
  useFocusEffect(
    useCallback(() => {
      // Orientation.lockToLandscape();
      getLeads();
    }, []),
  );
  const getLeads = async () => {
    setRefresh(true);
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: ADMIN_API.DUPLICATE_LIST,
        // url: API.GET_LEADS + '/' + '1467',
        method: 'GET',
      });
      if (res.data) {
        setRefresh(false);
        console.log('DUPLICATE DATA LEADS', res.data);
        dispatch(setDuplicateLeads(res.data));
      }
    } catch (error) {
      setRefresh(false);
      console.log('ERRRR Duplicate', error);
    }
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
    <StatusBar barStyle={'dark-content'} />
      <TouchableOpacity
        onPress={() => null}
        activeOpacity={1}
        onLongPress={() => {
          Linking.openURL('https://leads.vakmangids.com/');
        }}
        style={[
          styles.timeRowInner,
          // {transform: [{translateY: showAppLogo}]}
        ]}>
        <LogoSmall />
        <TouchableOpacity
          onPress={() => null}
          style={{
            width: DIMENSIONS.SCREEN_WIDTH * 0.3,
            alignItems: 'flex-end',
            justifyContent: 'center',
            paddingRight: 10,
          }}>
          {/* <HeaderQ /> */}
        </TouchableOpacity>
      </TouchableOpacity>
      <View style={{flex: 1}}>
        {/* {loader ? (
          <View style={{alignItems: 'center', justifyContent: 'center'}}>
            <ActivityIndicator color={COLORS.LIGHT_BLUE} size="large" />
            <Text style={{}}>Loading ...</Text>
          </View>
        ) : ( */}
        <FlatList
          style={{margin: 10}}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          // horizontal
          refreshControl={
            <RefreshControl
              refreshing={refresh}
              colors={[COLORS.DARK_BLUE]}
              onRefresh={handleRefresh}
            />
          }
          ListEmptyComponent={
            <Text style={{alignSelf: 'center', color: COLORS.BLACK}}>Geen leads beschikbaar</Text>
          }
          data={getDuplicateLeads}
          renderItem={({item, index}: any) => {
            // const keyLengthsArray: any = [];
            // for (const obj of data) {
            //   const lengths = Object.keys(obj).map((value, index) =>
            //   value ? value.toString().length : 0,
            //   );
            //   keyLengthsArray.push(lengths);
            //   // console.log(obj)
            // }
            return <DuplicateService data={item} index={index} open={true} />;
          }}
        />
        {/* )} */}
      </View>
    </SafeAreaView>
  );
};

export default DuplicateLeads;

const styles = StyleSheet.create({
  headerText: {
    color: COLORS.BLACK,
    fontSize: 14,
    padding: 10,
    textAlign: 'center',
    borderWidth: 0.7,
    borderColor: COLORS.INACTIVE,
  },
  timeRowInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: 10,
    paddingVertical: 20,
    backgroundColor: COLORS.WHITE,
    elevation: 5,
  },
});
