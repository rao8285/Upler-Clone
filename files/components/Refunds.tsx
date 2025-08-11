import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Animated,
  Linking,
  Modal,
  TextInput,
  ToastAndroid,
} from 'react-native';
import {COLORS, DIMENSIONS, FONTS} from '../constants';
import Button from './Button';
import {Dropdown} from 'react-native-element-dropdown';
import {Formik} from 'formik';
import * as yup from 'yup';
import Header from './Header';
import {SafeAreaView} from 'react-native-safe-area-context';
import axios from 'axios';
import {API} from '../api/api';
import Config from 'react-native-config';
import {useDispatch, useSelector} from 'react-redux';
import {PLATFORM_IOS} from '../constants/DIMENSIONS';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import {setMyLeads, setRefundsLeads} from '../redux/actions';
import Input from './Input';

const ValidateSchema = yup.object().shape({
  reason: yup.string().required('Selecteer 1 optie'),
  problem: yup.string().required('Beschrijf a.u.b. uw probleem of vraag'),
});

const Refunds = (props: any) => {
  const {navigation, route} = props;
  const {lead_id, main_lead_id} = route.params;
  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  const [openEnableModal, setOpenEnableModal] = useState(false);
  const {userID, walletBalance, myLeads, accountEnabled} = useSelector(
    (state: any) => state,
  );
  const dispatch = useDispatch();
  const ReasonData = [
    {
      id: 1,
      label: 'Telefoonnummer werkt niet',
    },
    {
      id: 2,
      label: 'Emailadres is niet correct',
    },
    {
      id: 3,
      label: 'De contactgegevens leiden naar een andere persoon',
    },
    {
      id: 1,
      label: 'De locatie van de aanvraag is anders dan geselecteerd',
    },
    {
      id: 1,
      label: 'De aanvraag behoort niet tot mijn vakgebied',
    },
    {
      id: 1,
      label: 'Overige',
    },
  ];

  const RefundAPI = async (values: any) => {
    let payload = new FormData();
    const reqLead = myLeads?.filter(
      (item: any) => item?.lead_details?.main_lead_id == main_lead_id,
    );
    // key, user_id, lead_id, social_media, response, sitename, is_shared
    payload.append('key', Config.REACT_APP_API_KEY);
    payload.append('user_id', userID);
    payload.append('lead_id', lead_id);
    payload.append('refund-reason', values.reason);
    payload.append('describe-reason', values.problem);
    payload.append('lead_type_value', reqLead[0]?.lead_details?.my_lead_type);
    console.log(payload);
    try {
      const res = await axios({
        url: API.SEND_REFUND,
        method: 'POST',
        data: payload,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (res.data) {
        console.log('REFUND INITIATED', res.data);
        Toast.show({
          type: 'iPhone',
          text1: 'Terugbetalingsverzoek succesvol ingediend',
          props: {
            numberLines: 2,
          },
        });
        // : ToastAndroid.show(
        //     'Terugbetalingsverzoek succesvol ingediend',
        //     ToastAndroid.SHORT,
        //   );
        getMyLeads();
        navigation.goBack();
      }
    } catch (error) {
      console.log('REF ERRRRRR', error);
    }
  };

  const getMyLeads = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.MY_LEADS + `?user_id=${userID}`,
        method: 'GET',
      });
      if (res) {
        console.log('DATAMY LEADS');
        dispatch(setMyLeads(res.data?.lead_details));
        dispatch(setRefundsLeads(res.data.refunds_leads));
      }
      if (res.status == 500) {
        dispatch(setMyLeads([]));
      }
    } catch (error) {
      console.log('ERRRR', error);
    }
  };
  const [labelWidth, setLabelWidth] = useState(0);
  useEffect(() => {
    const averageCharWidth = PLATFORM_IOS ? 7.5 : 6.5; // Adjust this value according to your font and styling
    const textWidth = 'Beschrijf uw reden'.length * averageCharWidth;
    console.log('Beschrijf uw reden'.length, '   ', textWidth);
    setLabelWidth(textWidth);
  }, []);
  const renderLabel = () => {
    if (value || isFocus) {
      return <Text style={styles.label}>Reden opgeven</Text>;
    }
    return null;
  };
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <Header headerName="Terugbetaling aanvragen" showRightButton={false} />
      <Formik
        initialValues={{
          reason: '',
          problem: '',
        }}
        validationSchema={ValidateSchema}
        onSubmit={(values, action) => {
          console.log(values);
          RefundAPI(values);
        }}
        enableReinitialize>
        {({
          errors,
          touched,
          values,
          handleChange,
          handleBlur,
          handleSubmit,
          setFieldTouched,
          setFieldError,
          setFieldValue,
          isValid,
        }) => {
          return (
            <View style={styles.postCodeContainer}>
              {renderLabel()}
              <Dropdown
                style={styles.dropdown}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={ReasonData}
                search
                maxHeight={300}
                labelField="label"
                valueField="label"
                placeholder={!isFocus ? 'Reden opgeven' : values.reason}
                keyboardAvoiding
                searchPlaceholder="Zoeken..."
                value={values.reason}
                onFocus={() => setIsFocus(true)}
                onBlur={() => setIsFocus(false)}
                onChange={(item: any) => {
                  setFieldValue('reason', item.label);
                  setIsFocus(false);
                }}
              />
              {errors.reason && touched.reason && (
                <Text style={{color: 'red', fontSize: 11, textAlign: 'center'}}>
                  {errors.reason}
                </Text>
              )}
              <Input
                IconLeft={null}
                bgColor={COLORS.WHITE}
                IconRight={null}
                bR={5}
                bW={1}
                textWidth={'25%'}
                bColor={COLORS.BORDER_COLOR}
                text="Beschrijf uw reden"
                mV={7}
                errors={undefined}
                touched={touched.problem}
                multiline
                numberOfLines={5}
                value={values.problem}
                onChangeText={handleChange('problem')}
                onBlur={handleBlur('problem')}
                placeholder="Beschrijf uw reden."
                placeholderTextColor={COLORS.PLACEHOLDER}
                style={{
                  color: COLORS.BLACK,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontWeight: '500',
                }}
              />
              {errors.problem && touched.problem && (
                <Text style={{color: 'red', fontSize: 11, textAlign: 'center'}}>
                  {errors.problem}
                </Text>
              )}
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: DIMENSIONS.SCREEN_WIDTH / 2,
                  marginVertical: 10,
                }}>
                <Button
                  bgColor={COLORS.DARK_BLUE}
                  onPress={handleSubmit}
                  text="Versturen"
                  w={'quarter'}
                  pV={10}
                  textColor={COLORS.WHITE}
                  bR={20}
                />
                <Button
                  bgColor={COLORS.WHITE}
                  onPress={() => navigation.goBack()}
                  text="Sluiten"
                  w={'quarter'}
                  pV={10}
                  bColor={COLORS.DARK_BLUE}
                  textColor={COLORS.DARK_BLUE}
                  bR={20}
                  bW={1}
                />
              </View>
            </View>
          );
        }}
      </Formik>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    width: DIMENSIONS.SCREEN_WIDTH * 0.9,
    // shadowColor: '#BED3EE',
    shadowOffset: {
      width: 0,
      height: 18,
    },
    // shadowOpacity: 0.21,
    // shadowRadius: 8.19,
    // elevation: 11,
    paddingHorizontal: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.BORDER_COLOR2,
    marginHorizontal: 10,
    alignSelf: 'center',
  },
  elevation: {
    shadowColor: COLORS.DARK_BLUE,
    elevation: 20,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  timeRowInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  hiddenText: {
    color: COLORS.BLACK,
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 14,
    lineHeight: 16,
    letterSpacing: 0.5,
    fontWeight: '600',
    marginHorizontal: 10,
  },
  leadDetails: {
    color: COLORS.INACTIVE,
    fontFamily: FONTS.ROBOTO_REGULAR,
    fontSize: 14,
    fontWeight: '300',
    // textAlign: 'justify',
    marginHorizontal: 10,
    lineHeight: 22,
  },
  leadDetails2: {
    color: COLORS.BLACK,
    fontFamily: FONTS.ROBOTO_REGULAR,
    fontSize: 14,
    fontWeight: '300',
    // textAlign: 'justify',
    marginHorizontal: 10,
    lineHeight: 22,
  },
  postCodeContainer: {
    backgroundColor: 'white',
    paddingVertical: 10,
    width: DIMENSIONS.SCREEN_WIDTH * 0.9,
    alignSelf: 'center',
    marginTop: 20,
  },
  dropdown: {
    height: 50,
    borderColor: COLORS.BLACK,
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

export default Refunds;
