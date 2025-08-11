import React, {FC, useEffect, useState} from 'react';
import {
  Text,
  View,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  TextInput,
  TextInputProps,
  Image,
  ScrollView,
  ToastAndroid,
  Modal,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {COLORS, DIMENSIONS, FONTS} from '../constants';
import {navigationRef} from '../../App';
import {HeaderQ} from '../assets/svgs/HeaderQ';
import {ReviewsMail} from '../assets/svgs/ReviewsMail';
import {BackButton} from '../assets/svgs/BackButton';
import {useDispatch, useSelector} from 'react-redux';
import {string} from 'yup';
import axios from 'axios';
import Config from 'react-native-config';
import {PLATFORM_IOS} from '../constants/DIMENSIONS';
import Toast from 'react-native-toast-message';
import {API} from '../api/api';
import * as yup from 'yup';
import {Formik} from 'formik';
import {SendButton} from '../assets/svgs/SendButton';
import {setMailHistory} from '../redux/actions';
import Radio from './Radio';
import Button from './Button';
import {Dropdown} from 'react-native-element-dropdown';
import Input from './Input';
import HorizontalLine from './HorizontalLine';

const ValidationSchema = yup.object().shape({
  email: yup
    .string()
    .email('Vul een geldig e-mailadres in')
    .required('Vul een geldig e-mailadres in'),
});

const ReviewsNew = (props: any) => {
  const [open, setOpen] = useState(false);
  const [radio, setRadio] = useState('Nodig een of meerdere van uw klanten via Vakmangids uit per mail');
  const [email, setEmail] = useState([]);
  const [filteredEmail, setFilteredEmail] = useState([]);
  const [textFieldValue, setTextFieldValue] = useState('');
  const {mailHistory, userID} = useSelector((state: any) => state);
  const [selectedEmail, setSelectedEmail] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    mailHistory.length == 0 ? getEmail() : setFilteredEmail(mailHistory);
  }, []);

  const getEmail = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const response = await axios.get(API.REVIEW_HISTORY + userID);

      if (response.data) {
        console.log('email------', response.data.user_email);
        //  dispatch( getreviewmail(response.data.user_email));
        setEmail(response.data.user_email);
        setFilteredEmail(response.data.user_email);
        dispatch(setMailHistory(response.data.user_email));
      }
    } catch (err) {
      console.log('ERROR', err);
    }
  };
  const setReviewMail = async (email: string, action: any) => {
    // console.log("--------------",value)
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };

      let payload = new FormData();
      payload.append('key', Config.REACT_APP_API_KEY);
      payload.append('user_id', userID);
      payload.append('applicant_mail', email);

      const res = await axios({
        url: API.SEND_REVIEW_MAIL,
        data: payload,
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (res.data) {
        // console.log(res.data)
        console.log('Email sent to you', res.data);
        // setModalVisible(false);
        Toast.show({
              type: 'iPhone',
              text1: 'E-mail verzonden naara Aanvrager Succesvol',
            })
          // : ToastAndroid.show(
          //     'E-mail verzonden naara Aanvrager Succesvol',
          //     ToastAndroid.SHORT,
          //   );

        action.resetForm();
      }
    } catch (err) {
      console.log('ERROR', err);
      action.resetForm();
    }
  };

  const ConfirmModal = () => {
    return (
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>
              Weet u zeker dat u een e-mail wilt sturen naar:
            </Text>
            <Text style={styles.selectedEmail}>{textFieldValue}</Text>
            <View style={styles.modalButtonsContainer}>
              <TouchableOpacity
                style={styles.sendButton}
                onPress={() => setReviewMail()}>
                <Text style={styles.buttonText}>Versturen</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => {
                  setTextFieldValue('');
                  setModalVisible(false);
                }}>
                <Text style={styles.buttonText}>Annuleren</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  };
  const RadioData = [
    {
      id: 1,
      value: 'Nodig een of meerdere van uw klanten via Vakmangids uit per mail',
    },
    {
      id: 2,
      value: 'Vul het mailadres in van een van uw eigen klanten en nodig ze per mail uit.',
    },
  ];
  return (
    <View style={{marginTop: 20}}>
      <Formik
        initialValues={{email: ''}}
        validationSchema={ValidationSchema}
        onSubmit={(values, action) => {
          console.log('VALUES', values);
          setReviewMail(values.email, action);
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
        }) => {
          return (
            <>
            <Radio
              data={RadioData}
              radioColor={COLORS.DARK_BLUE}
              selected={radio}
              setSelected={(val: any) => {
                setRadio(val);
                setFieldValue('email', '')
              }}
              heading=" Nodig uw klanten uit om een positieve review achter te laten over uw bedrijf."
              errors={undefined}
              touched={false}
              displayType="column"
              textColor="#1C1B1F"
              headingStyle={{
                color: COLORS.BLACK,
                fontSize: 15,
                fontFamily: FONTS.ROBOTO_BOLD,
                fontWeight: 'bold',
              }}
            />
              {radio == 'Vul het mailadres in van een van uw eigen klanten en nodig ze per mail uit.' ? (
                <Input
                  IconLeft={null}
                  bgColor={COLORS.WHITE}
                  IconRight={null}
                  bR={5}
                  bW={1}
                  w="full"
                  textWidth={'50%'}
                  bColor={COLORS.BORDER_COLOR}
                  text=""
                  mV={10}
                  value={values.email}
                  onChangeText={handleChange('email')}
                  onBlur={handleBlur('email')}
                  placeholder="Schrijf e-mailadres om uit te nodigen"
                  placeholderTextColor={COLORS.PLACEHOLDER}
                  errors={errors.email}
                  touched={touched.email}
                  style={{
                    color: COLORS.BLACK,
                    fontFamily: FONTS.ROBOTO_BOLD,
                    fontWeight: '500',
                  }}
                />
              ) : (
                <View style={styles.postCodeContainer}>
                  <Dropdown
                    style={styles.dropdown}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    inputSearchStyle={styles.inputSearchStyle}
                    iconStyle={styles.iconStyle}
                    data={filteredEmail}
                    search
                    maxHeight={300}
                    labelField="label"
                    valueField="label"
                    placeholder={'Klik om gebruiker te selecteren'}
                    keyboardAvoiding
                    searchPlaceholder="Zoeken..."
                    value={values.email}
                    onFocus={() => setIsFocus(true)}
                    onBlur={() => setIsFocus(false)}
                    onChange={(item: any) => {
                      setFieldValue('email', item.label);
                      setIsFocus(false);
                    }}
                  />
                </View>
              )}
              <Button
                bgColor={!isValid ? COLORS.WHITE : COLORS.DARK_BLUE}
                textColor={!isValid ? COLORS.DARK_BLUE : COLORS.WHITE}
                bColor={!isValid ? COLORS.DARK_BLUE : COLORS.WHITE}
                text={'Uitnodigen'}
                onPress={handleSubmit}
                textSize={15}
                w={DIMENSIONS.SCREEN_WIDTH * 0.35}
                bR={30}
                pH={20}
                pV={5}
                mH={20}
                mV={25}
                alignSelf={'flex-start'}
                bW={1}
              />
            </>
          );
        }}
      </Formik>
      <View
        style={{overflow: 'hidden', marginHorizontal: 20, marginBottom: 10}}>
        <View
          style={{
            borderStyle: 'dashed',
            borderWidth: 1,
            borderColor: '#C1C1C1',
            margin: -2,
            marginTop: 1,
          }}>
          <View style={{height: 1, width: DIMENSIONS.SCREEN_WIDTH * 0.9}} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  innerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    alignSelf: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.LIGHT_BLUE,
    borderRadius: 30,
    width: DIMENSIONS.SCREEN_WIDTH * 0.9,
    height: 50,
  },
  scrollContainer: {
    backgroundColor: COLORS.LIGHT_BLUE,
    alignSelf: 'center',
    width: DIMENSIONS.SCREEN_WIDTH * 0.9,
    padding: 10,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    paddingHorizontal: 20,
    // marginBottom: 15,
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
    backgroundColor: COLORS.BLUE,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginRight: 10,
  },
  cancelButton: {
    backgroundColor: '#FF3D00',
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
  postCodeContainer: {
    backgroundColor: 'white',
    paddingVertical: 10,
    width: DIMENSIONS.SCREEN_WIDTH * 0.92,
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
});

export default ReviewsNew;
