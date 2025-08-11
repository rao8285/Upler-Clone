import {StyleSheet, Text, View, TextInput, ToastAndroid} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import Header from '../../../components/Header';
import * as yup from 'yup';
import {API} from '../../../api/api';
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

const ValidateSchema = yup.object().shape({
  name: yup.string().required('Vul uw naam in'),
  problem: yup.string().required('Beschrijf a.u.b. uw probleem of vraag'),
});

const ContactUs = () => {
  const {userID} = useSelector((state: any) => state);

  const ContactAPI = async (values: any, resetForm: () => void) => {
    let payload = new FormData();
    payload.append('key', Config.REACT_APP_API_KEY);
    payload.append('name', values.name);
    payload.append('user_id', userID);
    payload.append('message1', values.problem);
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.CONTACT_US,
        method: 'post',
        data: payload,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (res) {
        console.log('CONTACT SUCCESS', res.data);
        Toast.show({
          text1:
            'Uw bericht is opgeslagen zal zo spoedig mogelijk contact met u opnemen',
          type: 'iPhone',
          props: {numberLines: 2},
        });
        // : ToastAndroid.show(
        //     'Uw bericht is opgeslagen zal zo spoedig mogelijk contact met u opnemen',
        //     ToastAndroid.SHORT,
        //   );
        resetForm();
      } else {
        console.log('CONTACT SUCCESS', res);
        Toast.show({
          text1: 'Er is iets misgegaan, probeer het later nog eens!!!',
          type: 'iPhone',
          props: {numberLines: 2},
        });
        // : ToastAndroid.show(
        //     'Er is iets misgegaan, probeer het later nog eens!!!',
        //     ToastAndroid.SHORT,
        //   );
        resetForm();
      }
    } catch (error) {
      console.log('Error', error);
    }
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <Header headerName="Contacteer ons" showRightButton={false} />
      <Formik
        initialValues={{
          name: '',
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
            <>
              <Input
                IconLeft={null}
                bgColor={COLORS.WHITE}
                IconRight={null}
                bR={5}
                bW={1}
                bColor={COLORS.BORDER_COLOR}
                text="Uw naam"
                mV={7}
                textWidth={'30%'}
                value={values.name}
                onChangeText={handleChange('name')}
                onBlur={handleBlur('name')}
                placeholder="Uw naam"
                placeholderTextColor={COLORS.PLACEHOLDER}
                errors={errors.name}
                touched={touched.name}
                multiline
                style={{
                  color: COLORS.BLACK,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontWeight: '500',
                }}
              />
              <Input
                IconLeft={null}
                bgColor={COLORS.WHITE}
                IconRight={null}
                bR={5}
                bW={1}
                bColor={COLORS.BORDER_COLOR}
                text="Bericht"
                mV={7}
                textWidth={'30%'}
                value={values.problem}
                onChangeText={handleChange('problem')}
                onBlur={handleBlur('problem')}
                placeholder="Beschrijf hier uw vraag of probleem."
                placeholderTextColor={COLORS.PLACEHOLDER}
                errors={errors.problem}
                touched={touched.problem}
                multiline
                numberOfLines={5}
                style={{
                  color: COLORS.BLACK,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontWeight: '500',
                }}
              />
              {/* <View
                style={{
                  width: DIMENSIONS.SCREEN_WIDTH * 0.8,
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
                      width: DIMENSIONS.SCREEN_WIDTH * 0.82,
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
              </View> */}
              <Button
                bColor={COLORS.DARK_BLUE}
                bgColor={COLORS.DARK_BLUE}
                textColor={COLORS.WHITE}
                bW={1}
                text={'Verzenden'}
                onPress={() => handleSubmit()}
                disabled={!isValid}
                textSize={15}
                w={DIMENSIONS.SCREEN_WIDTH * 0.4}
                bR={30}
                pH={1}
                pV={10}
                mH={15}
                alignSelf={'flex-start'}
              />
            </>
          );
        }}
      </Formik>
    </SafeAreaView>
  );
};

export default ContactUs;

const styles = StyleSheet.create({});
