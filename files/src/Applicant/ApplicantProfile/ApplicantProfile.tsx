import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
} from 'react-native';
import React, {useCallback} from 'react';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {persistor} from '../../../redux/store';
import {useDispatch, useSelector} from 'react-redux';
import {setLogout, setOpenDrawer} from '../../../redux/actions';
import ApplicantProfileTabs from './Tabs';
import {useFocusEffect} from '@react-navigation/native';

const ApplicantProfile = ({navigation}: any) => {
  const dispatch = useDispatch();

  const {applicantProfileDetails, userID} = useSelector((state: any) => state);
  useFocusEffect(
    useCallback(() => {
      dispatch(setOpenDrawer(false));
    }, []),
  );
  const handleLogout = async () => {
    AsyncStorage.clear();
    dispatch(setLogout());
    persistor.purge();
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <StatusBar barStyle={'dark-content'} />
      <View
        style={[
          styles.row,
          {width: DIMENSIONS.SCREEN_WIDTH, marginBottom: -20},
        ]}>
        <View style={[styles.row, {width: '40%', marginVertical: 30}]}>
          {/* <TouchableOpacity style={styles.ImgContainer}></TouchableOpacity> */}
          <Text
            style={{
              fontFamily: FONTS.ROBOTO_BOLD,
              fontSize: 16,
              color: COLORS.BLACK,
              fontWeight: '600',
              lineHeight: 18,
              marginLeft: 5,
            }}>
            {applicantProfileDetails?.user_details?.first_name
              ? applicantProfileDetails?.user_details?.first_name +
                ' ' +
                applicantProfileDetails?.user_details?.last_name
              : ''}
          </Text>
          <View style={[styles.row, {width: '10%'}]}></View>
        </View>
        <TouchableOpacity
          onPress={handleLogout}
          style={[
            styles.row,
            {
              // width: '35%',
              marginRight: '10%',
              borderRadius: 5,
              borderWidth: 1,
              padding: 5,
              borderColor: '#79747E',
              paddingHorizontal: 20,
            },
          ]}>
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
            }}>
            Afmelden
          </Text>
        </TouchableOpacity>
      </View>
      <ApplicantProfileTabs />
    </SafeAreaView>
  );
};

export default ApplicantProfile;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  ImgContainer: {
    backgroundColor: '#D9D9D9',
    height: 60,
    width: 60,
    borderRadius: 100,
  },
});
