import {Modal, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {COLORS, DIMENSIONS} from '../constants';
import * as Progress from 'react-native-progress';
import {useDispatch, useSelector} from 'react-redux';
import CodePush from 'react-native-code-push';
import {setShowCodePush} from '../redux/actions';
import {PLATFORM_IOS} from '../constants/DIMENSIONS';

let codePushOptions = {checkFrequency: CodePush.CheckFrequency.MANUAL};
const CodePushFunction = ({showCodePush}) => {
  const dispatch = useDispatch();
  const [progress, setProgress] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    var updateDialogOptions = {
      updateTitle: 'Optionele update',
      optionalUpdateMessage:
        'Een update is beschikbaar. Wilt u het nu installeren?',
      optionalIgnoreButtonLabel: 'Later',
      optionalInstallButtonLabel: 'Update nu',
      mandatoryUpdateMessage:
        'Er is een verplichte update beschikbaar. Update om de app te blijven gebruiken.',
      mandatoryContinueButtonLabel: 'Update nu',
    };
    setTimeout(() => {
      CodePush;
      CodePush.sync(
        {
          updateDialog: updateDialogOptions,
          installMode: CodePush.InstallMode.IMMEDIATE,
          // deploymentKey: PLATFORM_IOS
          //   ? 'VAvISpVu4LjayNSD1OYcAECw67D_4Y8_hLwnz'
          //   : 'KXwH6kWkAhuk8PAvi4yFx_cj0jrOIcz0AGoR2',
        },
        codePushStatusDidChange,
        codePushDownloadDidProgress,
      );
    }, 30000);
  }, [showCodePush]);

  function codePushStatusDidChange(syncStatus) {
    switch (syncStatus) {
      case CodePush.SyncStatus.CHECKING_FOR_UPDATE:
        console.log('Checking for update.');
        break;
      case CodePush.SyncStatus.DOWNLOADING_PACKAGE:
        console.log('Download packaging....');
        break;
      case CodePush.SyncStatus.AWAITING_USER_ACTION:
        console.log('Awaiting user action....');
        break;
      case CodePush.SyncStatus.INSTALLING_UPDATE:
        console.log('Installing update');
        setProgress(false);
        break;
      case CodePush.SyncStatus.UP_TO_DATE:
        console.log('Codepush status up to date');
        dispatch(setShowCodePush(false));
        break;
      case CodePush.SyncStatus.UPDATE_IGNORED:
        console.log('update cancel by user');
        setProgress(false);
        setVisible(false);
        dispatch(setShowCodePush(false));
        break;
      case CodePush.SyncStatus.UPDATE_INSTALLED:
        console.log('Update installed and will be applied on restart.');
        // AsyncStorage.clear();
        // dispatch(setLogout());
        // // persistor.purge();
        // navigationRef.navigate('Login');
        setProgress(false);
        setVisible(false);
        dispatch(setShowCodePush(false));
        break;
      case CodePush.SyncStatus.UNKNOWN_ERROR:
        console.log('An unknown error occurred');
        setProgress(false);
        setVisible(false);
        dispatch(setShowCodePush(false));
        break;
    }
  }
  function codePushDownloadDidProgress(progress) {
    setProgress(progress);
    dispatch(setShowCodePush(true));
    setVisible(true);
  }
  return (
    <Modal visible={visible} transparent>
      <View
        style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.8)',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <View
          style={{
            backgroundColor: 'white',
            borderRadius: 8,
            padding: DIMENSIONS.SCREEN_WIDTH * 0.05,
          }}>
          <Text
            style={{
              textAlign: 'center',
              fontSize: 17,
              //   fontFamily: 'Poppins',
              fontWeight: '600',
              color: COLORS.BLACK,
            }}>
            Downloaden......
          </Text>

          <View style={{alignItems: 'center'}}>
            <View style={{marginVertical: 15}}>
              <Progress.Circle
                progress={
                  Number(progress?.receivedBytes) / Number(progress?.totalBytes)
                }
                direction="clockwise"
                showsText
                size={100}
                thickness={10}
                color={COLORS.SKY_BLUE}
                unfilledColor={COLORS.VERY_LIGHT_GREEN}
                textStyle={{
                  textAlign: 'center',
                  fontSize: 28,
                  fontWeight: '700',
                  lineHeight: 35,
                  //   fontFamily: 'Poppins',
                  color: 'rgb(0, 0, 0)',
                }}
              />
            </View>
            <Text
              style={{
                marginTop: 16,
                textAlign: 'center',
                fontSize: 15,
                // fontFamily: 'Poppins',
                fontWeight: '500',
                color: COLORS.BLACK,
              }}>{`${(Number(progress?.receivedBytes) / 1048576).toFixed(
              2,
            )}MB/${(Number(progress?.totalBytes) / 1048576).toFixed(2)}`}</Text>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default CodePush(codePushOptions)(CodePushFunction);
