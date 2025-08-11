import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  FlatList,
  LogBox,
  RefreshControl,
  ToastAndroid,
  Dimensions,
  Linking,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import Header from '../../../components/Header';
import Input from '../../../components/Input';
import {Formik} from 'formik';
import * as yup from 'yup';
import MapView, {Circle, Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import Button from '../../../components/Button';
import HorizontalLine from '../../../components/HorizontalLine';
import Accordion from '../../../components/Accordian';
import {useDispatch, useSelector} from 'react-redux';
import axios from 'axios';
import Config from 'react-native-config';
import {API} from '../../../api/api';
import {
  setCurrentSubscription,
  setDowngradeSubscription,
  setFilters,
  setGoogleMapsKey,
  setLeadsData,
} from '../../../redux/actions';
import {PLATFORM_IOS} from '../../../constants/DIMENSIONS';
import {Dropdown} from 'react-native-element-dropdown';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import MultiSelect from '../../../components/MultiSelect';
import {PERMISSIONS, RESULTS, request} from 'react-native-permissions';
import {useFocusEffect} from '@react-navigation/native';
import RequestAPI from '../../../api/RequestAPI';

LogBox.ignoreLogs(['VirtualizedLists']);
interface coords {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}

interface SubCategory {
  id: number;
  name: string;
}

interface Filter {
  subcategories_list: SubCategory[];
}

interface Category {
  sub_category: string;
}

const ValidateSchema = yup.object().shape({
  radius: yup.string().required('Vul a.u.b. de straal in'),
  // postcode: yup.string().required('Vul a.u.b. de postcode in'),
});
const Filter = ({navigation}: any) => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [activitiesArray, setActivitiesArray] = useState<any>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [singleSelected, setSingleSelected] = useState<[]>([]);
  const [coords, setCoords] = useState<coords | null>(null);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [selectAll, setSelectAll] = useState<boolean>(false);
  const [value, setValue] = useState(null);
  const [locationP, setLocationP] = useState(false);
  const [isFocus, setIsFocus] = useState(false);
  const [postCodes, setPostCodes] = useState([]);
  const [postcode, setPostcode] = useState('');
  const [postcodeError, setPostcodeError] = useState('');
  const {filters, userID, belgiumPostCodes, country, googleMapsKey} =
    useSelector((state: any) => state);
  const [radius, setRadius] = useState(filters?.user_details?.radius | 0);
  const ScrollRef = useRef<FlatList>(null);
  const dispatch = useDispatch();
  const renderLabel = () => {
    return <Text style={styles.label}>Kies uw postcode</Text>;
  };
  const getGoogleMapsKeyAPI = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.GET_GOOGLE_MAPS_KEY,
        method: 'GET',
      });
      if (res.data) {
        dispatch(
          setGoogleMapsKey(PLATFORM_IOS ? res.data?.ios : res.data?.android),
        );
        setRefresh(false);
        handleSearch(
          filters?.user_details?.zip_code,
          parseInt(filters?.user_details?.radius) * 1000,
        );
      }
    } catch (error) {
      dispatch(setGoogleMapsKey(''));
      console.log('ERRRR GETTING', error);
      setRefresh(false);
    }
  };
  const getFilters = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.FILTERS + `?user_id=${userID}`,
        // url: API.FILTERS + '/' + userID,
        method: 'GET',
      });
      if (res) {
        // console.log('DATA Filters', res.data);
        dispatch(setFilters(res.data));
        setRadius(parseInt(res.data?.user_details?.radius));
        handleSearch(
          res.data?.user_details?.zip_code,
          // res.data?.user_details?.radius* 1000,
          parseInt(res.data?.user_details?.radius) * 1000,
        );
        setRefresh(false);
      }
    } catch (error) {
      console.log('ERRRR GETTING', error);
      setRefresh(false);
    }
  };
  const getLeads = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        // url: API.GET_LEADS  + '/' + userID,
        url: API.GET_LEADS + '/' + userID,
        method: 'GET',
      });
      if (res) {
        dispatch(setLeadsData(res.data?.leads));
        if (res.data?.current_subscription_plan != null) {
          dispatch(setCurrentSubscription(res.data?.current_subscription_plan));
        } else {
          dispatch(setCurrentSubscription([]));
        }
        if (res.data?.future_subscription_plan != null) {
          dispatch(
            setDowngradeSubscription(res.data?.future_subscription_plan),
          );
        } else {
          dispatch(setDowngradeSubscription([]));
        }
        console.log('DATA LEADS');
        getFilters();
      }
    } catch (error) {
      getFilters();
      console.log('ERRRR LEADS', error);
    }
  };
  const setRadiusandPoscode = async (values: any) => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
        // key:'63S5k2adGPj1x9FQX9bQgLPMWgJWxJTJ'
      };
      const res = await axios({
        url:
          API.FILTERS +
          `?user_id=${userID}&zip_code=${postcode}&radius=${values.radius}`,
        method: 'POST',
        data: {},
      });
      if (res) {
        // console.log('DATA Filters', res.data);
        // dispatch(setFilters(res.data));
        Toast.show({text1: 'Filters bijgewerkt', type: 'iPhone'});
        getLeads();
        getFilters();
      }
    } catch (error) {
      console.log('ERRRR', error);
    }
  };
  const setAllFilters = async () => {
    try {
      console.log('filters', selected);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      // &zip_code=0680&radius=5000&sub_category[]=13,45,88
      const res = await axios({
        url:
          API.FILTERS +
          `?user_id=${userID}&zip_code=${filters?.user_details?.zip_code}&radius=${filters?.user_details?.radius}&sub_category[]=${selected}`,
        method: 'POST',
      });
      if (res) {
        // console.log('DATA Filters', res.data);
        Toast.show({text1: 'Filters bijgewerkt', type: 'iPhone'});
        getLeads();
        // dispatch(setFilters(res.data));
        getFilters();
      }
    } catch (error) {
      console.log('ERRRR', error);
    }
  };
  useFocusEffect(
    useCallback(() => {
      locationPermission();
    }, []),
  );
  const handleRefresh = () => {
    setRefresh(true);
    // setTimeout(() => {
    //   setRefresh(false);
    // }, 2000);
    getFilters();
  };
  const locationPermission = () => {
    PLATFORM_IOS
      ? request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE).then(result => {
          if (result === RESULTS.GRANTED) {
            console.log('Location permission granted');
            setLocationP(true);
          } else {
            setLocationP(false);
            console.log('Location permission denied');
          }
        })
      : request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION).then(result => {
          if (result === RESULTS.GRANTED) {
            console.log('Location permission granted');
            setLocationP(true);
          } else {
            setLocationP(false);
            console.log('Location permission denied');
          }
        });
    getGoogleMapsKeyAPI();
  };
  useEffect(() => {
    getGoogleMapsKeyAPI();
    if (!filters) getFilters();
    else {
      let userSubs = filters?.user_details?.sub_categories.split(',');
      setActivitiesArray(userSubs?.map(Number));
      setSelected(userSubs?.map(Number));
      // console.log('userCategoreris', selected.length);
      googleMapsKey != '' &&
        handleSearch(
          filters?.user_details?.zip_code,
          parseInt(filters?.user_details?.radius) * 1000,
        );
    }
    const newData: any = Object.entries(belgiumPostCodes).map(
      ([key, value]) => ({
        label: value,
      }),
    );
    setPostcode(filters?.user_details?.zip_code);
    setPostCodes(newData);
  }, []);

  const setLocalAuthority = async (postcode: string) => {
    try {
      RequestAPI.getRequest(
        country == '1_bl' || country == null
          ? `${API.SELECT_BELGIUM_POSTCODE}?zipcode=${postcode}`
          : `${API.SELECT_NETHERLAND_POSTCODE}?nl_zipcode=${postcode}`,
        '',
        {},
        {},
        (res: any) => {
          if (!res.error) {
            if (res.data.message == 'Invalid Postcode') {
              setPostcodeError('Ongeldige postcode');
              // setLocal('');
              setPostcode('');
            } else {
              console.log('RESS', res.data);
              setPostcodeError('');
              setPostcode(postcode);
              // setLocal(res.data[0]);
            }
          } else {
            console.log('DATA', res.error);
            setPostcodeError('');
            // setLocal('');
            setPostcode('');
          }
        },
      );
    } catch (err) {
      console.log('ERR CITY', err);
    }
  };

  const handleSearch = async (postcode: string, radius: any) => {
    try {
      const response = await fetch(
        country == '1_bl' || country == null
          ? `https://maps.googleapis.com/maps/api/geocode/json?address=${postcode},+Belgium&key=${googleMapsKey}`
          : `https://maps.googleapis.com/maps/api/geocode/json?address=${postcode},+Netherlands&key=${googleMapsKey}`,
        // ? `https://maps.googleapis.com/maps/api/geocode/json?address=121001&key=AIzaSyDfZc2ud9lrHzmNRyKhLmY6Bpef7lYk8FE` //Faridabad
      );
      const data = await response.json();
      const {lat, lng} = data.results[0].geometry.location;
      console.log('DAA', data.results[0]);
      setCoords({
        latitude: lat,
        longitude: lng,
        latitudeDelta: calculateDelta(radius, lat),
        longitudeDelta: calculateDelta(radius, lat),
      });
      console.log('COORS',radius, coords);
    } catch (error) {
      console.error(error);
    }
  };
  const calculateDelta = (radius: number, latitude: number) => {
    const radiusInMeters = radius / 1.25;
    const distancePerPixel = radiusInMeters / Dimensions.get('window').width;
    const latDelta =
      distancePerPixel / (111.32 * Math.cos(latitude * (Math.PI / 180)));
    const lonDelta = distancePerPixel / 110.574;

    return Math.max(latDelta, lonDelta);
  };

  const ShowMap = () => {
    return (
      <View
        style={{
          // width: DIMENSIONS.SCREEN_WIDTH,
          height: DIMENSIONS.SCREEN_WIDTH * 0.8,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        {locationP ? (
          <MapView
            provider={PROVIDER_GOOGLE}
            style={[styles.map, StyleSheet.absoluteFill]}
            zoomControlEnabled={true}
            // maxZoomLevel={parseInt(values.radius)}
            region={coords}>
            {/* <Marker coordinate={coords} /> */}
            <Circle
              center={coords}
              // radius={5000}
              radius={radius * 1000}
              fillColor={'rgba(255, 0, 0, 0.2)'}
              strokeColor={'rgba(255, 0, 0, 0.5)'}
              strokeWidth={2}
            />
          </MapView>
        ) : (
          <View style={{justifyContent: 'center', alignItems: 'center'}}>
            <Image source={require('../../../assets/images/Map.png')} />
            <TouchableOpacity onPress={() => Linking.openSettings()}>
              <Text
                style={{
                  color: COLORS.INACTIVE,
                  fontSize: 14,
                  fontWeight: '600',
                  lineHeight: 24,
                  letterSpacing: 0.5,
                  textAlign: 'center',
                }}>
                Locatietoestemming Vereist
              </Text>
              <Text
                style={{
                  color: COLORS.INACTIVE,
                  fontSize: 14,
                  fontWeight: '400',
                  lineHeight: 24,
                  letterSpacing: 0.5,
                  textAlign: 'center',
                  marginBottom: 5,
                }}>
                Geef toestemming voor locatietoegang aan de Vakmangids-app om
                leads in de buurt te vinden.
              </Text>
              <Text
                style={{
                  color: COLORS.DARK_BLUE,
                  fontSize: 14,
                  fontWeight: '600',
                  lineHeight: 24,
                  letterSpacing: 0.5,
                  textAlign: 'center',
                }}>
                Open instellingen
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <Header
        showRightButton={true}
        headerName="Filters"
        onPress={() => navigation.navigate('FilterFAQ')}
      />
      <ScrollView
        style={{flex: 1, marginHorizontal: 10, marginTop: 15}}
        // pagingEnabled
        automaticallyAdjustsScrollIndicatorInsets
        refreshControl={
          <RefreshControl
            refreshing={refresh}
            colors={[COLORS.DARK_BLUE]}
            onRefresh={handleRefresh}
          />
        }
        showsVerticalScrollIndicator={false}>
        <View>
          <Text style={styles.bigText}>Werkgebied kiezen</Text>
          <Formik
            initialValues={{
              radius: filters?.user_details?.radius.toString(),
              // postcode: filters?.user_details?.zip_code,
            }}
            validationSchema={ValidateSchema}
            onSubmit={values => {
              console.log('VALUES', values);
              setRadiusandPoscode(values);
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
                <>
                  {country == '1_bl' || country == null ? (
                    <Input
                      IconLeft={null}
                      bgColor={COLORS.WHITE}
                      IconRight={null}
                      bR={5}
                      bW={1}
                      w="full"
                      textWidth={'50%'}
                      bColor={COLORS.BORDER_COLOR}
                      text="Vul je postcode in"
                      mV={10}
                      value={postcode}
                      onChangeText={(text: any) => {
                        setPostcodeError('');
                        setPostcode(text);
                        if (text.length == 4) {
                          setLocalAuthority(text);
                          // setFieldValue('postCode', text);
                        }
                      }}
                      maxLength={country == '1_bl' || country == null ? 4 : 6}
                      textContentType="postalCode"
                      autoCapitalize="characters"
                      // onBlur={handleBlur('postCode')}
                      placeholder="Kies uw postcode"
                      placeholderTextColor={COLORS.PLACEHOLDER}
                      errors={undefined}
                      touched={postcode.length <= 0 ? true : false}
                      style={{
                        color: COLORS.BLACK,
                        fontFamily: FONTS.ROBOTO_BOLD,
                        fontWeight: '500',
                      }}
                    />
                  ) : (
                    <Input
                      IconLeft={null}
                      bgColor={COLORS.WHITE}
                      IconRight={null}
                      bR={5}
                      bW={1}
                      w="full"
                      textWidth={'50%'}
                      bColor={COLORS.BORDER_COLOR}
                      text="Vul je postcode in"
                      mV={10}
                      value={postcode}
                      onChangeText={(text: any) => {
                        setPostcodeError('');
                        setPostcode(text);
                        if (text.length == 6) {
                          setLocalAuthority(text);
                          // setFieldValue('postCode', text);
                        }
                      }}
                      textContentType="postalCode"
                      autoCapitalize="characters"
                      // onBlur={handleBlur('postCode')}
                      placeholder="Kies uw postcode"
                      placeholderTextColor={COLORS.PLACEHOLDER}
                      errors={undefined}
                      touched={postcode.length <= 0 ? true : false}
                      style={{
                        color: COLORS.BLACK,
                        fontFamily: FONTS.ROBOTO_BOLD,
                        fontWeight: '500',
                      }}
                    />
                  )}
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
                  <Input
                    IconLeft={null}
                    bgColor={COLORS.WHITE}
                    IconRight={null}
                    bR={5}
                    bW={1}
                    bColor={COLORS.BORDER_COLOR}
                    text="Straal van werkgebied (km invullen)"
                    mV={10}
                    textWidth={'100%'}
                    value={values.radius}
                    onChangeText={handleChange('radius')}
                    onBlur={handleBlur('radius')}
                    placeholder="Vul hier uw bedrijfsnaam in"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    errors={errors.radius}
                    touched={touched.radius}
                    keyboardType="numeric"
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                    }}
                  />
                  {coords && <ShowMap />}
                  <Button
                    bColor={dirty ? COLORS.DARK_BLUE : COLORS.WHITE}
                    bgColor={dirty ? COLORS.WHITE : COLORS.DARK_BLUE}
                    textColor={dirty ? COLORS.DARK_BLUE : COLORS.WHITE}
                    onPress={() => handleSubmit()}
                    // disabled={filters?.user_details?.radius == values.radius}
                    bW={1}
                    text={'Opslagen'}
                    textSize={15}
                    w={DIMENSIONS.SCREEN_WIDTH * 0.3}
                    alignSelf={'flex-start'}
                    bR={30}
                    pH={1}
                    pV={10}
                    mV={20}
                  />
                </>
              );
            }}
          </Formik>
        </View>

        <HorizontalLine mV={10} width={DIMENSIONS.SCREEN_WIDTH * 0.9} />
        <Text style={[styles.bigText, {fontWeight: 'bold'}]}>
          Vakactiviteit(en) kiezen
        </Text>
        <Text
          style={[
            styles.bigText,
            {
              fontSize: 14,
              fontWeight: '700',
              color: COLORS.INACTIVE,
              marginBottom: 0,
            },
          ]}>
          Vakactiviteit
        </Text>
        <Text
          style={[
            styles.bigText,
            {fontSize: 14, fontWeight: '400', color: COLORS.INACTIVE},
          ]}>
          Bepaalde vakactiviteiten kunnen terugkomen in verschillende
          categoriën. Daarom kan het zijn dat u meerdere vinkjes ziet staan
          verspreid over meerdere categoriën. U krijgt uiteraard enkel aanvragen
          te zien van de categoriën die aangevinkt zijn.
        </Text>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignSelf: 'center',
            marginTop: 10,
          }}>
          <Text
            style={{
              color: COLORS.BLACK,
              fontFamily: FONTS.ROBOTO_BOLD,
              fontSize: 14,
            }}>
            {selected.length + ' Categorieën geselecteerd'}
          </Text>
        </View>
        {filters && filters?.categories && (
          <MultiSelect
            data={filters.categories}
            filters={filters}
            ActivityArray={activitiesArray}
            setSelected={setSelected}
            selected={selected}
          />
        )}
      </ScrollView>
      <TouchableOpacity style={styles.filter} onPress={() => setAllFilters()}>
        <Image
          source={require('../../../assets/images/WhiteTick.png')}
          style={{
            width: DIMENSIONS.SCREEN_WIDTH * 0.05,
            height: DIMENSIONS.SCREEN_WIDTH * 0.05,
          }}
          resizeMode="contain"
        />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Filter;

const styles = StyleSheet.create({
  map: {
    // flex: 1,
    width: '100%',
    height: '100%',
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
    position: 'absolute',
    bottom: PLATFORM_IOS ? 100 : 50,
    right: 30,
  },
  bigText: {
    color: COLORS.BLACK,
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
    letterSpacing: 0.5,
    marginBottom: 10,
    marginLeft: 10,
  },
  postCodeContainer: {
    backgroundColor: 'white',
    paddingVertical: 10,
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
});
