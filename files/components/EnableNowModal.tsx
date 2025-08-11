import {Modal, StyleSheet, Text, ToastAndroid, View} from 'react-native';
import React from 'react';
import {COLORS, DIMENSIONS} from '../constants';
import Button from './Button';
import {useDispatch, useSelector} from 'react-redux';
import {setAccountEnable, setLogout} from '../redux/actions';
import Config from 'react-native-config';
import {API} from '../api/api';
import axios from 'axios';
import {PLATFORM_IOS} from '../constants/DIMENSIONS';
import {Toast} from 'react-native-toast-message/lib/src/Toast';

const EnableNowModal = (props: any) => {
  const dispatch = useDispatch();

  const {userID} = useSelector((state: any) => state);

  const enableAPI = async () => {
    let payload = new FormData();
    payload.append('key', Config.REACT_APP_API_KEY);
    payload.append('user_id', userID);
    try {
      const res = await axios({
        url: API.ENABLE_ACCOUNT,
        data: payload,
        method: 'POST',
        headers: {
          "Content-Type": 'multipart/form-data'
        }
      });
      if (res.data) {
        console.log('DATA', res.data);
        props.setOpenEnableModal(false);
        dispatch(setAccountEnable(true));
        Toast.show({type: 'iPhone', text1: 'Uw account is nu geactiveerd'});
        // : ToastAndroid.show(
        //     'Uw account is nu geactiveerd',
        //     ToastAndroid.SHORT,
        //   );
      }
    } catch (error) {
      console.log('CLOSED', error);
      props.setOpenEnableModal(false);
    }
  };

  return (
    <Modal
      visible={props.openEnableModal}
      onRequestClose={() => props.setOpenEnableModal(false)}
      transparent>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
        }}>
        <View
          style={{
            width: DIMENSIONS.SCREEN_WIDTH * 0.8,
            height: DIMENSIONS.SCREEN_WIDTH / 2,
            backgroundColor: COLORS.WHITE,
            elevation: 5,
            padding: 20,
            borderRadius: 10,
          }}>
          <Text
            style={{
              fontSize: 15,
              color: COLORS.BLACK,
              fontWeight: 'bold',
              lineHeight: 18,
              textAlign: 'center',
            }}>
            Uw account is gedeactiveerd!!! Activeer alstublieft uw account
          </Text>
          <View style={{height: 50}} />
          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <Button
              bgColor={'red'}
              onPress={() => props.setOpenEnableModal(false)}
              text="Probeer later"
              pV={10}
              pH={20}
              style={[styles.Button, {backgroundColor: 'red'}]}
              textStyle={styles.text}
            />
            <Button
              bgColor={COLORS.LIGHT_GREEN}
              onPress={() => enableAPI()}
              text="Activeer nu"
              pV={10}
              pH={20}
              style={[styles.Button, {backgroundColor: COLORS.LIGHT_GREEN}]}
              textStyle={styles.text}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default EnableNowModal;

const styles = StyleSheet.create({
  Button: {
    // borderColor: ,
    borderRadius: 10,
    borderWidth: 0,
    paddingHorizontal: 20,
    paddingVertical: 10,
    width: DIMENSIONS.SCREEN_WIDTH * 0.3,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 10,
  },
  text: {
    color: COLORS.WHITE,
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: 20,
  },
});
