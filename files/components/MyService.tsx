import React, {useState, useEffect, memo} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Animated,
  Linking,
} from 'react-native';
import {COLORS, DIMENSIONS, FONTS} from '../constants';
import moment from 'moment';
import HorizontalLine from './HorizontalLine';
import {PersonalDetails} from '../assets/svgs/PersonalDetails';
import {Message} from '../assets/svgs/Message';
import {Phone} from '../assets/svgs/Phone';
import {LocationPin} from '../assets/svgs/LocationPin';
import {Sold} from '../assets/svgs/Sold';
import {Info} from '../assets/svgs/Info';
import {HomeCalender} from '../assets/svgs/HomeCalender';
import {Clock} from '../assets/svgs/Clock';
import Button from './Button';
import {navigationRef} from '../../App';
import axios from 'axios';
import {PLATFORM_IOS} from '../constants/DIMENSIONS';
import {useSelector} from 'react-redux';
import {MailBox} from '../assets/svgs/MailBox';
import getCoordinates from '../src/RegisterUser/Filters/getCoordinates';

const MyService = ({data}: any, index: number) => {
  const [changeHeight, setChangeHeight] = useState(300);
  const [opened, setOpened] = useState(false);
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const {refundsLeads} = useSelector((state: any) => state);

  const {coords} = getCoordinates({
    pincode: data?.lead_details?.postal_code,
    radius: 1,
  });
  const BoldText = ({children}: any) => (
    <Text style={{fontWeight: 'bold'}}>{children}</Text>
  );
  useEffect(() => {
    // handleGeocode();
    setLatitude(coords.latitude?.toString() ?? '');
    setLongitude(coords.longitude?.toString() ?? '');
  }, []);

  const dialCall = async (phone: string) => {
    try {
      let phoneNumber = `tel:${phone}`;
      // PLATFORM_IOS
      //   ? (phoneNumber = `telprompt:${phone}`)
      //   : (phoneNumber = `tel:${phone}`);
      await Linking.openURL(phoneNumber);
    } catch (error) {
      console.log('DIAL ERRRR', error);
    }
  };

  const handleGeocode = () => {
    axios
      .get('https://maps.googleapis.com/maps/api/geocode/json', {
        params: {
          address:
            data?.lead_details?.house_number +
            ' ' +
            data?.lead_details?.location +
            ', ' +
            data?.lead_details?.city +
            '-' +
            data?.lead_details?.postal_code +
            ', ' +
            data?.lead_details?.country_name,
          key: 'AIzaSyDfZc2ud9lrHzmNRyKhLmY6Bpef7lYk8FE',
        },
      })
      .then(response => {
        const {results} = response.data;
        if (results.length > 0) {
          const {lat, lng} = results[0].geometry.location;
          setLatitude(lat);
          setLongitude(lng);
        }
      })
      .catch(error => {
        console.log('Error:', error);
      });
  };

  const openMaps = async () => {
    const mapsUrl = PLATFORM_IOS
      ? `http://maps.apple.com/?ll=${latitude},${longitude}`
      : `geo:${latitude},${longitude}`;
    await Linking.openURL(mapsUrl);
  };
  const segments = data?.lead_details?.lead_main_desc.split(/<\/?b>/g)
    ? data?.lead_details?.lead_main_desc.split(/<\/?b>/g)
    : [];
  return (
    <>
      {!opened ? (
        <TouchableOpacity
          onPress={() => {
            setOpened(!opened);
          }}
          activeOpacity={0.9}
          style={[
            styles.container,
            styles.elevation,
            {
              flex: 1,
              marginVertical: 10,
              paddingTop: 20,
              paddingBottom: 0,
              // height: DIMENSIONS.SCREEN_WIDTH * 0.85,
              // overflow: 'hidden',
              backgroundColor: COLORS.WHITE,
            },
          ]}>
          <View style={[styles.timeRow, {width: '100%'}]}>
            <View style={[styles.timeRowInner, {width: '30%'}]}>
              <HomeCalender />
              <Text
                style={{
                  color: COLORS.BLACK,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontSize: 12,
                  fontWeight: 'bold',
                  marginLeft: 5,
                }}>
                {data?.lead_details?.created_at}
                {/* {' ' + data?.lead_details?.lead_id} */}
              </Text>
            </View>
            {/* <View style={[styles.timeRow, {width: '35%'}]}></View> */}
            <View style={[styles.timeRowInner, {}]}>
              <Clock />
              <Text
                style={{
                  color: COLORS.LIGHT_BLACK,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontSize: 12,
                  fontWeight: '500',
                  marginLeft: 5,
                }}>
                {data?.lead_details?.execution_date}
              </Text>
            </View>
          </View>
          <View>
            <Text
              style={{
                color: COLORS.BLACK,
                fontFamily: FONTS.ROBOTO_LIGHT,
                fontSize: 16,
                fontWeight: '400',
                marginTop: 10,
                textAlign: 'left',
                marginHorizontal: 10,
                lineHeight: 24,
              }}>
              Aanvraag voor {data.lead_details?.project_type} in{' '}
              {data.lead_details?.city}
            </Text>
            <HorizontalLine mV={15} height={1.5} />
            <Text
              style={{
                color: COLORS.INACTIVE,
                fontFamily: FONTS.ROBOTO_REGULAR,
                fontSize: 14,
                fontWeight: '300',
                // textAlign: 'left',
                marginHorizontal: 10,
                lineHeight: 22,
                // height: opened ? 'auto' : '40%',
              }}>
              {segments.length >= 1
                ? segments?.map((text: any, index: number) => {
                    if (index % 2 === 1) {
                      // Not a bold section, just return the text
                      return <BoldText key={index}>{text}</BoldText>;
                    } else {
                      return text;
                      // Bold section, wrap in <BoldText>
                    }
                  })
                : data?.lead_details?.lead_main_desc}
            </Text>

            <View
              style={[
                styles.timeRow,
                {
                  width: '100%',
                  marginVertical: 15,
                  paddingBottom: 10,
                  // paddingTop: 0,
                },
              ]}>
              <TouchableOpacity
                onPress={() => {
                  setOpened(!opened);
                }}
                activeOpacity={0.9}
                style={[
                  styles.timeRowInner,
                  {
                    width: '50%',
                    padding: 5,
                    borderRadius: 5,
                    borderWidth: 1,
                    borderColor: COLORS.INACTIVE,
                  },
                ]}>
                <Info />
                <Text
                  style={{
                    color: COLORS.LIGHT_BLACK,
                    fontFamily: FONTS.ROBOTO_BOLD,
                    fontSize: 12,
                    fontWeight: '500',
                    marginLeft: 5,
                  }}>
                  Zie aanvullende informatie
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={() => {
            setOpened(!opened);
          }}
          activeOpacity={0.9}
          style={[
            styles.container,
            styles.elevation,
            {
              flex: 1,
              marginVertical: 10,
              paddingTop: 20,
              // paddingBottom: 20,
              // height: opened ? 'auto' : DIMENSIONS.SCREEN_WIDTH * 0.85,
              overflow: 'hidden',
              backgroundColor: COLORS.LIGHT_BLUE,
            },
          ]}>
          <View
            style={
              {
                // height: opened ? 'auto' : '15%',
                //   backgroundColor: COLORS.BLACK,
                // maxHeight: '100%',
              }
            }>
            <View style={[styles.timeRow, {width: '100%'}]}>
              <View style={[styles.timeRowInner, {width: '30%'}]}>
                <HomeCalender />
                <Text
                  style={{
                    color: COLORS.BLACK,
                    fontFamily: FONTS.ROBOTO_BOLD,
                    fontSize: 12,
                    fontWeight: 'bold',
                    marginLeft: 5,
                  }}>
                  {data?.lead_details?.created_at}
                </Text>
              </View>
              {/* <View style={[styles.timeRow, {width: '30%'}]}></View> */}
              <View style={[styles.timeRowInner, {}]}>
                <Clock />
                <Text
                  style={{
                    color: COLORS.LIGHT_BLACK,
                    fontFamily: FONTS.ROBOTO_BOLD,
                    fontSize: 12,
                    fontWeight: '500',
                    marginLeft: 5,
                  }}>
                  {data?.lead_details?.execution_date}
                </Text>
              </View>
            </View>
            <View>
              <Text
                style={{
                  color: COLORS.BLACK,
                  fontFamily: FONTS.ROBOTO_LIGHT,
                  fontSize: 16,
                  fontWeight: '400',
                  marginTop: 10,
                  textAlign: 'left',
                  marginHorizontal: 10,
                  lineHeight: 24,
                }}>
                Aanvraag voor {data.lead_details?.project_type} in{' '}
                {data.lead_details?.city}
              </Text>
              <HorizontalLine mV={15} height={1.5} />
              <Text style={styles.leadDetails}>
                {segments.length >= 1
                  ? segments?.map((text: any, index: number) => {
                      if (index % 2 === 1) {
                        // Not a bold section, just return the text
                        return <BoldText key={index}>{text}</BoldText>;
                      } else {
                        return text;
                        // Bold section, wrap in <BoldText>
                      }
                    })
                  : data?.lead_details?.lead_main_desc}
              </Text>
              <Text style={styles.leadDetails} />
              <Text style={[styles.leadDetails, {fontWeight: '600'}]}>
                Uitvoeringsdatum:{' '}
                <Text style={styles.leadDetails2}>
                  {data?.lead_details?.execution_date}
                </Text>
              </Text>
              <View style={{height: 5}} />
              <Text style={[styles.leadDetails, {fontWeight: '600'}]}>
                Beschrijving opdracht:{' '}
                <Text style={styles.leadDetails2}>
                  {data?.lead_details?.job_description}
                </Text>
              </Text>

              <View
                style={[
                  styles.timeRow,
                  {
                    width: '100%',
                    marginVertical: 10,
                    // paddingBottom: 10,
                    // paddingTop: 0,
                  },
                ]}>
                <TouchableOpacity
                  onPress={() => {
                    setOpened(!opened);
                  }}
                  activeOpacity={0.9}
                  style={[
                    styles.timeRowInner,
                    {
                      width: '45%',
                      padding: 5,
                      borderRadius: 5,
                      borderWidth: 1,
                      borderColor: COLORS.INACTIVE,
                    },
                  ]}>
                  <Info />
                  <Text
                    style={{
                      color: COLORS.LIGHT_BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontSize: 12,
                      fontWeight: '500',
                    }}>
                    Extra info sluiten
                  </Text>
                </TouchableOpacity>
              </View>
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
              }}>
              <View
                style={{
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingVertical: 5,
                }}>
                <TouchableOpacity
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
                  <Text style={[styles.hiddenText, {marginLeft: 8}]}>
                    {data?.lead_details?.first_name +
                      ' ' +
                      data?.lead_details?.last_name}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() =>
                    Linking.openURL(`mailto:${data?.lead_details?.email}`)
                  }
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
                  <Text style={styles.hiddenText}>
                    {data?.lead_details?.email}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => dialCall(data?.lead_details?.telephone)}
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
                  onPress={openMaps}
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
                      data?.lead_details?.country_name}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={openMaps}
                  style={{
                    flexDirection: 'row',
                    width: DIMENSIONS.SCREEN_WIDTH * 0.7,
                    alignSelf: 'center',
                    alignItems: 'center',
                    // justifyContent: 'center',
                    marginVertical: 5,
                  }}>
                  <View style={{alignSelf: 'flex-start', marginLeft: -5}}>
                    <MailBox />
                  </View>
                  <Text style={styles.hiddenText}>
                    {data?.lead_details?.city +
                      '-' +
                      data?.lead_details?.postal_code}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            {data?.lead_details?.amount == '' &&
            data?.lead_details?.price_type == '' ? (
              <></>
            ) : !refundsLeads.includes(data.lead_details.lead_id) ? (
              <TouchableOpacity
                onPress={() => {
                  navigationRef.navigate('Refunds', {
                    lead_id: data?.lead_details?.lead_id,
                    main_lead_id: data?.lead_details?.main_lead_id,
                  });
                }}
                activeOpacity={0.9}
                style={[
                  styles.timeRowInner,
                  {
                    width: '65%',
                    padding: 5,
                    borderRadius: 5,
                    borderWidth: 1,
                    borderColor: COLORS.INACTIVE,
                    marginBottom: 15,
                    marginLeft: 10,
                  },
                ]}>
                <Image
                  source={require('../assets/images/RefundIcon.png')}
                  style={{width: 15, height: 15, resizeMode: 'contain'}}
                />
                <Text
                  style={{
                    color: COLORS.LIGHT_BLACK,
                    fontFamily: FONTS.ROBOTO_BOLD,
                    fontSize: 14,
                    fontWeight: '400',
                    lineHeight: 20,
                    letterSpacing: 0.1,
                    marginLeft: 5,
                  }}>
                  Terugbetaling aanvragen
                </Text>
              </TouchableOpacity>
            ) : (
              <Text
                style={{
                  color: COLORS.LIGHT_BLACK,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontSize: 14,
                  fontWeight: '400',
                  lineHeight: 20,
                  letterSpacing: 0.1,
                  marginLeft: 5,
                  marginBottom: 15,
                }}>
                Reeds terugbetaald
              </Text>
            )}
            {/* {parseInt(data?.lead_details?.limit) != 0 && (
              <>
                <View
                  style={[styles.timeRow, {width: '100%', marginVertical: 5}]}>
                  <Button
                    bgColor={COLORS.DARK_BLUE}
                    onPress={() => console.log('first')}
                    text="Lead kopen"
                    bR={30}
                    pV={12}
                    pH={15}
                    textColor={COLORS.WHITE}
                    w={DIMENSIONS.SCREEN_WIDTH * 0.35}
                  />
                  <View style={[{width: '40%'}]}>
                    <Text
                      style={{
                        color: COLORS.LIGHT_BLACK,
                        fontFamily: FONTS.ROBOTO_BOLD,
                        fontSize: 12,
                        fontWeight: '500',
                        textDecorationLine: data?.lead_discount[0]
                          ?.discount_price
                          ? 'line-through'
                          : 'none',
                      }}>
                      Normale prijs: €{data?.lead_details?.normal_price}
                    </Text>
                  </View>
                </View>
                <View
                  style={[styles.timeRow, {width: '100%', marginBottom: 15}]}>
                  <Button
                    bgColor={COLORS.SKY_BLUE}
                    onPress={() => console.log('first')}
                    text="Exclusief aankopen"
                    bR={30}
                    pV={12}
                    pH={15}
                    textColor={COLORS.BLACK}
                    textStyle={{
                      fontWeight: '700',
                      fontFamily: FONTS.ROBOTO_BOLD,
                      color: COLORS.BLACK,
                    }}
                    w={'half'}
                  />
                  <View style={[{width: '40%'}]}>
                    <Text
                      style={{
                        color: COLORS.LIGHT_BLACK,
                        fontFamily: FONTS.ROBOTO_BOLD,
                        fontSize: 12,
                        fontWeight: '500',
                        textDecorationLine: data?.lead_discount[0]
                          ?.ex_discount_price
                          ? 'line-through'
                          : 'none',
                      }}>
                      Exclusieve prijs: €{data?.lead_details?.exclusive_price}
                    </Text>
                  </View>
                </View>
              </>
            )} */}
          </View>
        </TouchableOpacity>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    width: DIMENSIONS.SCREEN_WIDTH * 0.9,
    // shadowColor: '#BED3EE',
    shadowOffset: {
      width: 0,
      height: 18,
    },
    // shadowOpacity: 0.21,
    // shadowRadius: 8.19,
    // elevation: 11,
    paddingHorizontal: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.BORDER_COLOR2,
    marginHorizontal: 10,
    alignSelf: 'center',
  },
  elevation: {
    shadowColor: COLORS.DARK_BLUE,
    elevation: 20,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  timeRowInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  hiddenText: {
    color: COLORS.BLACK,
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 14,
    lineHeight: 16,
    letterSpacing: 0.5,
    fontWeight: '600',
    marginHorizontal: 10,
  },
  leadDetails: {
    color: COLORS.INACTIVE,
    fontFamily: FONTS.ROBOTO_REGULAR,
    fontSize: 14,
    fontWeight: '300',
    // textAlign: 'left',
    marginHorizontal: 10,
    lineHeight: 22,
  },
  leadDetails2: {
    color: COLORS.BLACK,
    fontFamily: FONTS.ROBOTO_REGULAR,
    fontSize: 14,
    fontWeight: '300',
    // textAlign: 'left',
    marginHorizontal: 10,
    lineHeight: 22,
  },
});

export default memo(MyService);
