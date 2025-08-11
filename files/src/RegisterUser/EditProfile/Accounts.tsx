import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ToastAndroid,
  TextInput,
  StatusBar,
  Modal,
  ScrollView,
} from 'react-native';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants/index';
import * as yup from 'yup';
import {Formik} from 'formik';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import ActivityLoader from '../../../components/ActivityLoader';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useDispatch, useSelector} from 'react-redux';
import RequestAPI from '../../../api/RequestAPI';
import {API} from '../../../api/api';
import axios from 'axios';
import Config from 'react-native-config';
import Radio from '../../../components/Radio';
import {PLATFORM_IOS} from '../../../constants/DIMENSIONS';
import Toast from 'react-native-toast-message';
import {
  setAccountEnable,
  setEmailSubscribe,
  setLogout,
} from '../../../redux/actions';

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
const Accounts = (props: any) => {
  const {navigation} = props;
  const [showPassword, setShowPassword] = useState(true);
  const [showConfirmPassword, setShowConfirmPassword] = useState(true);
  const [loader, setLoader] = useState(false);
  const [disableModal, setDisableModal] = useState(false);
  const [whatsappSettings, setWhatsappSettings] = useState('');
  const [pushSettings, setPushSettings] = useState('');
  const [browserSettings, setBrowserSettings] = useState('');
  const dispatch = useDispatch();

  const {profileDetails, userID, accountEnabled} = useSelector(
    (state: any) => state,
  );

  const setNewPassword = async (values: any) => {
    console.log('asdads', values.password);
    try {
      // setLoader(true);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: `${API.RESET_PASSWORD}?email=${profileDetails?.user_details?.email}&password=${values.password}`,
        data: '',
        method: 'POST',
      });
      if (res.data) {
        // setLoader(false);
        console.log('RES', res.data);
        Toast.show({type: 'iPhone', text1: 'wachtwoord opnieuw ingesteld'});
        // : ToastAndroid.show(
        //     'wachtwoord opnieuw ingesteld',
        //     ToastAndroid.SHORT,
        //   );
        navigation.navigate('BottomTabs');
      }
    } catch (error) {
      // setLoader(false);
      Toast.show({type: 'success', text1: 'Probeer het later nogmaals'});
      // : ToastAndroid.show('Probeer het later nogmaals', ToastAndroid.SHORT);
      // ToastAndroid.show(
      //   'Registratie kon niet worden voltooid. Probeer het opnieuw!!!',
      //   ToastAndroid.SHORT,
      // );
      console.log('SEND ERROR', error);
      navigation.goBack();
    }
  };

  const handleWhatsappSettings = async (newValue: string) => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: `${API.ENABLE_WHATSAPP}?user_id=${userID}&whatsapp_enable=${
          newValue == 'Ja' ? 1 : 0
        }`,
        data: '',
        method: 'POST',
      });
      if (res.data) {
        console.log('RES', res.data);
        Toast.show({
          type: 'iPhone',
          text1: 'WhatsApp-instellingen bijgewerkt',
        });
        getWhatsappSettings();
      }
    } catch (error) {
      Toast.show({type: 'iPhone', text1: 'Probeer het later nogmaals'});
      // : ToastAndroid.show('Probeer het later nogmaals', ToastAndroid.SHORT);
      console.log('SEND ERROR', error);
      navigation.goBack();
    }
  };
  const handlePushSettings = async (newValue: string) => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: `${API.POST_PUSH_NOTIFICATION}?user_id=${userID}&app_notification=${
          newValue == 'Ja' ? 1 : 0
        }`,
        data: '',
        method: 'POST',
      });
      if (res.data) {
        console.log('RES', res.data);
        Toast.show({
          type: 'iPhone',
          text1: 'Instellingen voor pushmeldingen bijgewerkt',
        });
        getPushSettingsAPI();
      }
    } catch (error) {
      Toast.show({type: 'iPhone', text1: 'Probeer het later nogmaals'});
      // : ToastAndroid.show('Probeer het later nogmaals', ToastAndroid.SHORT);
      console.log('SEND ERROR', error);
      navigation.goBack();
    }
  };

  useEffect(() => {
    getWhatsappSettings();
    getPushSettingsAPI();
    checkSubscribeEmailAPI();
  }, []);

  const getWhatsappSettings = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: `${API.GET_WHATSAPP}/${userID}`,
        data: '',
        method: 'GET',
      });
      if (res.data) {
        res.data?.whatsapp_status == 0
          ? setWhatsappSettings('Nee')
          : setWhatsappSettings('Ja');
      }
    } catch (error) {
      console.log('SEND ERROR', error);
    }
  };

  const getPushSettingsAPI = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: `${API.GET_PUSH_NOTIFICATION}/${userID}`,
        data: '',
        method: 'GET',
      });
      if (res.data) {
        res.data?.app_notification == 0
          ? setPushSettings('Nee')
          : setPushSettings('Ja');
      }
    } catch (error) {
      console.log('SEND ERROR', error);
    }
  };

  const RadioData = [
    {
      id: 1,
      value: 'Nee',
    },
    {
      id: 2,
      value: 'Ja',
    },
  ];

  const disableAPI = async () => {
    let payload = new FormData();
    payload.append('key', Config.REACT_APP_API_KEY);
    payload.append('user_id', userID);
    try {
      console.log(payload)
      const res = await axios({
        url: API.DISABLE_ACCOUNT,
        data: payload,
        method: 'POST',
        headers: {
          "Content-Type": 'multipart/form-data'
        }
      });
      if (res.data) {
        console.log('DATA', res.data);
        setDisableModal(false);
        dispatch(setLogout());
      }
    } catch (error) {
      console.log('CLOSED', error);
      setDisableModal(false);
    }
  };

  const enableAPI = async () => {
    let payload = new FormData();
    payload.append('key', Config.REACT_APP_API_KEY);
    payload.append('user_id', userID);
    try {
      const res = await axios({
        url: API.ENABLE_ACCOUNT,
        data: payload,
        method: 'POST',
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
  const DisableModalRender = () => {
    return (
      <Modal
        animationType="slide"
        transparent={true}
        visible={disableModal}
        onRequestClose={() => setDisableModal(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>
              Weet u zeker dat u dit account wilt uitschakelen:
            </Text>
            <Text style={styles.selectedEmail}>
              {profileDetails?.user_details?.email}
            </Text>
            <View style={styles.modalButtonsContainer}>
              <TouchableOpacity
                style={styles.sendButton}
                onPress={() => disableAPI()}>
                <Text style={styles.buttonText}>Bevestigen</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => {
                  setDisableModal(false);
                }}>
                <Text style={styles.buttonText}>Annuleren</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  };

  const checkSubscribeEmailAPI = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.CHECK_EMAIL_SUBSCRIBE + userID,
        method: 'GET',
      });
      if (res) {
        console.log('HAS SUBSCRIBE ENAIL DATA', res.data);
        res.data.status == 0
          ? setBrowserSettings('Nee')
          : setBrowserSettings('Ja');
      }
    } catch (error) {
      console.log('SUBSCRIBE ENAIL ERRRR', error);
    }
  };

  const subscribeEmailAPI = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.EMAIL_SUBSCRIBE + userID,
        method: 'GET',
      });
      if (res) {
        Toast.show({
          type: 'iPhone',
          text1: 'Browser-instellingen bijgewerkt',
        });
        checkSubscribeEmailAPI();
      }
    } catch (error) {
      console.log('SUBSCRIBE ENAIL ERRRR', error);
    }
  };

  const unSubscribeEmailAPI = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.EMAIL_UN_SUBSCRIBE + userID,
        method: 'GET',
      });
      if (res) {
        Toast.show({
          type: 'iPhone',
          text1: 'Browser-instellingen bijgewerkt',
        });
        checkSubscribeEmailAPI();
      }
    } catch (error) {
      console.log('SUBSCRIBE ENAIL ERRRR', error);
    }
  };

  return (
    <>
      <ScrollView
        style={{backgroundColor: COLORS.WHITE, flex: 1}}
        showsVerticalScrollIndicator={false}>
        <Formik
          initialValues={{confirmPassword: '', password: ''}}
          validationSchema={ValidateSchema}
          onSubmit={values => {
            console.log('VALUES', values);
            setNewPassword(values);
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
              <>
                <Text
                  style={{
                    fontFamily: FONTS.ROBOTO_BOLD,
                    fontSize: 16,
                    fontWeight: '700',
                    color: COLORS.BLACK,
                    marginHorizontal: 20,
                    marginTop: 10,
                    lineHeight: 24,
                    letterSpacing: 0.5,
                  }}>
                  Wachtwoord resetten
                </Text>
                <Input
                  IconLeft={null}
                  bgColor={COLORS.WHITE}
                  passwordInput={true}
                  pasButton={() => setShowPassword(!showPassword)}
                  bR={5}
                  bW={1}
                  bColor={COLORS.BORDER_COLOR}
                  text="Nieuw wachtwoord"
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
                    bColor={!isValid ? COLORS.DARK_BLUE : COLORS.WHITE}
                    bgColor={!isValid ? COLORS.WHITE : COLORS.DARK_BLUE}
                    textColor={!isValid ? COLORS.DARK_BLUE : COLORS.WHITE}
                    bW={1}
                    text={'Wachtwoord resetten'}
                    onPress={() => handleSubmit()}
                    disabled={!isValid}
                    textSize={15}
                    w={'half'}
                    bR={20}
                    pH={1}
                    pV={10}
                  />
                </View>
              </>
            );
          }}
        </Formik>
        <View
          style={{
            height: DIMENSIONS.SCREEN_HEIGHT * 0.075,
            marginTop: DIMENSIONS.SCREEN_HEIGHT * 0.05,
          }}>
          <Radio
            data={RadioData}
            heading="WhatsApp notificatie instellingen"
            radioColor={COLORS.DARK_BLUE}
            selected={whatsappSettings}
            setSelected={(val: any) => {
              setWhatsappSettings(val);
              handleWhatsappSettings(val);
            }}
            errors={undefined}
            touched={true}
          />
        </View>
        <View
          style={{
            height: DIMENSIONS.SCREEN_HEIGHT * 0.075,
            marginTop: DIMENSIONS.SCREEN_HEIGHT * 0.01,
          }}>
          <Radio
            data={RadioData}
            heading="Browser notificatie instellingen"
            radioColor={COLORS.DARK_BLUE}
            selected={browserSettings}
            setSelected={(val: any) => {
              setBrowserSettings(val);
              val == 'Nee' ? unSubscribeEmailAPI() : subscribeEmailAPI();
            }}
            errors={undefined}
            touched={true}
          />
        </View>
        <View
          style={{
            height: DIMENSIONS.SCREEN_HEIGHT * 0.075,
          }}>
          <Radio
            data={RadioData}
            heading="Push notificatie-instellingen"
            radioColor={COLORS.DARK_BLUE}
            selected={pushSettings}
            setSelected={(val: any) => {
              setPushSettings(val);
              handlePushSettings(val);
            }}
            errors={undefined}
            touched={true}
          />
        </View>
        {!accountEnabled ? (
          <View>
            <Text
              style={{
                fontFamily: FONTS.ROBOTO_BOLD,
                fontSize: 16,
                fontWeight: '400',
                color: COLORS.BLACK,
                margin: 20,
                lineHeight: 24,
                letterSpacing: 0.5,
              }}>
              Uw account is momenteel uitgeschakeld
            </Text>
            <Button
              bColor={COLORS.LIGHT_GREEN}
              bgColor={COLORS.LIGHT_GREEN}
              textColor={COLORS.WHITE}
              bW={1}
              text={'Account inschakelen'}
              onPress={() => enableAPI()}
              textSize={15}
              w={'half'}
              bR={30}
              pH={1}
              alignSelf={'flex-start'}
              pV={10}
              mH={20}
            />
          </View>
        ) : (
          <View>
            <Text
              style={{
                fontFamily: FONTS.ROBOTO_BOLD,
                fontSize: 16,
                fontWeight: '400',
                color: COLORS.BLACK,
                margin: 20,
                lineHeight: 24,
                letterSpacing: 0.5,
              }}>
              Wil je je account verwijderen?
            </Text>
            <Button
              bColor={'#D32D2D'}
              bgColor={'#D32D2D'}
              textColor={COLORS.WHITE}
              bW={1}
              text={'Account verwijderen'}
              onPress={() => setDisableModal(true)}
              textSize={15}
              w={'half'}
              bR={30}
              pH={1}
              alignSelf={'flex-start'}
              pV={10}
              mH={20}
            />
          </View>
        )}
      </ScrollView>
      <DisableModalRender />
      {/* <ActivityLoader visible={loader} /> */}
    </>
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
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: COLORS.BLACK,
  },
  selectedEmail: {
    fontSize: 16,
    marginBottom: 20,
  },
  modalButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '50%',
  },
  sendButton: {
    backgroundColor: '#FF3D00',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginRight: 10,
  },
  cancelButton: {
    backgroundColor: COLORS.BLUE,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginLeft: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

//make this component available to the app
export default Accounts;
