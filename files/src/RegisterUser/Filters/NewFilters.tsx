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
import Map from './Map';
import filterAPIs from './filterAPIs';

LogBox.ignoreLogs(['VirtualizedLists']);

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

const NewFilters = ({navigation}: any) => {
  const filters = useSelector((state: any) => state.filters);
  const [refresh, setRefresh] = useState<boolean>(false);

  const country = useSelector((state: any) => state.country);
  const [postcode, setPostcode] = useState(filters?.user_details?.zip_code);
  const [radius, setRadius] = useState(filters?.user_details?.radius);
  const [postcodeError, setPostcodeError] = useState('');
  const {getFilters, setAllFilters, setLocalAuthority} = filterAPIs({
    setRefresh: setRefresh,
    setPostcode: setPostcode,
    setRadius: setRadius,
    setPostcodeError: setPostcodeError,
  });

  const [activitiesArray, setActivitiesArray] = useState<any>([]);
  const [selected, setSelected] = useState<number[]>([]);

  useEffect(() => {
    if (!filters) getFilters();
    else {
      let userSubs = filters?.user_details?.sub_categories.split(',');
      setActivitiesArray(userSubs?.map(Number));
      setSelected(userSubs?.map(Number));
    }
  }, []);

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
            onRefresh={getFilters}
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
              setAllFilters(postcode, values.radius);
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
                      keyboardType={
                        country == '1_bl' || country == null
                          ? 'numeric'
                          : 'default'
                      }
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
                  {/* <Map
                    pincode={parseInt(postcode) ?? 0}
                    radius={radius * 100}
                  /> */}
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
      <TouchableOpacity
        style={styles.filter}
        onPress={() => setAllFilters(postcode, radius, selected)}>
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

export default NewFilters;

const styles = StyleSheet.create({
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
    bottom: PLATFORM_IOS ? 50 : 50,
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
});
