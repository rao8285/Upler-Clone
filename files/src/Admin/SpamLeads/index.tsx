import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
  RefreshControl,
  Animated,
  Linking,
  Modal,
} from 'react-native';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import {PersonalDetails} from '../../../assets/svgs/PersonalDetails';
import {CompanyDetailsTab} from '../../../assets/svgs/CompanyDetailsTab';
import {HomeCalender} from '../../../assets/svgs/HomeCalender';
import {InvoiceIcon} from '../../../assets/svgs/InvoiceIcon';
import {Info} from '../../../assets/svgs/Info';
import Button from '../../../components/Button';
import {navigationRef} from '../../../../App';
import DeleteRequest from './DeleteSpam';
import {setApplicantLeads, setOpenDrawer} from '../../../redux/actions';
import {useDispatch, useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';
import axios from 'axios';
import {ADMIN_API, API, APPLICANT_API} from '../../../api/api';
import Config from 'react-native-config';
import moment from 'moment';
import {BackButton} from '../../../assets/svgs/BackButton';
import LogoSmall from '../../../assets/svgs/logoSmall';
import {Delete} from '../../../assets/svgs/Delete';
import ActivityLoader from '../../../components/ActivityLoader';
import Input from '../../../components/Input';
import {Search} from '../../../assets/svgs/Search';
import Toast from 'react-native-toast-message';
import {Dropdown} from 'react-native-element-dropdown';
import RequestAPI from '../../../api/RequestAPI';

const SpamLeads = ({navigation}: any) => {
  const [openDelete, setOpenDelete] = useState(false);
  const [leadDetail, setLeadDetail] = useState([]);
  const dispatch = useDispatch();
  const {leadsData, mainCategories, userID, spamLeads} = useSelector(
    (state: any) => state,
  );
  const [refresh, setRefresh] = useState<boolean>(false);
  const [visible, setVisible] = useState<boolean>(false);
  const [data, setData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loader, setLoader] = useState<boolean>(false);

  const handleRefresh = () => {
    setRefresh(true);
    setTimeout(() => {
      setRefresh(false);
    }, 2000);
    getUserData();
  };

  useEffect(() => {
    getUserData();
    getServices();
  }, []);
  const getUserData = async () => {
    setRefresh(true);
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: ADMIN_API.SPAM_LIST,
        method: 'GET',
      });
      if (res.data) {
        console.log('HAS UserCustomers DATA', res.data);
        setData(res.data?.spam_leads);
        // setTimeout(() => {
        // }, 4000);
        setRefresh(false);
      }
    } catch (error) {
      console.log('ERRRR REGSITER FILTERS', error);
      setRefresh(false);
    }
  };

  const getServices = async () => {
    try {
      RequestAPI.makeRequest(API.GET_SERVICES, '', {}, (res: any) => {
        if (!res.error) {
          const newData: any = Object.entries(res.data).map(([key, value]) => ({
            label: value,
            value: value,
            key: key,
          }));
          console.log('DATA', res);
          console.log('DATA', ...newData);
          setCategories(newData);
        } else {
          console.log('DATA', res.error);
        }
      });
    } catch (error) {
      console.log('DATA', error);
    }
  };

  const Delete_Spam = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      let payload = new FormData();
      payload.append('admin_user_id', userID);
      payload.append('key', Config.REACT_APP_API_KEY);
      payload.append('lead_id', leadDetail?.lead_id);

      const res = await axios({
        url: ADMIN_API.DELETE_SPAM_LEAD,
        data: payload,
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log(res.data);
      if (res.data.message == 'Spam lead deleted Successfully') {
        setLoader(false);
        Toast.show({
          type: 'iPhone',
          text1: 'Lead succesvol verwijderd',
        });
        getUserData();
      } else {
        setLoader(false);
        Toast.show({
          type: 'iPhone',
          text1: 'Server reageert niet',
        });
      }
      setOpenDelete(false);
    } catch (error) {
      console.log('DATA EE', error);
      setLoader(false);
      Toast.show({
        type: 'iPhone',
        text1: 'Server reageert niet',
      });
    }
  };
  const SearchModal = () => {
    const [search, setSearch] = useState('');
    const [loader, setLoader] = useState(false);
    const [value, setValue] = useState('');
    const [category_id, setCategory_id] = useState('');
    const [isFocus, setIsFocus] = useState(false);

    const renderLabel = () => {
      if (value || isFocus) {
        return <Text style={styles.label}>Vakactiviteit(en)</Text>;
      }
      return null;
    };
    const searchLeads = async () => {
      setLoader(true);
      try {
        axios.defaults.params = {
          key: Config.REACT_APP_API_KEY,
          category_id: category_id || '',
          search_lead: search || '',
        };
        const res = await axios({
          url: ADMIN_API.SPAM_LIST,
          method: 'GET',
        });
        if (res.data) {
          console.log('HAS UserCustomers DATA', res.data);
          if (res.data?.spam_leads.length == 0) {
            setSearch('');
            setCategory_id('');
            setValue('');
            Toast.show({
              type: 'iPhone',
              text1: 'Geen leads beschikbaar',
            });
          } else {
            setSearch('');
            setCategory_id('');
            setValue('');
            setData(res.data?.spam_leads);
            setVisible(false);
          }
          // setTimeout(() => {
          // }, 4000);
          setLoader(false);
        }
      } catch (error) {
        console.log('ERRRR REGSITER FILTERS', error);
        setLoader(false);
      }
    };
    return (
      <>
        {loader ? (
          <ActivityLoader visible={loader} />
        ) : (
          <Modal visible={visible} transparent>
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
              }}>
              <View
                style={{
                  width: DIMENSIONS.SCREEN_WIDTH * 0.8,
                  // height: DIMENSIONS.SCREEN_HEIGHT / 4,
                  backgroundColor: COLORS.WHITE,
                  elevation: 5,
                  padding: 20,
                  borderRadius: 10,
                  borderColor: COLORS.LIGHT_GREY,
                }}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '60%',
                    alignSelf: 'flex-end',
                    marginBottom: 15,
                  }}>
                  <Text
                    style={{
                      fontSize: 18,
                      color: COLORS.BLACK,
                      fontWeight: 'bold',
                      lineHeight: 18,
                      textAlign: 'center',
                    }}>
                    Search
                  </Text>
                  <TouchableOpacity
                    onPress={() => {
                      setVisible(false);
                    }}>
                    <Text
                      style={{
                        fontSize: 20,
                        color: COLORS.SUBS_RED,
                        fontWeight: 'bold',
                        lineHeight: 18,
                        textAlign: 'center',
                      }}>
                      X
                    </Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.postCodeContainer}>
                  {renderLabel()}
                  <Dropdown
                    style={styles.dropdown}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    inputSearchStyle={styles.inputSearchStyle}
                    iconStyle={styles.iconStyle}
                    data={categories}
                    search
                    maxHeight={300}
                    labelField="label"
                    valueField="label"
                    placeholder={'Vakactiviteit(en)'}
                    keyboardAvoiding
                    searchPlaceholder="Zoeken..."
                    value={value}
                    onFocus={() => setIsFocus(true)}
                    onBlur={() => setIsFocus(false)}
                    onChange={(item: any) => {
                      setCategory_id(item.key);
                      setValue(item.label);
                    }}
                  />
                </View>
                <Input
                  IconLeft={null}
                  bgColor={COLORS.WHITE}
                  bR={5}
                  bW={1}
                  errors={null}
                  w="2/3"
                  autoFocus
                  bColor={COLORS.BORDER_COLOR}
                  text="Enter text"
                  touched={false}
                  placeholder="Enter Text Here(Minimum 3 letters)"
                  placeholderTextColor={COLORS.PLACEHOLDER}
                  value={search}
                  onChangeText={(text: any) => {
                    setSearch(text);
                  }}
                  style={{
                    color: COLORS.BLACK,
                    fontFamily: FONTS.ROBOTO_BLACK,
                    fontWeight: '500',
                  }}
                />
                <Button
                  bgColor={COLORS.DARK_BLUE}
                  onPress={searchLeads}
                  text={'Search'}
                  bR={30}
                  pV={12}
                  pH={15}
                  textColor={COLORS.WHITE}
                  w={DIMENSIONS.SCREEN_WIDTH * 0.35}
                />
              </View>
            </View>
          </Modal>
        )}
      </>
    );
  };

  const renderItem = ({item, index}: any) => {
    return (
      <TouchableOpacity
        onPress={() =>
          navigation.navigate('SpamLeadsTabs', {
            datas: item,
          })
        }
        key={index}
        style={{
          width: DIMENSIONS.SCREEN_WIDTH * 0.9,
          alignSelf: 'center',
          borderRadius: 10,
          borderWidth: 1,
          borderColor: '#CAC4D0',
          padding: 10,
          marginVertical: 10,
        }}>
        <View style={styles.row}>
          {/* <InvoiceIcon /> */}
          <Text style={styles.boldText}>NUMMER :</Text>
          <Text style={styles.boldText}>{index + 1}</Text>
        </View>
        <View style={styles.row}>
          {/* <Info /> */}
          <Text style={styles.boldText}>NAAM : </Text>
          <Text style={[styles.text, {textTransform: 'none'}]}>
            {item?.first_name + ' ' + item.last_name}
          </Text>
        </View>
        <View style={styles.row}>
          {/* <Info /> */}
          <Text style={styles.boldText}>E-MAIL : </Text>
          <Text style={[styles.text, {textTransform: 'none'}]}>
            {item?.email}
          </Text>
        </View>
        <View style={styles.row}>
          {/* <HomeCalender /> */}
          <Text style={styles.boldText}>DATUM VAN AANVRAAG :</Text>
          <Text style={styles.text}>
            {moment(item?.created_at.split('T')[0]).format('D MMMM YYYY')}
          </Text>
        </View>
        <View style={styles.row}>
          {/* <Info /> */}
          <Text style={styles.boldText}>TELEFOONNUMMER : </Text>
          <Text style={[styles.text, {textTransform: 'none'}]}>
            {item?.telephone}
          </Text>
        </View>
        <View style={styles.row}>
          {/* <Info /> */}
          <Text style={styles.boldText}>VAKACTIVITEIT : </Text>
          <Text style={[styles.text, {textTransform: 'none'}]}>
            {item?.category_name}
          </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '50%',
          }}>
          <Button
            bgColor={COLORS.WHITE}
            onPress={() =>
              navigation.navigate('SpamLeadsTabs', {
                screen: 'EditSpam',
                datas: item,
              })
            }
            Image={() => (
              <Image
                source={require('../../../assets/images/Icon(1).png')}
                style={{
                  marginRight: 5,
                  width: DIMENSIONS.SCREEN_WIDTH * 0.05,
                  height: DIMENSIONS.SCREEN_WIDTH * 0.05,
                }}
              />
            )}
            text="Bewerken"
            bR={5}
            bColor={'#79747E'}
            bW={1}
            pH={10}
            pV={5}
          />
          <View style={{marginHorizontal: 5}} />
          <Button
            bgColor={COLORS.WHITE}
            onPress={() => {
              setOpenDelete(true);
              setLeadDetail(item);
            }}
            Image={() => <Delete />}
            text="Annuleren"
            bR={5}
            bColor={'#79747E'}
            bW={1}
            pH={10}
            pV={5}
          />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <>
      <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
        <TouchableOpacity
          onPress={() => null}
          activeOpacity={1}
          onLongPress={() => {
            Linking.openURL('https://leads.vakmangids.com/');
          }}
          style={[
            styles.timeRowInner,
            // {transform: [{translateY: showAppLogo}]}
          ]}>
          <LogoSmall />
          <TouchableOpacity
            onPress={() => null}
            style={{
              width: DIMENSIONS.SCREEN_WIDTH * 0.3,
              alignItems: 'flex-end',
              justifyContent: 'center',
              paddingRight: 10,
            }}>
            {/* <HeaderQ /> */}
          </TouchableOpacity>
        </TouchableOpacity>
        <FlatList
          data={data}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refresh}
              colors={[COLORS.DARK_BLUE]}
              onRefresh={handleRefresh}
            />
          }
          ListEmptyComponent={
            <View
              style={{
                alignSelf: 'center',
                alignItems: 'center',
                justifyContent: 'space-around',
                width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                // flexDirection: 'row',
                // marginTop: DIMENSIONS.SCREEN_HEIGHT * 0.3,
                marginTop: -DIMENSIONS.SCREEN_HEIGHT * 0.25,
                height: DIMENSIONS.SCREEN_HEIGHT,
                // backgroundColor: 'red',
              }}>
              <Text style={{color: COLORS.BLACK, fontSize: 14}}>
                Geen gegevens beschikbaar
              </Text>
            </View>
          }
        />
        <SearchModal />
        <TouchableOpacity
          style={styles.filter}
          onPress={() => setVisible(true)}>
          <Search />
        </TouchableOpacity>
      </SafeAreaView>
      <DeleteRequest
        openDelete={openDelete}
        setOpenDelete={setOpenDelete}
        deletes={Delete_Spam}
      />
      <ActivityLoader visible={loader} />
    </>
  );
};

export default SpamLeads;

const styles = StyleSheet.create({
  row: {width: '100%', flexDirection: 'row', alignItems: 'center'},
  boldText: {
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.1,
    lineHeight: 24,
    marginHorizontal: 5,
    marginTop: 5,
    color: COLORS.BLACK,
  },
  text: {
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 12,
    fontWeight: '400',
    letterSpacing: 0.1,
    lineHeight: 24,
    margin: 5,
    color: COLORS.BLACK,
  },
  filter: {
    backgroundColor: '#2E67B1',
    borderRadius: 10,
    elevation: 10,
    shadowColor: COLORS.BLACK,
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    bottom: DIMENSIONS.SCREEN_HEIGHT * 0.02,
    right: DIMENSIONS.SCREEN_WIDTH * 0.03,
    flexDirection: 'row',
    position: 'absolute',
  },
  timeRowInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: 10,
    paddingVertical: 20,
    backgroundColor: COLORS.WHITE,
    elevation: 5,
  },
  postCodeContainer: {
    backgroundColor: 'white',
    paddingVertical: 10,
    width: DIMENSIONS.SCREEN_WIDTH * 0.72,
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
