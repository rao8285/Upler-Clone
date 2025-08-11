import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  KeyboardAvoidingView,
  TextInput,
  TouchableOpacity,
  RefreshControl,
  Linking,
  ToastAndroid,
} from 'react-native';
import {API} from '../../../api/api';
import axios from 'axios';
import moment from 'moment';
import * as yup from 'yup';
import ActivityLoader from '../../../components/ActivityLoader';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants/index';
import {HomeCalender} from '../../../assets/svgs/HomeCalender';
import {InvoiceIcon} from '../../../assets/svgs/InvoiceIcon';
import {InvoicePrice} from '../../../assets/svgs/InvoicePrice';
import {useSelector, useDispatch} from 'react-redux';
import Config from 'react-native-config';
import {
  setInvoicesData,
  setRefundsData,
  setTransactionsData,
} from '../../../redux/actions';
import RNFetchBlob from 'rn-fetch-blob';
import RNFS from 'react-native-fs';
import {PLATFORM_IOS} from '../../../constants/DIMENSIONS';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import {LocationPin} from '../../../assets/svgs/LocationPin';
import {Phone} from '../../../assets/svgs/Phone';
import {Message} from '../../../assets/svgs/Message';
import {PersonalDetails} from '../../../assets/svgs/PersonalDetails';

const ViewRequest = ({navigation, route}: any) => {
  const [loader, setLoader] = useState(false);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');

  const dispatch = useDispatch();
  const {invoicesData, userID} = useSelector((state: any) => state);
  const {data} = route.params;

  const handleRefresh = () => {
    setRefresh(true);
    setTimeout(() => {
      setRefresh(false);
    }, 2000);
  };

  // const dialCall = async (phone: string) => {
  //   try {
  //     let phoneNumber = `tel:${phone}`;
  //     // PLATFORM_IOS
  //     //   ? (phoneNumber = `telprompt:${phone}`)
  //     //   : (phoneNumber = `tel:${phone}`);
  //     await Linking.openURL(phoneNumber);
  //   } catch (error) {
  //     console.log('DIAL ERRRR', error);
  //   }
  // };

  // const openMaps = async () => {
  //   const mapsUrl = PLATFORM_IOS
  //     ? `http://maps.apple.com/?ll=${latitude},${longitude}`
  //     : `geo:${latitude},${longitude}`;
  //   await Linking.openURL(mapsUrl);
  // };

  // const handleGeocode = () => {
  //   axios
  //     .get('https://maps.googleapis.com/maps/api/geocode/json', {
  //       params: {
  //         address: `data?.house_number +
  //           ' ' +
  //           data?.location +
  //           ', ' +
  //           data?.city +
  //           '-' +
  //           data?.postal_code +
  //           ', ' +
  //           data?.country_name`,
  //         key: '',
  //       },
  //     })
  //     .then(response => {
  //       const {results} = response.data;
  //       if (results.length > 0) {
  //         const {lat, lng} = results[0].geometry.location;
  //         setLatitude(lat);
  //         setLongitude(lng);
  //       }
  //     })
  //     .catch(error => {
  //       console.log('Error:', error);
  //     });
  // };
  const BoldText = ({children}: any) => (
    <Text style={{fontWeight: '500'}}>{children}</Text>
  );
  const segments = data?.details?.lead_main_desc.split(/<\/?b>/g);

  return (
    <>
      <ScrollView
        showsVerticalScrollIndicator={false}
        // refreshControl={
        //   <RefreshControl
        //     refreshing={refresh}
        //     colors={[COLORS.DARK_BLUE]}
        //     onRefresh={handleRefresh}
        //   />
        // }
        style={{backgroundColor: COLORS.WHITE, padding: 10}}>
        <View style={{padding: 10}}>
          <Text style={styles.leadDetails2}>
            {segments.map((text: any, index: number) => {
              if (index % 2 === 1) {
                // Not a bold section, just return the text
                return <BoldText key={index}>{text}</BoldText>;
              } else {
                return text;
                // Bold section, wrap in <BoldText>
              }
            })}
          </Text>
          <Text style={[styles.leadDetails, {fontWeight: 'bold'}]} />
          <Text style={[styles.leadDetails, {fontWeight: 'bold'}]}>
            Uitvoeringsdatum:{' '}
            <Text style={styles.leadDetails2}>{data?.exec_date}</Text>
          </Text>
          <View style={{height: 5}} />
          <Text style={[styles.leadDetails, {fontWeight: 'bold'}]}>
            Beschrijving opdracht:{' '}
            <Text style={styles.leadDetails2}>{data?.job_desc}</Text>
          </Text>
        </View>
        <View
          style={{
            width: '95%',
            alignSelf: 'center',
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            marginVertical: 5,
            padding: 5,
            borderRadius: 10,
            borderColor: COLORS.INACTIVE,
            borderWidth: 1,
            marginBottom: 20,
            // myLeads || parseInt(data?.limit) == 0 ? 20 : 0,
          }}>
          <View
            style={{
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingVertical: 5,
            }}>
            <TouchableOpacity
              disabled
              style={{
                flexDirection: 'row',
                width: DIMENSIONS.SCREEN_WIDTH * 0.7,
                alignSelf: 'center',
                alignItems: 'center',
                // justifyContent: 'center',
                marginVertical: 5,
              }}>
              <View style={{alignSelf: 'flex-start'}}>
                <PersonalDetails color={COLORS.INACTIVE} />
              </View>
              <Text style={styles.hiddenText}>
                {data?.first_name + ' ' + data?.last_name}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              disabled
              // onPress={() => Linking.openURL(`mailto:${data?.email}`)}
              style={{
                flexDirection: 'row',
                width: DIMENSIONS.SCREEN_WIDTH * 0.7,
                alignSelf: 'center',
                alignItems: 'center',
                // justifyContent: 'center',
                marginVertical: 5,
              }}>
              <View style={{alignSelf: 'flex-start'}}>
                <Message />
              </View>
              <Text style={[styles.hiddenText, {marginLeft: 8}]}>
                {data?.details?.email}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              disabled
              // onPress={() => dialCall(data?.telephone)}
              style={{
                flexDirection: 'row',
                width: DIMENSIONS.SCREEN_WIDTH * 0.7,
                alignSelf: 'center',
                alignItems: 'center',
                // justifyContent: 'center',
                marginVertical: 5,
              }}>
              <View style={{alignSelf: 'flex-start'}}>
                <Phone />
              </View>
              <Text style={styles.hiddenText}>{data?.details?.telephone}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              disabled
              // onPress={openMaps}
              style={{
                flexDirection: 'row',
                width: DIMENSIONS.SCREEN_WIDTH * 0.7,
                alignSelf: 'center',
                alignItems: 'center',
                // justifyContent: 'center',
                marginVertical: 5,
              }}>
              <View style={{alignSelf: 'flex-start'}}>
                <LocationPin />
              </View>
              <Text style={styles.hiddenText}>
                {data?.house_number.trim() +
                  ' ' +
                  data?.details?.location.trim() +
                  ', ' +
                  data?.details?.city.trim() +
                  '-' +
                  data?.p_code.trim() +
                  ', ' +
                  data?.details?.country_name.trim()}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      <ActivityLoader visible={loader} />
    </>
  );
};

export default ViewRequest;

const styles = StyleSheet.create({
  row: {width: '100%', flexDirection: 'row', alignItems: 'center'},
  boldText: {
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.1,
    lineHeight: 24,
    margin: 5,
    color: COLORS.BLACK,
  },
  text: {
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 12,
    fontWeight: '400',
    letterSpacing: 0.1,
    lineHeight: 24,
    margin: 5,
    color: COLORS.BLACK,
  },
  hiddenText: {
    color: COLORS.BLACK,
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 14,
    lineHeight: 16,
    letterSpacing: 0.5,
    fontWeight: '600',
    marginLeft: 10,
    // textAlign: 'justify',
    width: '90%',
  },
  leadDetails: {
    color: COLORS.INACTIVE,
    fontFamily: FONTS.ROBOTO_REGULAR,
    fontSize: 14,
    fontWeight: '300',
    // textAlign: 'justify',
    marginHorizontal: 10,
    lineHeight: 22,
  },
  leadDetails2: {
    color: COLORS.BLACK,
    fontFamily: FONTS.ROBOTO_REGULAR,
    fontSize: 14,
    fontWeight: '300',
    // textAlign: 'justify',
    marginHorizontal: 10,
    lineHeight: 22,
  },
});
