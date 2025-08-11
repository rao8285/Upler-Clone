import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Modal,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {Formik} from 'formik';
import {DIMENSIONS, PLATFORM_IOS} from '../../../constants/DIMENSIONS';
import Input from '../../../components/Input';
import {COLORS, FONTS} from '../../../constants';
import Button from '../../../components/Button';
import ActivityLoader from '../../../components/ActivityLoader';
import {useDispatch, useSelector} from 'react-redux';
import * as yup from 'yup';
import axios from 'axios';
import {API, APPLICANT_API} from '../../../api/api';
import Toast from 'react-native-toast-message';
import {
  setApplicantProfileDetails,
  setBelgiumPosCode,
  setCountry,
  setLogout,
  setWebsiteLink,
} from '../../../redux/actions';
import Config from 'react-native-config';
import RequestAPI from '../../../api/RequestAPI';
import {Dropdown} from 'react-native-element-dropdown';
import HorizontalLine from '../../../components/HorizontalLine';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {persistor} from '../../../redux/store';

const ValidateSchema = yup.object().shape({
  city: yup.string().required('Vul a.u.b. uw volledige adres in'),
  street: yup.string().required('Vul a.u.b. uw volledige adres in'),
  name: yup.string().required('Vul uw naam in'),
  lastName: yup.string().required('Vul uw achternaam in'),
  postcode: yup.string().required('vul a.u.b. uw postcode in'),
  phoneNumber: yup
    .string()
    // .min(10, 'De lengte van het telefoonnummer moet > 10 zijn')
    .required('GSM of telefoonnummer'),
});

const AccountDetails = (navigation: any) => {
  const [loader, setLoader] = useState(false);
  const [postCodes, setPostCodes] = useState([]);
  const [isFocus, setIsFocus] = useState(false);
  const [value, setValue] = useState(null);
  const [local, setLocal] = useState('');
  const [email, setEmail] = useState('');
  const dispatch = useDispatch();
  const {applicantProfileDetails, belgiumPostCodes, applicantEmail, userID} =
    useSelector((state: any) => state);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [deleteOpen, setDeletOpen] = useState<boolean>(false);
  const [postcode, setPostcode] = useState('');
  const [city, setCty] = useState('');
  const [postcodeError, setPostcodeError] = useState('');
  const renderLabel = () => {
    if (value || isFocus) {
      return <Text style={styles.label}>Kies uw zip_code</Text>;
    }
    return null;
  };

  const handleRefresh = () => {
    setRefresh(true);
    setTimeout(() => {
      setRefresh(false);
    }, 2000);
    getApplicantProfileDetails();
  };

  useEffect(() => {
    applicantProfileDetails?.user_details?.zip_code
      ? setCity(applicantProfileDetails?.user_details?.zip_code)
      : getApplicantProfileDetails();
    applicantProfileDetails?.user_details?.zip_code &&
      setEmail(applicantProfileDetails?.user_details?.email);

    applicantProfileDetails?.user_details?.zip_code &&
      setValue(applicantProfileDetails?.user_details?.zip_code);
  }, []);

  const setLocalAuthority = async (postcode: string) => {
    try {
      RequestAPI.getRequest(
        `${API.SELECT_BELGIUM_POSTCODE}?zipcode=${postcode}`,
        // country == '1_bl'
        //   ? `${API.SELECT_BELGIUM_POSTCODE}?zipcode=${postcode}`
        //   : `${API.SELECT_NETHERLAND_POSTCODE}?nl_zipcode=${postcode}`,
        '',
        {},
        {},
        (res: any) => {
          if (!res.error) {
            console.log('RESS', res.data);
            setLocal(res.data[0]);
          } else {
            console.log('DATA', res.error);
          }
        },
      );
    } catch (err) {
      console.log('ERR CITY', err);
    }
  };

  const getApplicantProfileDetails = async () => {
    try {
      // const user_id = await AsyncStorage.getItem('userID');
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: APPLICANT_API.APPLICANT_PROFILE + '/' + userID,
        method: 'GET',
      });
      if (res.data) {
        console.log('Applicant Profile', res.data);
        dispatch(setApplicantProfileDetails(res.data));
        dispatch(setCountry(res.data?.user_details?.country_type));
        setValue(res.data?.user_details?.zip_code);
        (res.data?.user_details?.website != null ||
          res.data?.user_details?.website != undefined ||
          res.data?.user_details?.website != '') &&
          dispatch(setWebsiteLink('https://vakmangids.com/'));
        setCity(res.data?.user_details?.zip_code);
      }
    } catch (error) {
      console.log('ERRRR', error);
    }
  };

  const setCity = async (postcode: string) => {
    try {
      const res = await axios({
        url: APPLICANT_API.BOTH_POSTCODE + '?zipcode=' + postcode,
        method: 'get',
        // APPLICANT_API.BOTH_POSTCODE +
        // '?key=' +
        // Config.REACT_APP_API_KEY +
        // '&zipcode=' +
        // postcode,
      });
      console.log(res.data);
      if (res.data.message == 'Invalid Postcode') {
        setPostcodeError('Ongeldige postcode');
        setPostcode('');
      } else {
        setPostcodeError('');
        console.log('DATAs CIty', res.data);
        setCty(res.data[0]);
      }
    } catch (err) {
      setPostcodeError('');
      console.log('ERR set CITY', err);
    }
  };
  const sendData = async (values: any) => {
    let payload = new FormData();
    payload.append('first-name', values.name);
    payload.append('last-name', values.lastName);
    payload.append('phone', values.phoneNumber);
    payload.append('email', applicantProfileDetails?.user_details?.email);
    payload.append('street', values.street);
    payload.append('zip_code', values.postcode);
    payload.append('city', values.city);
    payload.append('user_id', userID);

    console.log('LOGS', payload.getParts());
    try {
      setLoader(true);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: APPLICANT_API.APPLICANT_PROFILE,
        data: payload,
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (res.data) {
        setLoader(false);
        console.log('RES', res.data);
        Toast.show({type: 'iPhone', text1: 'Profielgegevens bijgewerkt'});
        // : ToastAndroid.show('Profielgegevens bijgewerkt', ToastAndroid.SHORT);
        getApplicantProfileDetails();
        // navigation.goBack();
      }
    } catch (error) {
      setLoader(false);
      Toast.show({
        type: 'iPhone',
        text1: 'Registratie kon niet worden voltooid. Probeer het opnieuw!!!',
        props: {numberLines: 2},
      });
    }
  };

  const DeleteAccountModal = (props: any) => {
    const [password, setPassword] = useState('');
    const [showConfirmPassword, setShowConfirmPassword] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);

    const deleteAccount = async () => {
      setApiLoading(true);
      try {
        const payload = new FormData();
        payload.append('key', Config.REACT_APP_API_KEY);
        payload.append('user_id', userID);
        payload.append('email', applicantProfileDetails?.user_details?.email);
        payload.append('password', password);
        const res = await axios({
          url: APPLICANT_API.DELETE_APPLICANT,
          method: 'POST',
          data: payload
        });
        setApiLoading(false);
        if (res.data?.message == 'Account Deleted') {
          console.log('Applicant DELET API', res.data);
          Toast.show({
            type: 'iPhone',
            text1: 'Account succesvol verwijderd',
          });
          AsyncStorage.clear();
          dispatch(setLogout());
          persistor.purge();
          navigation.navigate('Login');
        }else if(res.data?.message == 'not authenticated'){
          Toast.show({
            type: 'iPhone',
            text1: 'je wachtwoord is onjuist',
          });
        }
      } catch (error) {
        setApiLoading(false);
        console.log('ERRRR', error);
        Toast.show({
          type: 'iPhone',
          text1: 'Registratie kon niet worden voltooid. Probeer het opnieuw!!!',
          props: {numberLines: 2},
        });
      }
    };
    
    return (
      <Modal
        visible={deleteOpen}
        onRequestClose={() => setDeletOpen(false)}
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
              width: DIMENSIONS.SCREEN_WIDTH * 0.9,
              height: DIMENSIONS.SCREEN_HEIGHT / 3,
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
                marginVertical: 20,
              }}>
              Wilt u uw account echt verwijderen?
            </Text>

            <Text
              style={{
                fontSize: 14,
                color: COLORS.BLACK,
                lineHeight: 18,
                textAlign: 'center',
              }}>
              Mailadres: {applicantProfileDetails?.user_details?.email}
            </Text>
            <Input
              IconLeft={null}
              bgColor={COLORS.WHITE}
              passwordInput={true}
              passwordInputIcon={showConfirmPassword}
              secureTextEntry={showConfirmPassword}
              pasButton={() => setShowConfirmPassword(!showConfirmPassword)}
              bR={5}
              bW={1}
              bColor={COLORS.BORDER_COLOR}
              w="2/3"
              text="Wachtwoord"
              mV={7}
              textWidth={'35%'}
              value={password}
              onChangeText={(text: any) => setPassword(text)}
              placeholder="Voer uw wachtwoord in"
              placeholderTextColor={COLORS.PLACEHOLDER}
              errors={undefined}
              touched={false}
              style={{
                color: COLORS.BLACK,
                fontFamily: FONTS.ROBOTO_BOLD,
                fontWeight: '500',
              }}
            />
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 20,
              }}>
              {apiLoading ? (
                <View
                  style={[
                    styles.Button,
                    {
                      backgroundColor:
                        password.length <= 3 ? COLORS.LIGHT_GREY : 'red',
                      marginRight: 10,
                    },
                  ]}>
                  <ActivityIndicator
                    color={COLORS.WHITE}
                    size={'small'}
                    animating={apiLoading}
                  />
                </View>
              ) : (
                <Button
                  bgColor={password.length <= 3 ? COLORS.LIGHT_GREY : 'red'}
                  onPress={deleteAccount}
                  disabled={password.length <= 3}
                  text="Verwijderen"
                  pV={10}
                  pH={20}
                  style={[
                    styles.Button,
                    {
                      backgroundColor:
                        password.length <= 3 ? COLORS.LIGHT_GREY : 'red',
                      marginRight: 10,
                    },
                  ]}
                  textStyle={styles.text}
                />
              )}
              <Button
                bgColor={COLORS.LIGHT_GREEN}
                onPress={() => setDeletOpen(false)}
                text="Annuleren"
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

  return (
    <View style={{backgroundColor: COLORS.WHITE, flex: 1}}>
      <KeyboardAvoidingView
        style={{flex: 1, backgroundColor: 'white'}}
        behavior={PLATFORM_IOS ? 'padding' : undefined}
        keyboardVerticalOffset={
          PLATFORM_IOS ? DIMENSIONS.SCREEN_HEIGHT * 0.25 : 0
        }>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardDismissMode="interactive"
          keyboardShouldPersistTaps="handled"
          refreshControl={
            <RefreshControl
              refreshing={refresh}
              colors={[COLORS.DARK_BLUE]}
              onRefresh={handleRefresh}
            />
          }
          style={{backgroundColor: COLORS.WHITE}}>
          <Formik
            initialValues={{
              name: applicantProfileDetails?.user_details?.first_name,
              lastName: applicantProfileDetails?.user_details?.last_name,
              city: applicantProfileDetails?.user_details?.city,
              street: applicantProfileDetails?.user_details?.street,
              phoneNumber: applicantProfileDetails?.user_details?.phone,
              postcode: applicantProfileDetails?.user_details?.zip_code,
            }}
            validationSchema={ValidateSchema}
            onSubmit={values => {
              console.log('VALUES', values);
              sendData(values);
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
              setFieldValue,
              dirty,
            }) => {
              return (
                <View style={{marginVertical: 10}}>
                  <Input
                    IconLeft={null}
                    bgColor={COLORS.WHITE}
                    IconRight={() => (
                      <Image
                        source={require('../../../assets/images/UserLight.png')}
                        style={{
                          width: 35,
                          height: 35,
                        }}
                      />
                    )}
                    bR={5}
                    bW={1}
                    labelW={'20%'}
                    bColor={COLORS.BORDER_COLOR}
                    text="Naam"
                    mV={7}
                    value={values.name}
                    onChangeText={handleChange('name')}
                    onBlur={handleBlur('name')}
                    placeholder="Vul uw naam in"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.name}
                    touched={touched.name}
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                  />
                  <Input
                    IconLeft={null}
                    bgColor={COLORS.WHITE}
                    IconRight={() => (
                      <Image
                        source={require('../../../assets/images/UserLight.png')}
                        style={{
                          width: 35,
                          height: 35,
                        }}
                      />
                    )}
                    bR={5}
                    bW={1}
                    // labelW={'20%'}
                    bColor={COLORS.BORDER_COLOR}
                    text="Achternaam"
                    mV={7}
                    value={values.lastName}
                    onChangeText={handleChange('lastName')}
                    onBlur={handleBlur('lastName')}
                    placeholder="Vul uw achternaam in"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.lastName}
                    touched={touched.lastName}
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                  />
                  <Input
                    IconLeft={null}
                    bgColor={'#E3e3e3'}
                    IconRight={() => (
                      <Image
                        source={require('../../../assets/images/@light.png')}
                        style={{
                          width: 35,
                          height: 35,
                        }}
                      />
                    )}
                    bR={5}
                    bW={1}
                    bColor={COLORS.BORDER_COLOR}
                    text="Mailadres"
                    mV={7}
                    textWidth={'35%'}
                    value={email == '' ? applicantEmail : email}
                    placeholder="Vul je e-mailadres in"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={undefined}
                    touched={true}
                    editable={false}
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                  />
                  <Input
                    IconLeft={null}
                    bgColor={COLORS.WHITE}
                    IconRight={() => (
                      <Image
                        source={require('../../../assets/images/CallLight.png')}
                        style={{
                          width: 35,
                          height: 35,
                        }}
                      />
                    )}
                    bR={5}
                    bW={1}
                    bColor={COLORS.BORDER_COLOR}
                    text="Telefoonnummer"
                    mV={7}
                    maxLength={10}
                    value={values.phoneNumber}
                    keyboardType="numeric"
                    onChangeText={handleChange('phoneNumber')}
                    onBlur={handleBlur('phoneNumber')}
                    placeholder="GSM of telefoonnummer"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.phoneNumber}
                    touched={touched.phoneNumber}
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                  />
                  <Input
                    IconLeft={null}
                    bgColor={COLORS.WHITE}
                    IconRight={() => (
                      <Image
                        source={require('../../../assets/images/Location.png')}
                        style={{height: 30, width: 45}}
                      />
                    )}
                    bR={5}
                    bW={1}
                    bColor={COLORS.BORDER_COLOR}
                    text="Straatnaam"
                    mV={7}
                    textWidth={'35%'}
                    value={values.street}
                    onChangeText={handleChange('street')}
                    onBlur={handleBlur('street')}
                    placeholder="Vul hier uw bedrijfsnaam in"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.street}
                    touched={touched.street}
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                  />
                  {/* <Input
                    IconLeft={null}
                    bgColor={COLORS.WHITE}
                    IconRight={() => (
                      <Image
                        source={require('../../../assets/images/Location.png')}
                        style={{height: 30, width: 45}}
                      />
                    )}
                    bR={5}
                    bW={1}
                    bColor={COLORS.BORDER_COLOR}
                    text="City"
                    mV={7}
                    textWidth={'35%'}
                    value={values.city}
                    onChangeText={handleChange('city')}
                    onBlur={handleBlur('city')}
                    placeholder="Vul hier uw bedrijfsnaam in"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.city}
                    touched={touched.city}
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                  /> */}
                  <Input
                    IconLeft={null}
                    bgColor={COLORS.WHITE}
                    IconRight={null}
                    bR={5}
                    bW={1}
                    bColor={COLORS.BORDER_COLOR}
                    text="Postcode"
                    mV={7}
                    textWidth={'35%'}
                    value={values.postcode}
                    onChangeText={(text: any) => {
                      // setPostcodeError(false)
                      setPostcode(text);
                      if (text.length == 4) {
                        setCity(text);
                        setFieldValue('postcode', text);
                      }
                      if (text.length == 6) {
                        setCity(text);
                        setFieldValue('postcode', text);
                      }
                      setFieldValue('postcode', text);
                    }}
                    onBlur={handleBlur('postcode')}
                    placeholder="Vul hier uw bedrijfsnaam in"
                    keyboardType="numeric"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.postcode}
                    touched={touched.postcode}
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                  />
                  <Input
                    IconLeft={null}
                    bgColor={'#E3E3E3'}
                    IconRight={null}
                    bR={5}
                    bW={1}
                    bColor={COLORS.BORDER_COLOR}
                    text="Gemeente"
                    mV={7}
                    textWidth={'35%'}
                    value={city}
                    // onChangeText={handleChange('city')}
                    // onBlur={handleBlur('city')}
                    placeholder="Vul hier uw bedrijfsnaam in"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={undefined}
                    touched={true}
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                  />
                  {postcodeError.length != 0 && (
                    <Text
                      style={{
                        color: 'red',
                        fontSize: 11,
                        textAlign: 'center',
                        marginBottom: 5,
                      }}>
                      {postcodeError}
                    </Text>
                  )}
                  <View
                    style={{
                      width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                      alignSelf: 'center',
                      justifyContent: 'space-between',
                      flexDirection: 'row',
                    }}>
                    <Button
                      bColor={!dirty ? COLORS.DARK_BLUE : COLORS.WHITE}
                      bgColor={!dirty ? COLORS.WHITE : COLORS.DARK_BLUE}
                      textColor={!dirty ? COLORS.DARK_BLUE : COLORS.WHITE}
                      onPress={() => {
                        if (dirty) {
                          handleSubmit();
                          console.log('Form is dirty!', isValid);
                        } else {
                          console.log('Form is not dirty', isValid);
                        }
                      }}
                      disabled={!isValid}
                      bW={1}
                      text={'Update Profiel'}
                      textSize={15}
                      w={DIMENSIONS.SCREEN_WIDTH * 0.4}
                      bR={30}
                      pH={1}
                      pV={10}
                    />
                  </View>
                </View>
              );
            }}
          </Formik>
          <HorizontalLine />
          <Text
            onPress={() => setDeletOpen(true)}
            style={{
              color: '#FF6C6C',
              fontSize: 15,
              fontWeight: '800',
              fontFamily: FONTS.ROBOTO_BOLD,
              lineHeight: 26,
              marginLeft: 14,
              marginBottom: 20,
            }}>
            Account verwijderen?
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
      <ActivityLoader visible={loader} />
      <DeleteAccountModal />
    </View>
  );
};

export default AccountDetails;

const styles = StyleSheet.create({
  postCodeContainer: {
    backgroundColor: 'white',
    paddingVertical: 8,
    width: DIMENSIONS.SCREEN_WIDTH * 0.9,
    alignSelf: 'center',
  },
  dropdown: {
    height: 50,
    borderColor: COLORS.BORDER_COLOR,
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 8,
  },
  label: {
    position: 'absolute',
    backgroundColor: 'white',
    left: 11,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
    color: COLORS.BLACK,
  },
  placeholderStyle: {
    fontSize: 14,
    color: COLORS.INACTIVE,
  },
  selectedTextStyle: {
    fontSize: 16,
    color: COLORS.BLACK,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  Button: {
    // borderColor: ,
    borderRadius: 10,
    borderWidth: 0,
    paddingHorizontal: 20,
    paddingVertical: 10,
    width: DIMENSIONS.SCREEN_WIDTH * 0.35,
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
