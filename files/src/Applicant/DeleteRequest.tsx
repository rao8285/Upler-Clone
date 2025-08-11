import {Modal, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {COLORS, DIMENSIONS, FONTS} from '../../constants';
import Button from '../../components/Button';
import axios from 'axios';
import Config from 'react-native-config';
import {APPLICANT_API} from '../../api/api';
import {useDispatch, useSelector} from 'react-redux';
import {setApplicantLeads} from '../../redux/actions';
import Toast from 'react-native-toast-message';
import {navigationRef} from '../../../App';

const DeleteRequest = ({openDelete, setOpenDelete, data}: any) => {
  const dispatch = useDispatch();
  const {userID} = useSelector((state: any) => state);
  const deleteLead = async () => {
    const payload = new FormData();
    payload.append('user_id', userID);
    payload.append('lead_id', data?.lead_id);
    try {
      // const user_id = await AsyncStorage.getItem('userID');
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: APPLICANT_API.DELETE_LEAD,
        method: 'POST',
        data: payload,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (res.data) {
        Toast.show({text1: 'Uw lead is verwijderd', type: 'iPhone'});
        setOpenDelete(false);
        getApplicantLeads();
      }
    } catch (error) {
      console.log('ERRRR', error);
      Toast.show({
        text1: 'Kan deze lead niet verwijderen. Probeer het later',
        type: 'iPhone',
      });
      setOpenDelete(false);
    }
  };

  const getApplicantLeads = async () => {
    try {
      // const user_id = await AsyncStorage.getItem('userID');
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: APPLICANT_API.MY_LEADS + '/' + userID,
        method: 'GET',
      });
      if (res.data?.message != 'You have not entered any lead') {
        const sortedData = res.data?.lead_details.sort(
          (a: any, b: any) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
        );
        console.log('HAS Applicant LEADS');
        dispatch(setApplicantLeads(sortedData));
        navigationRef.canGoBack() &&
          navigationRef.navigate('ApplicantRequests');
      } else {
        dispatch(setApplicantLeads([]));
        navigationRef.canGoBack() &&
          navigationRef.navigate('ApplicantRequests');
      }
    } catch (error) {
      console.log('ERRRR', error);
    }
  };

  return (
    <Modal
      visible={openDelete}
      onRequestClose={() => setOpenDelete(false)}
      transparent>
      <View style={styles.container}>
        <View style={styles.innerContainer}>
          {data?.details?.limit == '3' ? (
            <Text style={[styles.text, {alignSelf: 'center', width: '70%'}]}>
              Weet u zeker dat u uw aanvraag wilt annuleren?
            </Text>
          ) : (
            <Text style={styles.text}>
              Uw aanvraag kan niet verwijderd worden omdat iemand reeds op uw
              aanvraag heeft gereageerd. Wel gaan we ervoor zorgen dat er
              niemand anders meer kan reageren op uw aanvraag.
            </Text>
          )}
          {data?.details?.limit == '3' ? (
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
                onPress={() => setOpenDelete(false)}
                bW={1}
                text={'Annuleren'}
                textSize={15}
                w={DIMENSIONS.SCREEN_WIDTH * 0.3}
                bR={30}
                pH={1}
                pV={10}
              />
              <Button
                bColor={'#D32D2D'}
                bgColor={'#D32D2D'}
                textColor={COLORS.WHITE}
                onPress={() => deleteLead()}
                bW={1}
                text={'Verwijderen'}
                textSize={15}
                w={DIMENSIONS.SCREEN_WIDTH * 0.3}
                bR={30}
                pH={5}
                pV={10}
              />
            </View>
          ) : (
            <Button
              bColor={COLORS.WHITE}
              bgColor={COLORS.DARK_BLUE}
              textColor={COLORS.WHITE}
              onPress={() => setOpenDelete(false)}
              bW={1}
              text={'Ok'}
              textSize={15}
              w={DIMENSIONS.SCREEN_WIDTH * 0.3}
              bR={30}
              pH={1}
              pV={10}
            />
          )}
        </View>
      </View>
    </Modal>
  );
};

export default DeleteRequest;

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
    color: COLORS.BLACK,
  },
});
