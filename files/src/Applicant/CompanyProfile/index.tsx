import {
  Image,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  SafeAreaView,
  TouchableWithoutFeedback,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import Header from '../../../components/Header';
import Button from '../../../components/Button';
import Input from '../../../components/Input';
import {Formik} from 'formik';
import {PLATFORM_IOS} from '../../../constants/DIMENSIONS';
import {useDispatch, useSelector} from 'react-redux';
import * as yup from 'yup';
import axios from 'axios';
import {APPLICANT_API} from '../../../api/api';
import Config from 'react-native-config';
import ActivityLoader from '../../../components/ActivityLoader';
import {Dropdown} from 'react-native-element-dropdown';
import {setApplicantLeads} from '../../../redux/actions';
import Toast from 'react-native-toast-message';
import {NetworkInfo} from 'react-native-network-info';

const CompanyProfiles = ({navigation, route}: any) => {
  const {item} = route.params;
  const [showDescription, setShowDescription] = useState(true);
  const [loader, setLoader] = useState(false);
  const [companyDetails, setCompanyDetails] = useState<any>([]);
  const [categoryList, setCategoryList] = useState([]);
  const [isFocusSoecify, setIsFocusSpecify] = useState(false);
  const [ipAddress, setIPAddress] = useState('');
  // const [postcode, setPostcode] = useState('');
  const dispatch = useDispatch();
  const {profileDetails, userID} = useSelector((state: any) => state);

  useEffect(() => {
    getCompanyDetails();
  }, []);

  const getCompanyDetails = async () => {
    setLoader(true);
    try {
      // const user_id = await AsyncStorage.getItem('userID');
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: APPLICANT_API.COMPANY_DETAILS + '/' + item.id,
        method: 'GET',
      });
      if (res.data) {
        const modifiedData: any = Object.entries(
          res.data?.sub_category_list,
        ).map(([key, value], index) => ({
          id: index + 1,
          value: value,
          label: key,
        }));
        setCategoryList(modifiedData);
        setCompanyDetails(res.data);
        setLoader(false);
      }
    } catch (error) {
      setLoader(false);
      console.log('ERRRR', error);
    }
  };

  return (
    <SafeAreaView
      style={{
        backgroundColor: COLORS.WHITE,
        flex: 1,
      }}>
      {companyDetails.length >= 0 ? (
        <ActivityLoader loader={loader} />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{
            margin: 10,
            marginHorizontal: 10,
          }}>
          <View>
            <Text style={styles.desc}>
              {companyDetails.contrator_profile.para1}
            </Text>
            <Text style={{lineHeight: 5}} />
            <Text style={styles.desc}>
              {companyDetails.contrator_profile.para2}
            </Text>
            <Text style={{lineHeight: 5}} />
            <Text style={styles.desc}>
              {companyDetails.contrator_profile.para3}
            </Text>
            <Text style={styles.desc} />

            {categoryList.length > 0 &&
              categoryList.map((item: any) => {
                return (
                  <View style={{flexDirection: 'row'}}>
                    <Text style={styles.desc2}>{`${item.id}. `}</Text>
                    <Text style={styles.desc2}>{item.value}</Text>
                  </View>
                );
              })}
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default CompanyProfiles;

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
  desc: {
    color: COLORS.INACTIVE,
    fontWeight: '400',
    fontSize: 16,
    fontFamily: FONTS.ROBOTO_BOLD,
    lineHeight: 28,
    width: DIMENSIONS.SCREEN_WIDTH * 0.9,
    // textAlign: 'justify',
  },
  desc2: {
    color: COLORS.INACTIVE,
    fontWeight: '400',
    fontSize: 16,
    fontFamily: FONTS.ROBOTO_BOLD,
    lineHeight: 28,
    // textAlign: 'justify',
  },
});
