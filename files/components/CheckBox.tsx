import React, {FC, useState, useCallback, useEffect} from 'react';
import {
  TouchableOpacity,
  Text,
  TouchableNativeFeedbackProps,
  View,
  Image,
  Linking,
} from 'react-native';
import {COLORS, DIMENSIONS, FONTS} from '../constants';
import {WhiteTick} from '../assets/svgs/WhiteTick';
import {Minus} from '../assets/svgs/Minus';

export type Props = TouchableNativeFeedbackProps & {
  textColor?: string;
  textSize?: number;
  style?: {};
  textStyle?: {};
  pH?: number;
  pV?: number;
  radioColor: string;
  selected: boolean;
  setSelected: Function;
  selected1: string;
  setSelected1: Function;
  mV?: number | 10;
  errors: any;
  // touched: boolean | undefined;
  value: string;
  bColor?: string;
  boxD?: number;
  w?: 'half' | 'full';
  screen?: 'applicant';
  customText?: 'push' | 'privacy';
};

const CheckBox: FC<Props> = ({...Props}) => {
  const splitedText =
    Props.value.length > 40
      ? Props.value.includes('-')
        ? Props.value.split('-')
        : Props.value.includes('/')
        ? Props.value.split('/')
        : []
      : [];
  return (
    <>
      {Props.screen !== 'applicant' ? (
        <>
          <View
            style={
              Props.style
                ? Props.style
                : {
                    paddingHorizontal: Props.pH ? Props.pH : 5,
                    paddingVertical: Props.pV ? Props.pV : 5,
                    alignSelf: 'center',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width:
                      Props.w == 'half'
                        ? DIMENSIONS.SCREEN_WIDTH * 0.45
                        : Props.w == 'full'
                        ? DIMENSIONS.SCREEN_WIDTH * 0.9
                        : DIMENSIONS.SCREEN_WIDTH * 0.9,
                    // backgroundColor: COLORS.ACTIVE_TAB,
                  }
            }>
            <TouchableOpacity
              onPress={() => {
                Props.setSelected(!Props.selected);
              }}
              style={{
                // width: '10%',
                alignItems: 'center',
                flexDirection: 'row',
                marginVertical: 5,
                marginRight: 5,
                alignSelf: 'baseline',
              }}>
              <View
                style={{
                  height: Props.boxD ? Props.boxD : 15,
                  width: Props.boxD ? Props.boxD : 15,
                  backgroundColor: Props.selected
                    ? COLORS.DARK_BLUE
                    : COLORS.WHITE,
                  borderColor: Props.selected
                    ? COLORS.DARK_BLUE
                    : COLORS.BORDER_COLOR,
                  borderWidth: 1.5,
                  marginRight: 5,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                {Props.selected ? (
                  <Image
                    source={require('../assets/images/WhiteTick.png')}
                    style={{height: 10, width: 10, flex: 1}}
                    resizeMode="contain"
                  />
                ) : (
                  <View style={{height: 10, width: 10, flex: 1}} />
                )}
              </View>
            </TouchableOpacity>
            {Props.customText == 'privacy' ? (
              <Text
                style={
                  Props.textStyle
                    ? Props.textStyle
                    : {
                        color: Props.textColor
                          ? Props.textColor
                          : COLORS.INACTIVE,
                        fontFamily: FONTS.ROBOTO_BOLD,
                        fontSize: Props.textSize ? Props.textSize : 14,
                        fontWeight: '500',
                        // backgroundColor: COLORS.ACTIVE_TAB,
                      }
                }>
                Door dit formulier te gebruiken, gaat u akkoord met onze
                {
                  <TouchableOpacity
                    onPress={() =>
                      Linking.openURL('https://vakmangids.com/privacy-policy/')
                    }>
                    <Text
                      style={{
                        color: COLORS.BLUE,
                        fontFamily: FONTS.ROBOTO_BOLD,
                        fontSize: Props.textSize ? Props.textSize : 14,
                        fontWeight: '500',
                        paddingHorizontal: 5,
                        // backgroundColor: 'red',
                        top: 2,
                        textAlignVertical: 'bottom',
                      }}>
                      privacy en cookiebeleid
                    </Text>
                  </TouchableOpacity>
                }
                en
                {
                  <TouchableOpacity
                    onPress={() =>
                      Linking.openURL(
                        'https://vakmangids.com/algemene-voorwaarden/',
                      )
                    }>
                    <Text
                      style={{
                        color: COLORS.BLUE,
                        fontFamily: FONTS.ROBOTO_BOLD,
                        fontSize: Props.textSize ? Props.textSize : 14,
                        fontWeight: '500',
                        paddingHorizontal: 5,
                        // backgroundColor: 'red',
                        top: 2,
                        textAlignVertical: 'bottom',
                      }}>
                      algemene voorwaarden.
                    </Text>
                  </TouchableOpacity>
                }
              </Text>
            ) : Props.customText == 'push' ? (
              <Text
                style={
                  Props.textStyle
                    ? Props.textStyle
                    : {
                        color: Props.textColor
                          ? Props.textColor
                          : COLORS.INACTIVE,
                        fontFamily: FONTS.ROBOTO_BOLD,
                        fontSize: Props.textSize ? Props.textSize : 14,
                        fontWeight: '500',
                        // backgroundColor: COLORS.ACTIVE_TAB,
                      }
                }>
                Door op deze knop te klikken, gaat u akkoord met het ontvangen
                van
                {
                  <TouchableOpacity
                    onPress={() => Linking.openURL('vakmangids.com')}>
                    <Text
                      style={{
                        color: COLORS.BLUE,
                        fontFamily: FONTS.ROBOTO_BOLD,
                        fontSize: Props.textSize ? Props.textSize : 14,
                        fontWeight: '500',
                        paddingHorizontal: 5,
                        // backgroundColor: 'red',
                        top: 2,
                        textAlignVertical: 'bottom',
                      }}>
                      pushmeldingen
                    </Text>
                  </TouchableOpacity>
                }
                voor het ontvangen van verzoeken.
              </Text>
            ) : (
              <Text
                style={
                  Props.textStyle
                    ? Props.textStyle
                    : {
                        color: Props.textColor
                          ? Props.textColor
                          : COLORS.INACTIVE,
                        fontFamily: FONTS.ROBOTO_BOLD,
                        fontSize: Props.textSize ? Props.textSize : 14,
                        fontWeight: '500',
                        width: '100%',
                        paddingRight: 10,
                        // marginRight: 20,
                        // backgroundColor: COLORS.ACTIVE_TAB,
                        paddingVertical: splitedText.length <= 0 ? 5 : 0,
                        // padding: 10
                      }
                }>
                {splitedText.length <= 0
                  ? Props.value
                  : `${splitedText[0]}\n${splitedText[1]}`}
              </Text>
            )}
          </View>
          {Props.errors && !Props.selected && (
            <Text style={{color: 'red', fontSize: 11, textAlign: 'center'}}>
              {Props.errors}
            </Text>
          )}
        </>
      ) : (
        <>
          <View
            style={
              Props.style
                ? Props.style
                : {
                    paddingHorizontal: Props.pH ? Props.pH : 5,
                    paddingVertical: Props.pV ? Props.pV : 5,
                    alignSelf: 'auto',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width:
                      Props.w == 'half'
                        ? DIMENSIONS.SCREEN_WIDTH * 0.45
                        : Props.w == 'full'
                        ? DIMENSIONS.SCREEN_WIDTH * 0.9
                        : DIMENSIONS.SCREEN_WIDTH * 0.9,
                    // backgroundColor: COLORS.ACTIVE_TAB,
                  }
            }>
            <TouchableOpacity
              onPress={Props.setSelected1}
              style={{
                // width: '10%',
                alignItems: 'center',
                flexDirection: 'row',
                marginVertical: 5,
                marginRight: 5,
                // alignSelf: 'baseline',
              }}>
              <View
                style={{
                  height: Props.boxD ? Props.boxD : 15,
                  width: Props.boxD ? Props.boxD : 15,
                  backgroundColor:
                    Props.selected1 == 'selected' || Props.selected1 == 'half'
                      ? COLORS.DARK_BLUE
                      : COLORS.WHITE,
                  borderColor:
                    Props.selected1 == 'selected' || Props.selected1 == 'half'
                      ? COLORS.DARK_BLUE
                      : COLORS.BORDER_COLOR,
                  borderWidth: 1.5,
                  marginRight: 5,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                {Props.selected1 == 'selected' ? (
                  <WhiteTick />
                ) : Props.selected1 == 'half' ? (
                  <Minus />
                ) : <></>}
              </View>
            </TouchableOpacity>
            <Text
              style={
                Props.textStyle
                  ? Props.textStyle
                  : {
                      color: Props.textColor
                        ? Props.textColor
                        : COLORS.INACTIVE,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontSize: Props.textSize ? Props.textSize : 14,
                      fontWeight: '500',
                      width: '100%',
                      paddingRight: 10,
                      // marginRight: 20,
                      // backgroundColor: COLORS.ACTIVE_TAB,
                      paddingVertical: splitedText.length <= 0 ? 5 : 0,
                      // padding: 10
                    }
              }>
              {splitedText.length <= 0
                ? Props.value
                : `${splitedText[0]}\n${splitedText[1]}`}
            </Text>
          </View>
          {Props.errors && !Props.selected && (
            <Text style={{color: 'red', fontSize: 11, textAlign: 'center'}}>
              {Props.errors}
            </Text>
          )}
        </>
      )}
    </>
  );
};

export default CheckBox;
