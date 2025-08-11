import React, {useCallback, useEffect, useState} from 'react';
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
import {ADMIN_API, API} from '../../../api/api';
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
import {useFocusEffect} from '@react-navigation/native';

const ViewRequest = ({navigation, route}: any) => {
  const {datas, lead_id} = route.params;
  const [loader, setLoader] = useState(false);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [data, setData] = useState<any>([]);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);

  const dispatch = useDispatch();
  const {invoicesData, userID} = useSelector((state: any) => state);

  const handleRefresh = () => {
    setRefresh(true);
    getUserData()
  };

  useFocusEffect(
    useCallback(() => {
      getUserData();
    }, []),
  );

  const getUserData = async () => {
    setRefresh(true);
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: ADMIN_API.VIEW_SPAM_LEAD + '/' + lead_id,
        method: 'GET',
      });
      if (res.data) {
        console.log('HAS VIEW SA DATA', res.data?.data);
        setData(res.data?.data);
        const newData: any = res.data?.data?.cat_assigned
          ? Object.entries(res.data?.data?.cat_assigned).map(([key, value]) => ({
              label: key,
              value: value,
            }))
          : [];
        setCategories(newData);
        const newData2: any = res.data?.data?.sub_cat_assigned
          ? Object.entries(res.data?.data?.sub_cat_assigned).map(([key, value]) => ({
              label: key,
              value: value,
            }))
          : [];
        setSubCategories(newData2);
        setRefresh(false);
      }
    } catch (error) {
      console.log('ERRRR REGSITER FILTERS', error);
      setRefresh(false);
    }
  };

  const BoldText = ({children}: any) => (
    <Text style={{fontWeight: '500'}}>{children}</Text>
  );
  const segments = data?.lead_details?.lead_main_desc.split(/<\/?b>/g);

  return (
    <>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refresh}
            colors={[COLORS.DARK_BLUE]}
            onRefresh={handleRefresh}
          />
        }
        style={{backgroundColor: COLORS.WHITE, padding: 10}}>
        <View style={{padding: 10}}>
          <Text style={styles.leadDetails2}>
            {segments?.map((text: any, index: number) => {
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
            <Text style={styles.leadDetails2}>
              {data?.lead_details?.execution_date}
            </Text>
          </Text>
          <View style={{height: 5}} />
          <Text style={[styles.leadDetails, {fontWeight: 'bold'}]}>
            Beschrijving opdracht:{' '}
            <Text style={styles.leadDetails2}>
              {data?.lead_details?.job_description}
            </Text>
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
                {data?.lead_details?.first_name +
                  ' ' +
                  data?.lead_details?.last_name}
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
                {data?.lead_details?.email}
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
              <Text style={styles.hiddenText}>
                {data?.lead_details?.telephone}
              </Text>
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
                {data?.lead_details?.house_number +
                  ' ' +
                  data?.lead_details?.location +
                  ', ' +
                  data?.lead_details?.city}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View
          style={{
            marginTop: 15,
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginHorizontal: 15,
          }}>
          <View style={{flexDirection: 'column'}}>
            <Text style={styles.text2}>
              Deze lead is toegewezen{'\n'}aan deze categorieën:
            </Text>
            {categories.map((item: any, index) => {
              return (
                <Text style={styles.text3}>
                  {index + 1 + '. ' + item?.value}
                </Text>
              );
            })}
          </View>
          <View style={{flexDirection: 'column'}}>
            <Text style={styles.text2}>
              Deze lead is toegewezen{'\n'}aan deze subcategorieën:
            </Text>
            {subCategories.map((item: any, index) => {
              return (
                <Text style={styles.text3}>
                  {index + 1 + '. ' + item?.value}
                </Text>
              );
            })}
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
  text2: {
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.1,
    lineHeight: 20,
    color: COLORS.BLACK,
    marginBottom: 5,
  },
  text3: {
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 14,
    fontWeight: '400',
    letterSpacing: 0.1,
    lineHeight: 20,
    color: COLORS.BLACK,
    marginVertical: 2,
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
