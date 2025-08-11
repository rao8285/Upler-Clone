import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ToastAndroid,
  TextInput,
  ScrollView,
  RefreshControl,
} from 'react-native';
import {API} from '../../../api/api';
import axios from 'axios';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants/index';
import {HomeCalender} from '../../../assets/svgs/HomeCalender';
import {InvoiceIcon} from '../../../assets/svgs/InvoiceIcon';
import {Info} from '../../../assets/svgs/Info';
import ActivityLoader from '../../../components/ActivityLoader';
import moment from 'moment';
import {InvoicePrice} from '../../../assets/svgs/InvoicePrice';
import {useSelector, useDispatch} from 'react-redux';
import Config from 'react-native-config';
import {
  setInvoicesData,
  setRefundsData,
  setTransactionsData,
} from '../../../redux/actions';

// create a component
const RecentTransactions = (props: any) => {
  const [loader, setLoader] = useState(false);
  const [refresh, setRefresh] = useState<boolean>(false);
  const dispatch = useDispatch();
  const {transactionsData, userID} = useSelector((state: any) => state);

  const handleRefresh = () => {
    setRefresh(true);
    setTimeout(() => {
      setRefresh(false);
    }, 2000);
    getInvoices();
  };

  useEffect(() => {
    console.log('transactionsData', transactionsData.length);
  }, []);

  const getInvoices = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.GET_INVOICES + `/${userID}`,
      });
      if (res) {
        //console.log('Invoices', res.data);
        res.data?.recent_transactions != 'no data'
          ? dispatch(setTransactionsData(res.data?.recent_transactions))
          : dispatch(setTransactionsData([]));
        res.data?.last_invoices != 'no data'
        ?dispatch(setInvoicesData(res.data?.last_invoices))
          : dispatch(setInvoicesData([]));
        res.data?.refunds != 'no data'
          ? dispatch(setRefundsData(res.data?.refunds))
          : dispatch(setRefundsData([]));
      } 
    } catch (error) {
      dispatch(setTransactionsData([]));
      dispatch(setInvoicesData([]));
      dispatch(setRefundsData([]));
      console.log('GInvoice Er', error);
    }
  };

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
        style={{backgroundColor: COLORS.WHITE, paddingVertical: 10}}>
        {transactionsData.length >= 1 ? (
          transactionsData.map((item: any) => (
            <View
              key={item.lead_id}
              style={{
                width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                alignSelf: 'center',
                borderRadius: 10,
                borderWidth: 1,
                borderColor: '#CAC4D0',
                padding: 10,
                marginVertical: 10,
              }}>
              <View style={styles.row}>
                <HomeCalender />
                <Text style={[styles.boldText, {textTransform: 'capitalize'}]}>
                  {moment(item.lead_created_at.split('T')[0]).format(
                    'MMMM YYYY',
                  )}
                </Text>
              </View>
              <View style={styles.row}>
                <InvoiceIcon />
                <Text style={styles.boldText}>FACTUURNUMMER :</Text>
                <Text style={styles.text}>{item.lead_id}</Text>
              </View>
              <View style={styles.row}>
                <InvoicePrice />
                <Text style={styles.boldText}>TOTAALBEDRAG : </Text>
                <Text style={styles.text}>
                  {'€'}
                  {item.lead_amount}
                </Text>
              </View>
              <View style={styles.row}>
                <View
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'row',
                    alignSelf: 'flex-start',
                  }}>
                  <Info />
                  <Text style={styles.boldText}>BESCHRIJVING : </Text>
                </View>
                <Text
                  style={[
                    styles.text,
                    {
                      textAlign: 'left',
                      width: '50%',
                      lineHeight: 16,
                      textAlignVertical: 'center',
                    },
                  ]}>
                  {item.lead_description}
                </Text>
              </View>
            </View>
          ))
        ) : (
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
              U heeft geen facturen beschikbaar
            </Text>
          </View>
        )}
      </ScrollView>
      <ActivityLoader visible={loader} />
    </>
  );
};

// define your styles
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
});

//make this component available to the app
export default RecentTransactions;
