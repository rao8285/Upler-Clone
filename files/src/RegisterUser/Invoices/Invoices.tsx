import React, { useEffect, useState } from 'react';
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
import { API } from '../../../api/api';
import axios from 'axios';
import moment from 'moment';
import * as yup from 'yup';
import ActivityLoader from '../../../components/ActivityLoader';
import { COLORS, DIMENSIONS, FONTS } from '../../../constants/index';
import { HomeCalender } from '../../../assets/svgs/HomeCalender';
import { InvoiceIcon } from '../../../assets/svgs/InvoiceIcon';
import { InvoicePrice } from '../../../assets/svgs/InvoicePrice';
import { useSelector, useDispatch } from 'react-redux';
import Config from 'react-native-config';
import {
  setInvoicesData,
  setRefundsData,
  setTransactionsData,
} from '../../../redux/actions';
import RNFetchBlob from 'rn-fetch-blob';
import RNFS from 'react-native-fs';
import { PLATFORM_IOS } from '../../../constants/DIMENSIONS';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import notifee, { EventType } from '@notifee/react-native';

const Invoices = ({ navigation }: any) => {
  const [loader, setLoader] = useState(false);
  const [refresh, setRefresh] = useState<boolean>(false);
  const dispatch = useDispatch();
  const { invoicesData, userID } = useSelector((state: any) => state);

  const handleRefresh = () => {
    // setTimeout(() => {
    //   setRefresh(false);
    // }, 2000);
    getInvoices();
  };
  useEffect(() => {
    getInvoices();
  }, []);
  const getInvoices = async () => {
    setRefresh(true);
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.GET_INVOICES + `/${userID}`,
      });
      if (res) {
        setRefresh(false);
        //console.log('Invoices', res.data);
        res.data?.recent_transactions != 'no data'
          ? dispatch(setTransactionsData(res.data?.recent_transactions))
          : dispatch(setTransactionsData([]));
        res.data?.last_invoices != 'no data'
          ? dispatch(setInvoicesData(res.data?.last_invoices))
          : dispatch(setInvoicesData([]));
        res.data?.refunds != 'no data'
          ? dispatch(setRefundsData(res.data?.refunds))
          : dispatch(setRefundsData([]));
      }
    } catch (error) {
      setRefresh(false);
      dispatch(setTransactionsData([]));
      dispatch(setInvoicesData([]));
      dispatch(setRefundsData([]));
      console.log('GInvoice Er', error);
    }
  };

  const downloadInvoice = async (invoice: any) => {
    // axios.defaults.params = {
    //   key: Config.REACT_APP_API_KEY,
    // };
    // const res = await axios({
    //   url: `https://testcrm.vakmangids.be/api/download-invoice/1467/${invoice}`,
    // });
    Toast.show({ text1: 'Factuur downloaden', type: 'iPhone' });
    const fileUrl = `https://leads.vakmangids.com/api/download-invoice/${userID}/${invoice.id}?key=${Config.REACT_APP_API_KEY}`;
    const fileDest = `${RNFetchBlob.fs.dirs.DownloadDir}/${moment(
      invoice.created_at.split('T')[0],
    )
      .format('MMMM YYYY')
      .replace(' ', '_')}.pdf`;
    console.log(fileDest);
    {
      if (PLATFORM_IOS) {
        await Linking.openURL(
          `https://leads.vakmangids.com/api/download-invoice/${userID}/${invoice.id}?key=${Config.REACT_APP_API_KEY}`,
        );
      } else {
        const channelId = await notifee.getChannels();
        await notifee.displayNotification({
          id: 'Invoice',
          title: 'Factuur downloaden',
          android: {
            channelId: channelId[0].id,
            progress: {
              indeterminate: true,
            },
            // channelId: channelId[0]
          },
        });
        await RNFetchBlob.config({
          fileCache: true,
          addAndroidDownloads: {
            useDownloadManager: true,
            notification: true,
            title: `${moment(invoice.created_at.split('T')[0])
              .format('MMMM YYYY')
              .replace(' ', '_')}.pdf`,
            path: fileDest,
            description: 'Downloading file...',
          },
          // IOSBackgroundTask: true, // Add this for iOS background downloads
          // path: fileDest,
          // appendExt: '.zip'
        })
          .fetch('GET', fileUrl, {
            'Content-Type': 'application/pdf',
            // key: 'Config.REACT_APP_API_KEY',
          })
          .then(res => {
            console.log('File downloaded successfully!', res);
            PLATFORM_IOS
              ? Toast.show({
                  text1: `Factuur Locatie`,
                  type: 'success',
                  autoHide: true,
                  visibilityTime: 10000,
                  text2: fileDest,
                })
              : ToastAndroid.show(
                  `Factuur Locatie ${fileDest}`,
                  ToastAndroid.SHORT,
                );
            // Linking.openURL(`file://${fileDest}`);
          })
          .catch(err => {
            Toast.show({
              text1: `Fout bij het downloaden van Factuur, probeer het later opnieuw`,
              type: 'iPhone',
              props: { numberLines: 2 },
            });
            console.log(err);
          });
        notifee.cancelDisplayedNotification(channelId[0].id);
      }
    }
    console.log(fileUrl);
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
        contentContainerStyle={{ paddingBottom: 10 }}
        style={{ backgroundColor: COLORS.WHITE, paddingVertical: 10 }}
      >
        {invoicesData.length >= 1 ? (
          invoicesData.map((item: any) => (
            <View
              key={item.id}
              style={{
                width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                alignSelf: 'center',
                borderRadius: 10,
                borderWidth: 1,
                borderColor: '#CAC4D0',
                padding: 10,
                marginVertical: 10,
              }}
            >
              <View style={styles.row}>
                <HomeCalender />
                <Text
                  style={[styles.boldText, { textTransform: 'capitalize' }]}
                >
                  {moment(item.created_at.split('T')[0]).format('MMMM YYYY')}
                </Text>
              </View>
              <View style={styles.row}>
                <InvoiceIcon />
                <Text style={styles.boldText}>FACTUURNUMMER :</Text>
                <Text style={styles.text}>{item.invoice_id}</Text>
              </View>
              <View style={styles.row}>
                <InvoicePrice />
                <Text style={styles.boldText}>TOTAALBEDRAG : </Text>
                <Text style={styles.text}>{'€ ' + item.amount}</Text>
              </View>
              <TouchableOpacity
                onPress={() => downloadInvoice(item)}
                style={{
                  width: '30%',
                  borderRadius: 5,
                  borderWidth: 1,
                  padding: 5,
                  borderColor: '#79747E',
                  margin: 10,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text
                  style={{
                    fontFamily: FONTS.ROBOTO_REGULAR,
                    fontSize: 14,
                    color: '#1C1B1F',
                    lineHeight: 20,
                  }}
                >
                  Download
                </Text>
              </TouchableOpacity>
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
            }}
          >
            <Text
              style={{
                color: COLORS.BLACK,
                // width: DIMENSIONS.SCREEN_WIDTH * 0.5,
                fontSize: 12,
                fontFamily: FONTS.ROBOTO_BOLD,
                letterSpacing: 0.1,
                lineHeight: 16,
              }}
            >
              U heeft geen facturen beschikbaar
            </Text>
          </View>
        )}
      </ScrollView>
      <ActivityLoader visible={loader} />
    </>
  );
};

export default Invoices;

const styles = StyleSheet.create({
  row: { width: '100%', flexDirection: 'row', alignItems: 'center' },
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
