/* eslint-disable prettier/prettier */
/* eslint-disable react-native/no-inline-styles */
import React, {FC, useEffect} from 'react';
import {
  Text,
  View,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {COLORS, DIMENSIONS, FONTS} from '../constants';
import {navigationRef} from '../../App';
import {BackButton} from '../assets/svgs/BackButton';
import {HeaderQ} from '../assets/svgs/HeaderQ';
import {PLATFORM_IOS} from '../constants/DIMENSIONS';
import {FaqMenu} from '../assets/svgs/FaqMenu';
import Orientation from 'react-native-orientation-locker';
import {ScreenRotate} from '../assets/svgs/ScreenRotate';
import {useSelector} from 'react-redux';

export type Props = {
  showRightButton: boolean;
  headerName?: string;
  onPress?: () => void;
  goToTabs?: boolean | false;
  Customer?: boolean | false;
};

const Header: FC<Props> = ({
  headerName,
  showRightButton,
  onPress,
  goToTabs,
  Customer,
}: Props) => {
  const userType = useSelector((state: any) => state.userType);
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor={COLORS.LIGHT_BLUE}
        barStyle={'dark-content'}
      />
      <View
        style={[
          styles.innerContainer,
          {
            paddingVertical: PLATFORM_IOS ? (Customer ? 10 : 0) : 10,
          },
        ]}>
        {headerName == 'Betalingen' || headerName == 'Abonnementen' ? (
          <View style={{width: DIMENSIONS.SCREEN_WIDTH * 0.1}} />
        ) : (
          <TouchableOpacity
            style={{width: DIMENSIONS.SCREEN_WIDTH * 0.1}}
            onPress={() => {
              if (Customer) {
                Orientation.lockToPortrait();
                navigationRef?.goBack();
              }
              goToTabs
                ? userType == 'ADMIN'
                  ? navigationRef.navigate('AdminBottomTabs')
                  : userType == 'APPLICANT'
                  ? navigationRef.navigate('ApplicantBottomTabs')
                  : navigationRef.navigate('BottomTabs')
                : navigationRef?.goBack();
            }}>
            <BackButton />
          </TouchableOpacity>
        )}
        <Text
          style={{
            color: COLORS.BLACK,
            fontFamily: FONTS.ROBOTO_BOLD,
            fontSize: 22,
            fontWeight: '400',
            width: DIMENSIONS.SCREEN_WIDTH * 0.7,
            textAlign: 'center',
            lineHeight: 26,
            height: 30,
            textTransform: 'capitalize',
          }}>
          {headerName}
        </Text>
        <TouchableOpacity
          onPress={onPress}
          style={{
            width: DIMENSIONS.SCREEN_WIDTH * 0.1,
          }}>
          {showRightButton ? (
            Customer ? (
              <ScreenRotate />
            ) : headerName == 'Abonnementen' ? (
              <FaqMenu />
            ) : (
              <HeaderQ />
            )
          ) : null}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    backgroundColor: COLORS.LIGHT_BLUE,
    height: PLATFORM_IOS
      ? DIMENSIONS.SCREEN_HEIGHT <= 568 // iPhone SE and lower
        ? 44
        : DIMENSIONS.SCREEN_HEIGHT <= 736 // iPhone 6/7/8 Plus
        ? 60
        : DIMENSIONS.SCREEN_HEIGHT * 0.06 // iPhone X and higher
      : DIMENSIONS.SCREEN_HEIGHT <= 640 // Android devices with height <= 640
      ? 60
      : DIMENSIONS.SCREEN_HEIGHT * 0.06,
    elevation: 3,
  },
  innerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    alignItems: 'center',
  },
});

export default Header;
