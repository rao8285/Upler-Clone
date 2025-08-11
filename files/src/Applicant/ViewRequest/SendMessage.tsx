import {StyleSheet, Text, View, TextInput, ToastAndroid} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import Header from '../../../components/Header';
import * as yup from 'yup';
import {API, APPLICANT_API} from '../../../api/api';
import axios from 'axios';
import ActivityLoader from '../../../components/ActivityLoader';
import {Formik} from 'formik';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import Config from 'react-native-config';
import {useSelector} from 'react-redux';
import {PLATFORM_IOS} from '../../../constants/DIMENSIONS';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import RequestAPI from '../../../api/RequestAPI';
import {navigationRef} from '../../../../App';

const ValidateSchema = yup.object().shape({
  problem: yup.string().required('Dit veld kan niet leeg zijn'),
});

const SendMessage = ({route}: any) => {
    const {email} = route.params
  const {userID} = useSelector((state: any) => state);

  const ContactAPI = async (values: any, resetForm: () => void) => {
    let payload = new FormData();
    payload.append('key', Config.REACT_APP_API_KEY);
    payload.append('lead_buyer_email', email);
    payload.append('user_id', userID);
    payload.append('message', values.problem);
    try {
      // const user_id = await AsyncStorage.getItem('userID');
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: APPLICANT_API.SEND_MESSAGE_TO_BUYER,
        method: 'POST',
        data: payload,
      });
      if (res.data) {
        console.log('MESSAGE SUCCESS', res.data);
        Toast.show({
          text1: 'Uw bericht is succesvol verzonden.',
          type: 'iPhone',
        });
        resetForm();
        navigationRef.goBack();
      }
    } catch (error) {
      console.log('MESSAGE Errr', error);
      Toast.show({
        text1: 'Er is iets misgegaan, probeer het later nog eens!!!',
        type: 'iPhone',
        props: {numberLines: 2},
      });
      resetForm();
    }
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <Header
        headerName="Stuur bericht"
        showRightButton={false}
      />
      <Formik
        initialValues={{
          problem: '',
        }}
        validationSchema={ValidateSchema}
        onSubmit={(values, action) => {
          console.log('VALUES', values);
          ContactAPI(values, action.resetForm);
        }}
        enableReinitialize>
        {({
          errors,
          touched,
          values,
          handleChange,
          handleBlur,
          handleSubmit,
          isValid,
          status,
        }) => {
          return (
            <View style={{marginTop: 30}}>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: '400',
                  lineHeight: 28,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  color: COLORS.INACTIVE,
                  marginHorizontal: 20,
                  marginVertical: 10,
                }}>
                Plaats hieronder uw bericht of vraag
              </Text>
              <View
                style={{
                  width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                  marginVertical: 10,
                  alignSelf: 'center',
                }}>
                <View
                  style={{
                    alignItems: 'center',
                    alignSelf: 'center',
                    // height: 50,
                    flexDirection: 'row',
                    padding: 10,
                    marginHorizontal: 7,
                    backgroundColor: COLORS.WHITE,
                    borderColor: COLORS.BORDER_COLOR,
                    borderRadius: 5,
                    borderWidth: 1,
                  }}>
                  <View
                    style={{
                      marginHorizontal: 5,
                      width: DIMENSIONS.SCREEN_WIDTH * 0.85,
                      justifyContent: 'flex-end',
                      //   height: 40,
                      paddingTop: 5,
                      paddingBottom: 0,
                      // backgroundColor: COLORS.BLACK
                    }}>
                    <Text
                      style={{
                        fontSize: 12,
                        color: COLORS.LIGHT_GREY,
                        position: 'relative',
                        top: -25,
                        backgroundColor: COLORS.WHITE,
                        width: '18%',
                        paddingLeft: 10,
                        borderWidth: 1,
                        borderColor: COLORS.WHITE,
                        // textAlign: 'center',
                      }}>
                      Bericht
                    </Text>
                    <TextInput
                      style={{
                        color: COLORS.BLACK,
                        fontFamily: FONTS.ROBOTO_BOLD,
                        fontWeight: '500',
                        textAlignVertical: 'top',
                      }}
                      value={values.problem}
                      onChangeText={handleChange('problem')}
                      onBlur={handleBlur('problem')}
                      placeholder="Beschrijf hier uw vraag of probleem."
                      placeholderTextColor={COLORS.PLACEHOLDER}
                      multiline={true}
                      numberOfLines={10}
                    />
                  </View>
                </View>
                {errors.problem && touched.problem && (
                  <Text
                    style={{color: 'red', fontSize: 11, textAlign: 'center'}}>
                    {errors.problem}
                  </Text>
                )}
              </View>
              <Button
                bColor={COLORS.DARK_BLUE}
                bgColor={COLORS.DARK_BLUE}
                textColor={COLORS.WHITE}
                bW={1}
                text={'Bericht versturen'}
                onPress={() => handleSubmit()}
                disabled={!isValid}
                textSize={15}
                w={'half'}
                bR={30}
                pH={1}
                pV={10}
                mH={15}
                alignSelf={'flex-start'}
              />
            </View>
          );
        }}
      </Formik>
    </SafeAreaView>
  );
};

export default SendMessage;

const styles = StyleSheet.create({});
