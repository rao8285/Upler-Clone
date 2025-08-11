import {Modal, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import Button from '../../../components/Button';

const RejectRefund = ({openDelete, setOpenDelete, deletes}: any) => {
  return (
    <Modal
      visible={openDelete}
      onRequestClose={() => setOpenDelete(false)}
      transparent>
      <View style={styles.container}>
        <View style={styles.innerContainer}>
          <Text
            style={[
              styles.text,
              {alignSelf: 'center', fontWeight: 'bold', marginBottom: 40},
            ]}>
            Verzoek om teruggave?
          </Text>

          <Text style={styles.text}>
            Wilt u dit restitutieverzoek echt afwijzen?
          </Text>

          <View
            style={{
              alignSelf: 'center',
              justifyContent: 'space-between',
              flexDirection: 'row',
              marginVertical: 10,
            }}>
            <Button
              bColor={COLORS.WHITE}
              bgColor={COLORS.DARK_BLUE}
              textColor={COLORS.WHITE}
              bW={1}
              text={'Annuleren'}
              textSize={15}
              onPress={() => setOpenDelete(false)}
              w={DIMENSIONS.SCREEN_WIDTH * 0.3}
              bR={30}
              pH={1}
              pV={10}
            />
            <Button
              bColor={'#D32D2D'}
              bgColor={'#D32D2D'}
              textColor={COLORS.WHITE}
              onPress={deletes}
              bW={1}
              text={'Verwijderen'}
              textSize={15}
              w={DIMENSIONS.SCREEN_WIDTH * 0.3}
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

export default RejectRefund;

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
    height: DIMENSIONS.SCREEN_WIDTH * 0.6,
    backgroundColor: COLORS.WHITE,
    borderRadius: 20,
    padding: 15,
    paddingVertical: 5,
  },
  text: {
    fontFamily: FONTS.ROBOTO_BOLD,
    // fontSize: 12,
    fontWeight: '400',
    letterSpacing: 0.1,
    lineHeight: 24,
    // margin: 5,
    marginBottom: 20,
    color: COLORS.BLACK,
  },
});