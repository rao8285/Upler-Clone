import React, {useState, useEffect} from 'react';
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
import { navigationRef } from '../../App';

const FAQSlider = ({data}: any, index: number) => {
  const [changeHeight, setChangeHeight] = useState(300);
  const [opened, setOpened] = useState(false);

  const openWebsite = async () => {
    navigationRef.current?.navigate('ProfileTabs',{screen: 'Accounts'})
    // try {
    //   await Linking.openURL('https://www.');
    // } catch (error) {
    //   console.log('OPENLINK ERRRRRR', error);
    // }
  };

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
            {
              flex: 1,
              marginVertical: 10,
              paddingTop: 5,
              paddingBottom: 5,
              height: DIMENSIONS.SCREEN_WIDTH * 0.2,
              overflow: 'hidden',
              backgroundColor: COLORS.WHITE,
            },
          ]}>
          <View
            style={{
              width: '100%',
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            <Text
              style={{
                color: COLORS.BLACK,
                fontFamily: FONTS.ROBOTO_MEDIUM,
                fontSize: 16,
                fontWeight: '600',
                marginTop: 10,
                // textAlign: 'left',
                marginHorizontal: 10,
                lineHeight: 24,
                letterSpacing: 0.3,
                // width: data.id == 4||data.id == 11 ? '80%' : '90%',
                width: '90%',
                paddingRight: 10,
                // marginRight: data.id == 4||data.id == 11 ? 40 :10
                marginRight: 10
              }}>
              {data?.heading}
            </Text>
            <Image
              source={require('../assets/images/down_arrow.png')}
              resizeMode="contain"
              style={[
                {width: 10, height: 10, alignSelf: 'center', marginTop: 10},
                {
                  transform: [{rotate: '0deg'}],
                },
              ]}
            />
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
            {
              flex: 1,
              marginVertical: 10,
              paddingTop: 5,
              paddingBottom: 5,
              height: 'auto',
              overflow: 'hidden',
              backgroundColor: COLORS.LIGHT_BLUE,
            },
          ]}>
          <View
            style={
              {
                marginBottom: 10
                // height: 'auto' : '15%',
                //   backgroundColor: COLORS.BLACK,
                // maxHeight: '100%',
              }
            }>
            <View
              style={{
                width: '100%',
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <Text
                style={{
                  color: COLORS.BLACK,
                  fontFamily: FONTS.ROBOTO_MEDIUM,
                  fontSize: 16,
                  fontWeight: '600',
                  marginTop: 10,
                  // textAlign: 'left',
                  marginHorizontal: 10,
                  lineHeight: 24,
                  letterSpacing: 0.3,
                  width: '90%',
                  paddingRight: 10,
                  marginRight: 10
                }}>
                {data?.heading}
              </Text>
              <Image
                source={require('../assets/images/down_arrow.png')}
                resizeMode="contain"
                style={[
                  {width: 10, height: 10, alignSelf: 'center', marginTop: 10},
                  {
                    transform: [{rotate: '180deg'}],
                  },
                ]}
              />
            </View>
            <HorizontalLine mV={15} height={1} />
            <Text
              style={{
                color: COLORS.INACTIVE,
                fontFamily: FONTS.ROBOTO_REGULAR,
                fontSize: 14,
                fontWeight: '300',
                // textAlign: 'left',
                marginHorizontal: 10,
                lineHeight: 22,
                height: opened ? 'auto' : '40%',
              }}>
              {data?.info}
            </Text>
            {data?.link && (
              <TouchableOpacity onPress={() => openWebsite() }>
                <Text
                  style={{
                    color: COLORS.BLUE,
                    fontFamily: FONTS.ROBOTO_REGULAR,
                    fontSize: 14,
                    fontWeight: '300',
                    // textAlign: 'left',
                    marginHorizontal: 10,
                    lineHeight: 22,
                  }}>
                 klik hier om de betreffende optie te openen
                </Text>
              </TouchableOpacity>
            )}
          </View>
          {/* </View> */}
        </TouchableOpacity>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    width: DIMENSIONS.SCREEN_WIDTH * 0.9,
    shadowColor: '#dfe9f7',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.21,
    shadowRadius: 8.19,
    elevation: 11,
    paddingHorizontal: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.BORDER_COLOR2,
    marginHorizontal: 10,
    alignSelf: 'center',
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
});

export default FAQSlider;
