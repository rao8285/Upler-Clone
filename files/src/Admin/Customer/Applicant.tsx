import {
  FlatList,
  Animated,
  Image,
  Modal,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import Config from 'react-native-config';
import axios from 'axios';
import {ADMIN_API} from '../../../api/api';
import {Search} from '../../../assets/svgs/Search';
import ActivityLoaderSVG from '../../../assets/svgs/ActivityLoaderSVG';
import moment from 'moment';

const User = ({navigation, route}: any) => {
  const [visible, setVisible] = useState(false);
  const flatListRef = useRef(null);
  const [firstIndexx, setFirstIndexx] = useState(-1);
  const [currentIndexx, setCurrentIndexx] = useState(-1);
  const [refresh, setRefresh] = useState(false);
  const [data, setData] = useState([]);
  const [indexArrays, setIndexArrays] = useState<[]>([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(false);
  const [titleData, setTitleData] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [width, setWidth] = useState(50);
  const [activeTabs, setActiveTabs] = useState<[]>([]);
  let keyLengthsArray: any = [];

  const handleRefresh = () => {
    setKeyword('');
    getUserData();
  };

  useEffect(() => {
    getUserData();
  }, []);
  const getUserData = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
        page: page,
      };
      const res = await axios({
        url: ADMIN_API.APPLICANT_USER_LIST,
        method: 'GET',
      });
      if (res.data) {
        setData([...data, ...res.data?.applicant_users]);
        setPage(page + 1);
        page + 1 >= 1 && res.data?.length == 0 && setLastPage(true);
        // console.log(page,'HAS UserCustomers DATA', data,moment().format('hh:mm:ssss'));
        setRefresh(false);
      }
    } catch (error) {
      console.log('ERRRR REGSITER FILTERS', error);
      setRefresh(false);
    }
  };
  const SearchModal = () => {
    const [search, setSearch] = useState('');
    const [result, setResult] = useState([]);
    const [indexArray, setIndexArray] = useState<[]>([]);

    const scrollToResult = () => {
      console.log(indexArray);
      setFirstIndexx(indexArray[0]);
      setIndexArrays(indexArray);
      setCurrentIndexx(indexArray[0]);
      if (result.length > 0 && flatListRef.current) {
        flatListRef.current.scrollToIndex({
          animated: true,
          index: indexArray[0],
          //   offset: indexArray[0],
        });
        setVisible(false);
      }
    };
    return (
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
              height: DIMENSIONS.SCREEN_WIDTH / 2,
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
                marginBottom: 20,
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
                  setResult([]);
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
            {/* <Dropdown  /> */}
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
                let temp: any = [];
                if (text.length >= 3) {
                  const filteredData = data.filter((item: any, index: number) =>
                    // Check if any key's value includes the search term
                    Object.values(item).some((value: any) => {
                      if (
                        value
                          .toString()
                          .toLowerCase()
                          .includes(search.toLowerCase())
                      ) {
                        // console.log(index);
                        temp.push(index);
                        return value;
                      }
                    }),
                  );
                  setResult(filteredData);
                }
                setSearch(text);
                setIndexArray(temp);
                // if (flatListRef.current) {
                //   flatListRef.current.scrollTo({animated: true, offset: i});
                // }
              }}
              style={{
                color: COLORS.BLACK,
                fontFamily: FONTS.ROBOTO_BLACK,
                fontWeight: '500',
              }}
            />
            <Text
              style={{fontSize: 14, color: COLORS.BLACK, marginVertical: 0}}>
              {result.length <= 0
                ? search.length >= 3
                  ? 'No Result Found'
                  : ''
                : `Total : ${result.length}`}
            </Text>
            <Button
              bgColor={
                result.length <= 0 && search.length >= 3
                  ? COLORS.SUBS_RED
                  : COLORS.DARK_BLUE
              }
              onPress={() =>
                result.length <= 0 && search.length >= 3
                  ? setVisible(false)
                  : scrollToResult()
              }
              text={
                result.length <= 0 && search.length >= 3 ? 'Close' : 'Search'
              }
              bR={30}
              pV={12}
              pH={15}
              textColor={COLORS.WHITE}
              w={DIMENSIONS.SCREEN_WIDTH * 0.35}
            />
          </View>
        </View>
      </Modal>
    );
  };
  const renderItem = ({item, index}: any) => {
    const segments = item?.lead_lead_main_desc?.split(/<\/?b>/g) || [];
    const isOpen = activeTabs.includes(index);
    // console.log('item',item.id,item.first_name);
    // if(item?.first_name != 'Shubham') return
    return (
      <View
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
          <Text style={styles.boldText}>NUMMER :</Text>
          <Text style={styles.boldText}>{index + 1}</Text>
        </View>
        <View style={styles.row}>
          {/* <HomeCalender /> */}
          <Text style={styles.boldText}>NAAM :</Text>
          <Text style={styles.text}>
            {item.first_name + ' ' + item.last_name}
          </Text>
        </View>
        <View style={styles.row}>
          {/* <HomeCalender /> */}
          <Text style={styles.boldText}>E-MAIL :</Text>
          <Text style={styles.text}>{item.email}</Text>
        </View>
        <View style={styles.row}>
          {/* <HomeCalender /> */}
          <Text style={[styles.boldText, {textTransform: 'uppercase'}]}>
            TELEFOONNUMMER :
          </Text>
          <Text style={styles.text}>{item?.phone}</Text>
        </View>
      </View>
    );
  };
  return (
    <>
      <View style={{flex: 1, backgroundColor: 'white'}}>
        <FlatList
          style={{margin: 10, flex: 1, overflow: 'hidden'}}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item: any) => item.id?.toString()}
          ref={flatListRef}
          refreshControl={
            <RefreshControl
              refreshing={refresh}
              colors={[COLORS.DARK_BLUE]}
              onRefresh={handleRefresh}
            />
          }
          data={data}
          renderItem={renderItem}
          getItemLayout={(data, index) => ({
            length: 50,
            offset: 50 * index,
            index,
          })}
          onEndReached={getUserData}
          overScrollMode="always"
          scrollToOverflowEnabled
          onEndReachedThreshold={2}
          ListFooterComponent={
            <View>
              {keyword == '' ? (
                <View
                  style={{
                    height: DIMENSIONS.SCREEN_HEIGHT / 4,
                    // justifyContent: 'center',
                    alignItems: 'flex-start',
                    backgroundColor: COLORS.WHITE,
                    marginHorizontal: DIMENSIONS.SCREEN_WIDTH / 3,
                  }}>
                  {!lastPage ? (
                    <ActivityLoaderSVG />
                  ) : (
                    <Text
                      style={{
                        marginTop: 10,
                        fontFamily: FONTS.ROBOTO_BOLD,
                        fontSize: 14,
                        fontWeight: '400',
                        lineHeight: 24,
                        letterSpacing: 0.5,
                        color: COLORS.BLACK,
                        textAlign: 'center',
                      }}>
                      {lastPage}
                    </Text>
                  )}
                </View>
              ) : null}
            </View>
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
              <ActivityLoaderSVG text="Data ophalen" />
            </View>
          }
        />
      </View>
      <TouchableOpacity style={styles.filter} onPress={() => setVisible(true)}>
        <Search />
      </TouchableOpacity>
      {firstIndexx != -1 && currentIndexx != indexArrays[0] && (
        <TouchableOpacity
          style={[styles.filter2, {bottom: 180, backgroundColor: '#2E67B1'}]}
          onPress={() => {
            indexArrays.map((item: any, index: number) => {
              if (flatListRef.current && item == currentIndexx) {
                setCurrentIndexx(indexArrays[index - 1]);
                flatListRef.current.scrollToIndex({
                  animated: true,
                  index: index - 1,
                  //   offset: indexArray[0],
                });
              }
            });
          }}>
          <Animated.Text
            style={{
              color: COLORS.WHITE,
              fontSize: 20,
              fontWeight: 'bold',
              transform: [{rotate: '90deg'}],
            }}>
            {'<'}
          </Animated.Text>
        </TouchableOpacity>
      )}
      {firstIndexx != -1 &&
        currentIndexx != indexArrays[indexArrays.length - 1] && (
          <TouchableOpacity
            style={[styles.filter2, {bottom: 120, backgroundColor: '#2E67B1'}]}
            onPress={() => {
              indexArrays.map((item: any, index: number) => {
                if (flatListRef.current && item == currentIndexx) {
                  setCurrentIndexx(indexArrays[index + 1]);
                  flatListRef.current.scrollToIndex({
                    animated: true,
                    index: index + 1,
                    //   offset: indexArray[0],
                  });
                }
              });
            }}>
            <Animated.Text
              style={{
                color: COLORS.WHITE,
                fontSize: 20,
                fontWeight: 'bold',
                transform: [{rotate: '90deg'}],
              }}>
              {'>'}
            </Animated.Text>
          </TouchableOpacity>
        )}
      {keyword != '' && (
        <TouchableOpacity
          style={styles.filter2}
          onPress={async () => {
            console.log(keyword);
            try {
              setData([]);
              setRefresh(true);
              axios.defaults.params = {
                key: Config.REACT_APP_API_KEY,
              };
              const res = await axios({
                url: ADMIN_API.REGISTER_USER_LIST,
                method: 'GET',
              });
              if (res.data) {
                setData(res.data?.register_users);
                setPage(1);
                setLastPage(false);
                console.log('HAS UserCustomers DATA', data);
                setRefresh(false);
                setKeyword('');
              }
            } catch (error) {
              console.log('ERRRR REGSITER FILTERS', error);
              setRefresh(false);
            }
          }}>
          <Text style={{color: COLORS.WHITE, fontSize: 20, fontWeight: 'bold'}}>
            X
          </Text>
        </TouchableOpacity>
      )}
      {visible && <SearchModal />}
    </>
  );
};

export default User;

const styles = StyleSheet.create({
  headerText: {
    color: COLORS.BLACK,
    fontSize: 14,
    padding: 10,
    textAlign: 'center',
    borderWidth: 0.7,
    borderColor: COLORS.INACTIVE,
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
    bottom: DIMENSIONS.SCREEN_HEIGHT * 0.02,
    right: DIMENSIONS.SCREEN_WIDTH * 0.03,
  },
  filter2: {
    backgroundColor: COLORS.SUBS_RED,
    borderRadius: 10,
    elevation: 10,
    shadowColor: COLORS.BLACK,
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: 50,
    left: 30,
  },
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
    marginTop: 5,
    color: COLORS.BLACK,
  },
});