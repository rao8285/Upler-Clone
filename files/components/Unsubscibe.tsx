import React from 'react';
import {Modal, StyleSheet, Text, View} from 'react-native';
import Button from './Button';
import {COLORS, DIMENSIONS, FONTS} from '../constants';
import {useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Unsubscribe = ({openCancel, setOpenCancel}: any) => {
  //   const {currentPlan, mainCategories, userID, allPlans, walletBalance} =
  //     useSelector((state: any) => state);
  return (
    <Modal
      visible={openCancel}
      onRequestClose={() => setOpenCancel(false)}
      transparent>
      <View
        style={[
          styles.container,
          {
            height: DIMENSIONS.SCREEN_WIDTH * 0.75,
          },
        ]}>
        <View style={styles.innerContainer}>
          <Text
            style={{
              color: COLORS.INACTIVE,
              fontSize: 24,
              fontWeight: '400',
              fontFamily: FONTS.ROBOTO_BLACK,
              lineHeight: 32,
              marginHorizontal: 15,
              marginVertical: 10,
            }}>
            Informatie
          </Text>
          <Text
            style={{
              color: COLORS.INACTIVE,
              fontSize: 14,
              fontWeight: '400',
              fontFamily: FONTS.ROBOTO_BLACK,
              letterSpacing: 0.25,
              marginHorizontal: 15,
              textAlign: 'justify',
              lineHeight: 20,
            }}>
            Succesvol uitgeschreven WhatsApp-melding
          </Text>
          <Text
            style={{
              color: COLORS.INACTIVE,
              fontSize: 14,
              fontWeight: '400',
              fontFamily: FONTS.ROBOTO_BLACK,
              letterSpacing: 0.25,
              //   marginHorizontal: 15,
              textAlign: 'left',
              lineHeight: 20,
            }}>
            {'\n'}Met vriendelijke groet,
          </Text>
          <Text
            style={{
              color: COLORS.INACTIVE,
              fontSize: 14,
              fontWeight: '700',
              fontFamily: FONTS.ROBOTO_BLACK,
              letterSpacing: 0.25,
              //   marginHorizontal: 15,
              textAlign: 'left',
              lineHeight: 20,
            }}>
            Het team ven Vakmangids
          </Text>
          <View
            style={{
              alignSelf: 'center',
              marginVertical: 10,
            }}>
            <Button
              bColor={'#D32D2D'}
              bgColor={'#D32D2D'}
              textColor={COLORS.WHITE}
              bW={1}
              onPress={async () => {
                await AsyncStorage.removeItem('whatsapp');
                setOpenCancel(false);
              }}
              text={'Sluiten'}
              textSize={15}
              w={DIMENSIONS.SCREEN_WIDTH * 0.25}
              bR={30}
              pH={5}
              pV={10}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default Unsubscribe;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: DIMENSIONS.SCREEN_WIDTH * 0.9,
    backgroundColor: COLORS.LIGHT_BLUE,
    borderRadius: 20,
    padding: 15,
  },
});
