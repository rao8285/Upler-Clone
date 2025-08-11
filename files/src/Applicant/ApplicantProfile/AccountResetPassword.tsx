import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ToastAndroid,
  TextInput,
  StatusBar,
  Image,
  KeyboardAvoidingView,
} from 'react-native';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants/index';
import * as yup from 'yup';
import {Formik} from 'formik';
import {PLATFORM_IOS} from '../../../constants/DIMENSIONS';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import {Lock} from '../../../assets/svgs/Lock.js';
import axios from 'axios';
import Config from 'react-native-config';
import {APPLICANT_API} from '../../../api/api';
import Toast from 'react-native-toast-message';
import {useSelector} from 'react-redux';

const PasswordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
const ValidateSchema = yup.object().shape({
  password: yup
    .string()
    .matches(
      PasswordRegex,
      'Wachtwoord moet 1 hoofdletter en 1 kleine letter bevatten, 1 cijfer en 1 speciaal teken, en de lengte moet minimaal 8 zijn',
    )
    .required('Voer uw wachtwoord in'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), ''], 'wachtwoorden moeten overeenkomen')
    .required('Voer je wachtwoord opnieuw in'),
});

// create a component
const AccountResetPassword = (props: any) => {
  const {navigation, route} = props;
  const [showPassword, setShowPassword] = useState(true);
  const [showConfirmPassword, setShowConfirmPassword] = useState(true);

  const {applicantProfileDetails, belgiumPostCodes, country, userID} =
    useSelector((state: any) => state);

  const setNewPassword = async (values: any, action: any) => {
    console.log('asdads', values.password);
    try {
      // setLoader(true);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: `${APPLICANT_API.APPLICANT_RESET_PASSWORD}?email=${applicantProfileDetails?.user_details?.email}&password=${values.password}`,
        data: '',
        method: 'POST',
      });
      if (res.data) {
        // setLoader(false);
        console.log('RES', res.data);
        Toast.show({type: 'iPhone', text1: 'wachtwoord opnieuw ingesteld'});
        action.resetForm();
      }
    } catch (error) {
      // setLoader(false);
      Toast.show({type: 'iPhone', text1: 'Probeer het later nogmaals'});
      console.log('SEND ERROR', error);
    }
  };

  return (
    <View style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <Formik
        initialValues={{confirmPassword: '', password: ''}}
        validationSchema={ValidateSchema}
        onSubmit={(values, action) => {
          console.log('VALUES', values);
          setNewPassword(values, action);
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
        }) => {
          return (
            <View
              style={{
                marginTop: 30,
                minHeight: DIMENSIONS.SCREEN_HEIGHT * 0.35,
              }}>
              <Input
                IconLeft={null}
                bgColor={COLORS.WHITE}
                autoFocus
                passwordInput={true}
                pasButton={() => setShowPassword(!showPassword)}
                bR={5}
                bW={1}
                bColor={COLORS.BORDER_COLOR}
                text="Wachtwoord kiezen"
                mV={7}
                value={values.password}
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                placeholder="Kies een wachtwoord"
                placeholderTextColor={COLORS.LIGHT_GREY}
                errors={errors.password}
                touched={touched.password}
                secureTextEntry={showPassword}
                passwordInputIcon={showPassword}
                importantForAutofill="yes"
                autoComplete="password-new"
                textWidth={'50%'}
                style={{
                  color: COLORS.BLACK,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontWeight: '500',
                }}
              />
              <Input
                IconLeft={null}
                bgColor={COLORS.WHITE}
                bR={5}
                bW={1}
                bColor={COLORS.BORDER_COLOR}
                text="Wachtwoord bevestigen"
                mV={7}
                passwordInput={true}
                passwordInputIcon={showConfirmPassword}
                secureTextEntry={showConfirmPassword}
                pasButton={() => setShowConfirmPassword(!showConfirmPassword)}
                value={values.confirmPassword}
                onChangeText={handleChange('confirmPassword')}
                onBlur={handleBlur('confirmPassword')}
                placeholder="Bevestig wachtwoord"
                placeholderTextColor={COLORS.LIGHT_GREY}
                errors={errors.confirmPassword}
                touched={touched.confirmPassword}
                textWidth={'60%'}
                style={{
                  color: COLORS.BLACK,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontWeight: '500',
                }}
              />
              <Text
                style={{
                  marginVertical: 10,
                  color: COLORS.LIGHT_BLACK,
                  fontWeight: '400',
                  lineHeight: 16,
                  marginHorizontal: 20,
                }}>
                Wachtwoord moet 1 hoofdletter en 1 kleine letter bevatten, 1
                cijfer en 1 speciaal teken, en de lengte moet minimaal 8 zijn
              </Text>
              <View
                style={{
                  width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                  alignSelf: 'center',
                  justifyContent: 'space-between',
                  flexDirection: 'row',
                }}>
                <Button
                  bColor={COLORS.DARK_BLUE}
                  bgColor={COLORS.WHITE}
                  textColor={COLORS.DARK_BLUE}
                  bW={1}
                  text={'Wachtwoord resetten'}
                  onPress={() => handleSubmit()}
                  disabled={!isValid}
                  textSize={15}
                  w={DIMENSIONS.SCREEN_WIDTH * 0.5}
                  bR={20}
                  pH={1}
                  pV={7}
                />
                {isValid && (
                  <View
                    style={{
                      width: DIMENSIONS.SCREEN_WIDTH * 0.35,
                      alignSelf: 'center',
                      // justifyContent: 'space-between',
                      flexDirection: 'row',
                      marginLeft: 10,
                    }}>
                    <Lock color={COLORS.LIGHT_GREEN} width={14} height={18} />
                    <Text
                      style={{
                        fontFamily: FONTS.ROBOTO_REGULAR,
                        fontSize: 12,
                        color: COLORS.INACTIVE,
                        textAlign: 'center',
                        marginLeft: 5,
                      }}>
                      sterk wachtwoord
                    </Text>
                  </View>
                )}
              </View>
            </View>
          );
        }}
      </Formik>
    </View>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2c3e50',
  },
  input: {
    alignItems: 'center',
    backgroundColor: COLORS.LIGHT_BLUE,
    borderColor: COLORS.LIGHT_BLUE,
    borderRadius: 50,
    width: DIMENSIONS.SCREEN_WIDTH * 0.8,
    alignSelf: 'center',
    height: 55,
    flexDirection: 'row',
    padding: 10,
    marginVertical: 5,
  },
  otp: {
    width: 30,
    height: 30,
    color: COLORS.BLACK,
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 16,
    textAlign: 'center',
    backgroundColor: COLORS.WHITE,
    borderRadius: 4,
    marginHorizontal: 4,
    elevation: 1,
    borderWidth: 1,
    borderColor: '#DFE9F7',
  },
});

//make this component available to the app
export default AccountResetPassword;
