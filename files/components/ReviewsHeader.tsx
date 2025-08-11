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

export type Props = {
  showRightButton: boolean;
  onPress?: () => void;
};

const ValidationSchema = yup.object().shape({
  email: yup
    .string()
    .email('Vul een geldig e-mailadres in')
    .required('Vul een geldig e-mailadres in'),
});

const ReviewsHeader: FC<Props> = (props: Props) => {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState([]);
  const [filteredEmail, setFilteredEmail] = useState([]);
  const [textFieldValue, setTextFieldValue] = useState('');
  const {mailHistory, userID} = useSelector((state: any) => state);
  const [selectedEmail, setSelectedEmail] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    mailHistory.length == 0 ? getEmail() : setFilteredEmail(mailHistory);
  }, []);

  const onPress = async () => {
    return open
      ? setOpen(false)
      : textFieldValue.trim() !== ''
      ? setModalVisible(true)
      : navigationRef.navigate('ReviewsFAQ');
  };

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
  const setReviewMail = async () => {
    // console.log("--------------",value)
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };

      let payload = new FormData();
      payload.append('key', Config.REACT_APP_API_KEY);
      payload.append('user_id', userID);
      console.log('user_id is------', userID);
      payload.append('applicant_mail', textFieldValue);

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
        console.log('Email sent to you');
        setModalVisible(false);
        Toast.show({
              type: 'iPhone',
              text1: 'E-mail verzonden naara Aanvrager Succesvol',
            })
          // : ToastAndroid.show(
          //     'E-mail verzonden naara Aanvrager Succesvol',
          //     ToastAndroid.SHORT,
          //   );

        // resetForm();
      }
    } catch (err) {
      console.log('ERROR', err);
      setModalVisible(false);
      setTextFieldValue('');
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

  return (
    <View
      style={{
        height: open
          ? DIMENSIONS.SCREEN_HEIGHT * 0.33
          : DIMENSIONS.SCREEN_HEIGHT * 0.1,
        marginBottom: open ? -10 : 20,
        backgroundColor: COLORS.WHITE,
      }}>
      <View style={{marginBottom: 10}} />
      <View
        style={[
          styles.innerContainer,
          {
            borderBottomLeftRadius: open ? 0 : 30,
            borderBottomRightRadius: open ? 0 : 30,
          },
        ]}>
        {!open ? (
          <TouchableOpacity onPress={() => navigationRef.goBack()}>
            <BackButton />
          </TouchableOpacity>
        ) : (
          <ReviewsMail />
        )}
        <TextInput
          keyboardType="email-address"
          onChangeText={(text: string) => {
            setTextFieldValue(text);

            // Filter the email array based on user input
            const filtered = email.filter((item: string) =>
              item.toLowerCase().includes(text.toLowerCase()),
            );
            setFilteredEmail(filtered);
            filtered.length == 0 ? setOpen(false) : setOpen(true);
            // handleEmailSelect(text)
          }}
          value={textFieldValue}
          onPressIn={() => {
            setOpen(!open);
          }}
          placeholder="Invite to write a review"
          style={{
            width: DIMENSIONS.SCREEN_WIDTH * 0.65,
            color: COLORS.BLACK,
            fontFamily: FONTS.ROBOTO_BLACK,
          }}
          // onSubmitEditing={(event) => {
          //   if (props.onSubmitEditing) {
          //     const email = event.nativeEvent.text;
          //     props.onSubmitEditing({ email })
          //   }
          // }}
        />

        {/* {errors.email && touched.email && (
                  <Text
                    style={{color: 'red', fontSize: 11, textAlign: 'center'}}>
                    {errors.email}
                  </Text>
                )} */}
        <TouchableOpacity onPress={() => onPress()}>
          {open ? (
            <Image source={require('../assets/images/close.png')} />
          ) : textFieldValue.trim() !== '' ? (
            <SendButton />
          ) : (
            <HeaderQ color={COLORS.INACTIVE} />
          )}
        </TouchableOpacity>
      </View>
      {open && (
        <View
          style={{
            overflow: 'hidden',
          }}>
          <View
            style={{
              height: 1,
              alignSelf: 'center',
              backgroundColor: COLORS.BREAK,
              width: DIMENSIONS.SCREEN_WIDTH * 0.9,
              // marginVertical: props.mV ? props.mV : 30,
            }}></View>
          <ScrollView
            style={styles.scrollContainer}
            showsVerticalScrollIndicator={false}>
            {filteredEmail.map((item: any, index) => (
              <TouchableOpacity
                onPress={() => {
                  setTextFieldValue(item);
                  setOpen(!open);
                  setModalVisible(true);
                }}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  // justifyContent: 'space-between',
                  marginVertical: 5,
                  marginBottom: 6.5,
                }}>
                <View
                  key={index}
                  style={{
                    backgroundColor: COLORS.BLUE,
                    height: 30,
                    width: 30,
                    borderRadius: 100,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 10,
                  }}>
                  <Text
                    style={{
                      fontSize: 14,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                      lineHeight: 24,
                      letterSpacing: 0.5,
                      color: COLORS.BLACK,
                    }}>
                    {item[0].toUpperCase()}
                  </Text>
                </View>
                <Text
                  style={{
                    fontSize: 16,
                    fontFamily: FONTS.ROBOTO_BOLD,
                    fontWeight: '400',
                    lineHeight: 24,
                    letterSpacing: 0.5,
                    color: COLORS.BLACK,
                  }}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
      <ConfirmModal />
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
    color: COLORS.BLACK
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
});

export default ReviewsHeader;
