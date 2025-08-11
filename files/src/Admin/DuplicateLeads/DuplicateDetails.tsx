import {
  FlatList,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import MultiSelect from '../../../components/MultiSelect';
import {useSelector} from 'react-redux';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import Header from '../../../components/Header';
import DuplicateService from '../../../components/DuplicateService';
import Button from '../../../components/Button';
import Toast from 'react-native-toast-message';
import {ADMIN_API} from '../../../api/api';
import axios from 'axios';
import Config from 'react-native-config';
import ActivityLoader from '../../../components/ActivityLoader';
import {PersonalDetails} from '../../../assets/svgs/PersonalDetails';
import {Message} from '../../../assets/svgs/Message';
import {Phone} from '../../../assets/svgs/Phone';
import {LocationPin} from '../../../assets/svgs/LocationPin';
import {MailBox} from '../../../assets/svgs/MailBox';
import {PageLink} from '../../../assets/svgs/PageLink';

const DuplicateDetails = ({navigation, route}: any) => {
  const {lead_id} = route.params;
  const {filters, userID, belgiumPostCodes, leadsData} = useSelector(
    (state: any) => state,
  );
  const [input, setInput] = useState('');
  const [originalData, setOriginalData] = useState<[]>([]);
  const [activeTabs, setActiveTabs] = useState<any>([]);
  const [dData, setDData] = useState([]);
  const [loader, setLoader] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [opened, setOpened] = useState(false);
  useEffect(() => {
    // Orientation.lockToLandscape();
    getLeads();
  }, []);

  const handleRefresh = () => {
    setRefresh(true);
    getLeads();
    setTimeout(() => {
      setRefresh(false);
    }, 2000);
  };

  const getLeads = async () => {
    setLoader(true);
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: ADMIN_API.VIEW_DUPLICATE_LEAD + '/' + lead_id,
        // url: API.GET_LEADS + '/' + '1467',
        method: 'GET',
      });
      if (res.data) {
        // setRefresh(false);
        console.log(
          'Particular D DATA LEADS',
          res.data?.duplicate_leads?.length,
          res.data?.original_lead,
        );
        setOriginalData(res.data?.original_lead);
        setDData(res.data?.duplicate_leads);
        setLoader(false);
      }
    } catch (error) {
      setLoader(false);
      console.log('ERRRR', error);
    }
  };

  const Action = async (data: any, type: string, replaceType: number) => {
    try {
      setLoader(true);
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      let payload = new FormData();
      payload.append('main_lead_id', data.main_lead_id);
      payload.append('key', Config.REACT_APP_API_KEY);
      type != 'Delete' && payload.append('description', input);

      type == 'Delete' && payload.append('admin_user_id', userID);

      type == 'Replace' && payload.append('lead_id', data.lead_id);

      type == 'Replace' && payload.append('org_lead_id', originalData?.lead_id);

      type == 'Replace' && payload.append('replace_type', replaceType);
      console.log('PAY', payload);
      const res = await axios({
        url:
          type == 'Keep'
            ? ADMIN_API.KEEP_DUPLICATE_LEAD
            : type == 'Delete'
            ? ADMIN_API.DELETE_DUPLICATE_LEAD
            : ADMIN_API.REPLACE_DUPLICATE_LEAD,
        data: payload,
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (res.data) {
        console.log(res.data);
        if (res.data.message == 'Lead Added Successfully') {
          // setLoader(false);
          Toast.show({
            type: 'iPhone',
            text1: 'Nieuwe lead is succesvol aangemaakt',
          });
          getLeads();
        } else if (res.data?.message == 'Lead Delete Successfully') {
          // setLoader(false);
          Toast.show({
            type: 'iPhone',
            text1: 'Lead succesvol verwijderd',
          });
          getLeads();
        } else if (res.data.message == 'Lead Replace Successfully') {
          setLoader(false);
          navigation.goBack();
          Toast.show({
            type: 'iPhone',
            text1: 'Lead is met succes vervangen door origineel Lead',
            props: {
              numberLines: 2,
            },
          });
        } else {
          setLoader(false);
          Toast.show({
            type: 'iPhone',
            text1: 'Server reageert niet',
          });
        }
      }
    } catch (error) {
      console.log('DATA EE', error);
      setLoader(false);
      Toast.show({
        type: 'iPhone',
        text1: 'Server reageert niet',
      });
    }
  };

  const renderItem: any = ({item, index}: any) => {
    // console.log(item)
    const isOpen = activeTabs.includes(item?.lead_id);

    const addCategories = (categoryID: string) => {
      setInput(item?.job_description);
      setActiveTabs((prevOpenCategories: any) => {
        if (prevOpenCategories.includes(categoryID)) {
          return prevOpenCategories.filter(
            (category: any) => category !== categoryID,
          );
        }
        return [...prevOpenCategories, categoryID];
      });
    };
    const segments = item?.lead_main_desc?.split(/<\/?b>/g) || [];
    // if (index > 2) return;
    const BoldText = ({children}: any) => (
      <Text style={{fontWeight: 'bold'}}>{children}</Text>
    );
    return (
      <View style={{marginBottom: 10}}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => {
            addCategories(item.lead_id);
            // setOpen(!open);
          }}>
          <View
            style={[
              styles.container,
              {
                borderBottomLeftRadius: isOpen ? 0 : 8,
                borderBottomRightRadius: isOpen ? 0 : 8,
              },
            ]}>
            <View>
              <Text
                style={[
                  styles.title,
                  {
                    color: isOpen ? COLORS.DARK_BLUE : COLORS.BLACK,
                    fontWeight: isOpen ? 'bold' : 'normal',
                  },
                ]}>
                {`Lead Copy ${index + 1}`}
              </Text>
              <Text
                style={{
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontSize: 12,
                  color: COLORS.INACTIVE,
                  fontStyle: 'italic',
                  marginTop: 5,
                }}>
                Klik hier voor actieknoppen.
              </Text>
            </View>
            {/* <TouchableOpacity
              //   onPress={() => handleSelectAll(subCategories, d)}
              // onPress={props.selectButton}
              style={{
                alignItems: 'flex-end',
                padding: 10,
                backgroundColor:
                  COLORS.LIGHT_BLUE,
                borderRadius: 10,
                borderColor: COLORS.INACTIVE,
                borderWidth: 0,
              }}> */}
            <View>
              <Text
                style={{
                  color: COLORS.INACTIVE,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontSize: 14,
                  fontWeight: 'bold',
                  lineHeight: 16,
                  textAlign: 'center',
                  textAlignVertical: 'center',
                }}>
                {item?.main_lead_id}
              </Text>
              {/* </TouchableOpacity> */}
              <Text
                style={{
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontSize: 12,
                  color: COLORS.INACTIVE,
                  marginTop: 5,
                  textAlign: 'center',
                }}>
                {item?.created_at}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
        {isOpen && (
          <View
            style={{
              borderRadius: 10,
              backgroundColor: COLORS.WHITE,
              //   borderWidth: 0.2,
              borderTopWidth: 0,
              borderTopLeftRadius: 0,
              borderTopRightRadius: 0,
              marginHorizontal: 25,
              paddingTop: 10,
              shadowOffset: {
                width: 0,
                height: 2,
              },
              elevation: 3,
              shadowOpacity: 0.2,
            }}>
            <View style={{height: 5}} />

            <Text style={styles.leadDetails}>
              {segments.map((text: any, index: number) => {
                if (index % 2 === 1) {
                  // Not a bold section, just return the text
                  return <BoldText key={index}>{text}</BoldText>;
                } else {
                  return text;
                  // Bold section, wrap in <BoldText>
                }
              })}
            </Text>
            <View
              style={{
                width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                marginVertical: 10,
                alignSelf: 'center',
              }}>
              <View
                style={{
                  alignItems: 'center',
                  alignSelf: 'center',
                  // height: 50,
                  flexDirection: 'row',
                  padding: 10,
                  marginHorizontal: 7,
                  backgroundColor: COLORS.LIGHT_BLUE,
                  borderColor: COLORS.BORDER_COLOR,
                  borderRadius: 5,
                  borderWidth: 1,
                }}>
                <View
                  style={{
                    marginHorizontal: 5,
                    width: DIMENSIONS.SCREEN_WIDTH * 0.75,
                    justifyContent: 'flex-end',
                    //   height: 40,
                    paddingTop: 5,
                    paddingBottom: 0,
                    // backgroundColor: COLORS.BLACK
                  }}>
                  <Text
                    style={{
                      fontSize: 12,
                      color: COLORS.LIGHT_GREY,
                      position: 'relative',
                      top: -25,
                      backgroundColor: COLORS.WHITE,
                      width: '50%',
                      paddingLeft: 10,
                      borderWidth: 1,
                      borderColor: COLORS.WHITE,
                      // textAlign: 'center',
                    }}>
                    Beschrijving opdracht:
                  </Text>
                  <TextInput
                    style={{
                      color: COLORS.BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontWeight: '500',
                      textAlignVertical: 'top',
                    }}
                    value={input}
                    onChangeText={setInput}
                    //   onBlur={handleBlur('problem')}
                    placeholder="Beschrijf hier uw vraag of probleem."
                    placeholderTextColor={COLORS.PLACEHOLDER}
                    multiline={true}
                    numberOfLines={10}
                  />
                </View>
              </View>
              {/* {errors.problem && touched.problem && (
      <Text
        style={{color: 'red', fontSize: 11, textAlign: 'center'}}>
        {errors.problem}
      </Text>
    )} */}
              <TouchableOpacity
                onPress={() => setOpened(!opened)}
                style={{
                  width: '90%',
                  alignSelf: 'center',
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: 20,
                  padding: 5,
                  borderRadius: 10,
                  borderColor: COLORS.INACTIVE,
                  borderWidth: 1,
                }}>
                {!opened ? (
                  <Text style={{color: COLORS.BLACK}}>Show Lead Details</Text>
                ) : (
                  <View
                    style={{
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingVertical: 5,
                    }}>
                    <TouchableOpacity
                      onPress={() => setOpened(!opened)}
                      activeOpacity={1}
                      style={{
                        flexDirection: 'row',
                        width: DIMENSIONS.SCREEN_WIDTH * 0.7,
                        alignSelf: 'center',
                        alignItems: 'center',
                        // justifyContent: 'center',
                        marginVertical: 5,
                      }}>
                      <View style={{alignSelf: 'flex-start'}}>
                        <PersonalDetails color={COLORS.INACTIVE} />
                      </View>
                      <Text style={styles.hiddenText}>
                        {item?.first_name + ' ' + item?.last_name}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => setOpened(!opened)}
                      activeOpacity={1}
                      style={{
                        flexDirection: 'row',
                        width: DIMENSIONS.SCREEN_WIDTH * 0.7,
                        alignSelf: 'center',
                        alignItems: 'center',
                        // justifyContent: 'center',
                        marginVertical: 5,
                      }}>
                      <View style={{alignSelf: 'flex-start'}}>
                        <Message />
                      </View>
                      <Text style={[styles.hiddenText, {marginLeft: 8}]}>
                        {item?.email}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => setOpened(!opened)}
                      activeOpacity={1}
                      style={{
                        flexDirection: 'row',
                        width: DIMENSIONS.SCREEN_WIDTH * 0.7,
                        alignSelf: 'center',
                        alignItems: 'center',
                        // justifyContent: 'center',
                        marginVertical: 5,
                      }}>
                      <View style={{alignSelf: 'flex-start'}}>
                        <Phone />
                      </View>
                      <Text style={styles.hiddenText}>{item?.telephone}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => setOpened(!opened)}
                      activeOpacity={1}
                      style={{
                        flexDirection: 'row',
                        width: DIMENSIONS.SCREEN_WIDTH * 0.7,
                        alignSelf: 'center',
                        alignItems: 'center',
                        // justifyContent: 'center',
                        marginVertical: 5,
                      }}>
                      <View style={{alignSelf: 'flex-start'}}>
                        <LocationPin />
                      </View>
                      <Text style={styles.hiddenText}>
                        {item?.house_number + ' ' + item?.location}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => setOpened(!opened)}
                      activeOpacity={1}
                      style={{
                        flexDirection: 'row',
                        width: DIMENSIONS.SCREEN_WIDTH * 0.7,
                        alignSelf: 'center',
                        alignItems: 'center',
                        // justifyContent: 'center',
                        marginVertical: 5,
                      }}>
                      <View style={{alignSelf: 'flex-start'}}>
                        <MailBox />
                      </View>
                      <Text style={styles.hiddenText}>{item?.city}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => setOpened(!opened)}
                      activeOpacity={1}
                      style={{
                        flexDirection: 'row',
                        width: DIMENSIONS.SCREEN_WIDTH * 0.7,
                        alignSelf: 'center',
                        alignItems: 'center',
                        // justifyContent: 'center',
                        marginVertical: 5,
                      }}>
                      <View style={{alignSelf: 'flex-start'}}>
                        <PageLink />
                      </View>
                      <Text style={styles.hiddenText}>{item?.page_url}</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </TouchableOpacity>
            </View>
            {[1, 2, 3, 4].map(index => (
              <View
                style={[styles.timeRow, {width: '100%', marginVertical: 5}]}>
                <Button
                  bgColor={
                    input.length <= 0 ? COLORS.INACTIVE : COLORS.DARK_BLUE
                  }
                  onPress={() => {
                    if (input.length <= 0) {
                      Toast.show({
                        type: 'iPhone',
                        text1: 'Voer Beschrijving in',
                      });
                    } else {
                      Action(
                        item,
                        index == 1 ? 'Keep' : index == 2 ? 'Delete' : 'Replace',
                        index == 1
                          ? -1
                          : index == 2
                          ? -1
                          : index == 3
                          ? 0
                          : index == 4
                          ? 1
                          : -1,
                      );
                    }
                  }}
                  text={
                    index == 1
                      ? 'Keep'
                      : index == 2
                      ? 'Delete'
                      : index == 3
                      ? 'Replace'
                      : 'Replace & Send'
                  }
                  bR={30}
                  pV={12}
                  pH={15}
                  textColor={COLORS.WHITE}
                  w={DIMENSIONS.SCREEN_WIDTH * 0.35}
                />
                <View style={[{width: '55%'}]}>
                  <Text
                    style={{
                      color: COLORS.LIGHT_BLACK,
                      fontFamily: FONTS.ROBOTO_BOLD,
                      fontSize: 12,
                      fontWeight: '500',
                    }}>
                    {index == 1
                      ? '(Keep it as a new Lead)'
                      : index == 2
                      ? '(Permanently Delete this Lead)'
                      : index == 3
                      ? '(It will Replace the Original Lead)'
                      : '(It will replace & send the updated lead to the registered / bulk users)'}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <Header showRightButton={false} headerName="Duplicates" />
      <ScrollView
        style={{marginTop: 20}}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refresh}
            colors={[COLORS.DARK_BLUE]}
            onRefresh={handleRefresh}
          />
        }>
        {originalData ? (
          <>
            <DuplicateService data={originalData} index={0} open={false} />
            <FlatList data={dData} renderItem={renderItem} />
          </>
        ) : (
          <Text style={{alignSelf: 'center', color: COLORS.BLACK}}>
            Geen leads beschikbaar
          </Text>
        )}
      </ScrollView>
      <ActivityLoader visible={loader} />
    </SafeAreaView>
  );
};

export default DuplicateDetails;

const styles = StyleSheet.create({
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  titleContainer: {
    // marginHorizontal: 5,
    borderRadius: 8,
    // borderWidth: 1,
    flexDirection: 'row',
    backgroundColor: `#fff`,
    justifyContent: 'space-between',
    // alignItems: 'center',
    paddingVertical: 10,
    marginVertical: 10,
    // height: 50
  },
  container: {
    paddingHorizontal: 20,
    marginHorizontal: 25,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.BORDER_COLOR2,
    flexDirection: 'row',
    backgroundColor: `#fff`,
    justifyContent: 'space-between',
    alignItems: 'center',
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // elevation: 5,
    // shadowOpacity: 0.5,
    // shadowRadius: 4.65,
    paddingVertical: 16,
    marginTop: 10,
    // height: 50
  },
  title: {
    fontFamily: FONTS.ROBOTO_MEDIUM,
    fontSize: 16,
    color: COLORS.BLACK,
    lineHeight: 20,
    width: '95%',
    // width: '55%',
  },
  leadDetails: {
    color: COLORS.INACTIVE,
    fontFamily: FONTS.ROBOTO_REGULAR,
    fontSize: 14,
    fontWeight: '300',
    // textAlign: 'left',
    marginHorizontal: 10,
    marginBottom: 10,
    lineHeight: 22,
  },
  hiddenText: {
    color: COLORS.BLACK,
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 14,
    lineHeight: 16,
    letterSpacing: 0.5,
    fontWeight: '600',
    marginLeft: 10,
    textAlign: 'left',
    width: '90%',
  },
});
