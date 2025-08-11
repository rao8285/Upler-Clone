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
import {SafeAreaView} from 'react-native-safe-area-context';
import Logo from '../../../assets/svgs/logoSmall.js';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants/index';
import * as yup from 'yup';
import Header from '../../../components/Header';
import TopTabs from './TopTabs';
import {Formik} from 'formik';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import {HeaderQ} from '../../../assets/svgs/HeaderQ.js';
import HorizontalLine from '../../../components/HorizontalLine';
import {ScrollView} from 'react-native-gesture-handler';
import {Lock} from '../../../assets/svgs/Lock.js';

const PasswordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%&*()-_+='":;,.?/~`[{}<>€£¥÷×])[A-Za-z\d!@#$%&*()-_+='":;,.?/~`[{}<>€£¥÷×]{8,}$/;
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
const Register2 = (props: any) => {
  const {navigation, route} = props;
  const {data} = route?.params;
  const [showPassword, setShowPassword] = useState(true);
  const [showConfirmPassword, setShowConfirmPassword] = useState(true);
  const Tabs = [
    {
      id: 1,
      name: 'Contactinformatie',
      active: false,
      completed: true,
    },
    {
      id: 2,
      name: 'Wachtwoord',
      active: true,
      completed: false,
    },
    {
      id: 3,
      name: 'Bedrijfsgegevens',
      active: false,
      completed: false,
    },
  ];

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <StatusBar />
      <Header showRightButton={false} headerName="Vrijblijvend inschrijven" />
      <TopTabs data={Tabs} onPress={() => {}} activeOpacity={1} />
      <Formik
        initialValues={{confirmPassword: '', password: ''}}
        validationSchema={ValidateSchema}
        onSubmit={values => {
          console.log('VALUES', values);
          let newData = {};
          Object.assign(newData, {password: values.password}, data);
          console.log('VALUES', newData);
          navigation.navigate('Register3', {data: newData});
          // sendDATA(values)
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
            <View style={{marginTop: 30, minHeight: DIMENSIONS.SCREEN_HEIGHT * 0.4, }}>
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
                placeholderTextColor={COLORS.PLACEHOLDER}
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
                placeholderTextColor={COLORS.PLACEHOLDER}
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
                  marginHorizontal: 20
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
                  text={'Volgende'}
                  onPress={() => handleSubmit()}
                  disabled={!isValid}
                  textSize={15}
                  w={DIMENSIONS.SCREEN_WIDTH * 0.3}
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
    </SafeAreaView>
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
export default Register2;
