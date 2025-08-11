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
import React, { useEffect, useRef, useState } from 'react';
import { COLORS, DIMENSIONS, FONTS } from '../../../constants';
import Input from '../../../components/Input';
import { Dropdown } from 'react-native-element-dropdown';
import Button from '../../../components/Button';
import Config from 'react-native-config';
import axios from 'axios';
import { ADMIN_API } from '../../../api/api';
import { Search } from '../../../assets/svgs/Search';
import ActivityLoaderSVG from '../../../assets/svgs/ActivityLoaderSVG';
import { DataTable } from 'react-native-paper';
import moment from 'moment';

const User = ({ navigation, route }: any) => {
  const [visible, setVisible] = useState(false);
  const flatListRef = useRef(null);
  const [firstIndexx, setFirstIndexx] = useState(-1);
  const [currentIndexx, setCurrentIndexx] = useState(-1);
  const [refresh, setRefresh] = useState(false);
  const [data, setData] = useState([]);
  const [titleData, setTitleData] = useState([]);
  const [indexArrays, setIndexArrays] = useState<[]>([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [width, setWidth] = useState(50);
  const [activeTabs, setActiveTabs] = useState<[]>([]);
  let keyLengthsArray: any = [];

  useEffect(() => {
    getUserData();
  }, []);

  useEffect(() => {
    resetAndFetch(); // initial fetch
  }, []);

  const resetAndFetch = () => {
    setPage(1);
    setLastPage(false);
    setData([]);
    getUserData(1, keyword); // force keyword if needed
  };
  const handleRefresh = () => {
    setKeyword('');
    resetAndFetch();
  };

  // const getUserData = async () => {
  //   try {
  //     console.log(
  //       ADMIN_API.REGISTER_USER_LIST,
  //       keyword,
  //       'keyword',
  //       moment().format('hh:mm:ssss'),
  //     );
  //     setRefresh(true);
  //     axios.defaults.params = {
  //       key: Config.REACT_APP_API_KEY,
  //       page: page,
  //       search: keyword,
  //     };
  //     const res = await axios({
  //       url: ADMIN_API.REGISTER_USER_LIST,
  //       method: 'GET',
  //     });
  //     if (res.data) {
  //       keyword == ''
  //         ? setData([...data, ...res.data?.register_users])
  //         : setData(res.data?.register_users);
  //       setPage(page + 1);
  //       page + 1 >= 1 &&
  //         res.data?.register_users?.length == 0 &&
  //         setLastPage(true);
  //       // console.log('HAS UserCustomers DATA', data);
  //       // console.log('keyword', moment().format('hh:mm:ssss'));
  //       setRefresh(false);
  //     }
  //   } catch (error) {
  //     console.log('ERRRR REGSITER FILTERS', error);
  //     setRefresh(false);
  //   }
  // };
  const getUserData = async (customPage = page, customKeyword = keyword) => {
    if (lastPage && customPage !== 1) return;

    try {
      setRefresh(true);
      const params = {
        key: Config.REACT_APP_API_KEY,
        page: customPage,
      };

      if (customKeyword) {
        params.search = customKeyword;
      }

      const res = await axios.get(ADMIN_API.REGISTER_USER_LIST, { params });

      const users = res.data?.register_users || [];

      setData(prev =>
        customPage === 1 || customKeyword !== '' ? users : [...prev, ...users],
      );

      if (users.length === 0 || users.length < 10) {
        setLastPage(true);
      }

      if (customPage === 1) {
        setPage(2); // next page
      } else {
        setPage(prev => prev + 1);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setRefresh(false);
    }
  };
  const SearchModal = () => {
    const [search, setSearch] = useState('');

    const getSearchData = async () => {
      try {
        // setRefresh(true);
        axios.defaults.params = {
          key: Config.REACT_APP_API_KEY,
          search: search,
        };
        const res = await axios({
          url: ADMIN_API.REGISTER_USER_LIST,
          method: 'GET',
        });
        if (res.data) {
          setData(res.data?.register_users);
          console.log(
            'HAS UserCustomers SEARCH DATA',
            res.data?.register_users,
          );
          setKeyword(search);
          // setRefresh(false);
          setVisible(false);
        }
      } catch (error) {
        console.log('ERRRR REGSITER FILTERS', error);
        // setRefresh(false);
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
          }}
        >
          <View
            style={{
              width: DIMENSIONS.SCREEN_WIDTH * 0.8,
              height: DIMENSIONS.SCREEN_WIDTH / 2,
              backgroundColor: COLORS.WHITE,
              elevation: 5,
              padding: 20,
              borderRadius: 10,
              borderColor: COLORS.LIGHT_GREY,
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '60%',
                alignSelf: 'flex-end',
                marginBottom: 15,
              }}
            >
              <Text
                style={{
                  fontSize: 18,
                  color: COLORS.BLACK,
                  fontWeight: 'bold',
                  lineHeight: 18,
                  textAlign: 'center',
                }}
              >
                Search
              </Text>
              <TouchableOpacity
                onPress={() => {
                  setVisible(false);
                }}
              >
                <Text
                  style={{
                    fontSize: 20,
                    color: COLORS.SUBS_RED,
                    fontWeight: 'bold',
                    lineHeight: 18,
                    textAlign: 'center',
                  }}
                >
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
              placeholder="Enter Text Here"
              placeholderTextColor={COLORS.PLACEHOLDER}
              value={search}
              onChangeText={(text: any) => setSearch(text)}
              style={{
                color: COLORS.BLACK,
                fontFamily: FONTS.ROBOTO_BLACK,
                fontWeight: '500',
              }}
            />
            <Button
              bgColor={COLORS.DARK_BLUE}
              onPress={getSearchData}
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
    );
  };
  const addCategories = (categoryID: string) => {
    setActiveTabs((prevOpenCategories: any) => {
      if (prevOpenCategories.includes(categoryID)) {
        return prevOpenCategories.filter(
          (category: any) => category !== categoryID,
        );
      }
      return [...prevOpenCategories, categoryID];
    });
  };
  const renderItem = ({ item, index }: any) => {
    const segments = item?.lead_lead_main_desc?.split(/<\/?b>/g) || [];
    const isOpen = activeTabs.includes(index);
    // console.log('item', index == 0 && item);
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => {
          addCategories(index);
        }}
        key={index}
        style={{
          width: DIMENSIONS.SCREEN_WIDTH * 0.9,
          alignSelf: 'center',
          borderRadius: 10,
          borderWidth: 1,
          borderColor: '#CAC4D0',
          padding: 10,
          marginVertical: 10,
        }}
      >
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
        <View
          style={[
            styles.row,
            {
              alignItems:
                item.business_name?.length > 60 ? 'flex-start' : 'center',
            },
          ]}
        >
          {/* <HomeCalender /> */}
          <Text style={styles.boldText}>BEDRIJFSNAAM :</Text>
          <Text style={[styles.text, { width: '70%' }]}>
            {item.business_name}
          </Text>
        </View>
        {isOpen ? (
          <>
            <View style={styles.row}>
              {/* <InvoiceIcon /> */}
              <Text style={styles.boldText}>GEMEENTE :</Text>
              <Text style={styles.text}>{item.city}</Text>
            </View>
            <View style={styles.row}>
              {/* <HomeCalender /> */}
              <Text style={[styles.boldText, { textTransform: 'uppercase' }]}>
                TELEFOONNUMMER :
              </Text>
              <Text style={styles.text}>{item?.phone}</Text>
            </View>
            <View style={styles.row}>
              {/* <HomeCalender /> */}
              <Text
                style={[
                  styles.boldText,
                  { textTransform: 'uppercase', alignSelf: 'flex-start' },
                ]}
              >
                CREDITS :
              </Text>
              <Text
                style={[
                  styles.text,
                  { width: '40%', lineHeight: 20, marginTop: 5 },
                ]}
              >
                {item.amount}
              </Text>
            </View>
            <View style={{ height: 10 }} />
          </>
        ) : (
          <View style={styles.row}>
            <Text style={styles.text}></Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };
  return (
    <>
      <View style={{ flex: 1, backgroundColor: 'white' }}>
        {/* <ScrollView
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refresh}
              colors={[COLORS.DARK_BLUE]}
              onRefresh={handleRefresh}
            />
          }
          horizontal>
          <DataTable>
            <DataTable.Header>
              {titleData.map((item: any, index: number) => {
                // console.log(item)
                return (
                  <DataTable.Title
                    key={index}>
                    {item}
                  </DataTable.Title>
                  // <Text>{item?.replace('_'," ")}</Text>
                );
              })}
            </DataTable.Header>
            <FlatList
              style={{flex: 1, overflow: 'hidden'}}
              showsHorizontalScrollIndicator={false}
              showsVerticalScrollIndicator={false}
              keyExtractor={(item: any) => item.id}
              ref={flatListRef}
              data={data}
              renderItem={({item, index}: any) => (
                <DataTable.Row key={index}>
                  {Object.values(item).map((val: any, i) => {
                    return (
                      <DataTable.Cell
                        numeric
                        style={{
                          borderRightWidth: 1,
                          flex: 1,
                        }}
                        textStyle={{textAlign: 'center'}}
                        key={i}>
                        {val}
                      </DataTable.Cell>
                    );
                  })}
                </DataTable.Row>
              )}
            />
          </DataTable>
        </ScrollView> */}
        {/* <FlatList
          style={{ margin: 10, flex: 1, overflow: 'hidden' }}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item: any) => item.id}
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
                  }}
                >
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
                      }}
                    >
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
              }}
            >
              <ActivityLoaderSVG text="Data ophalen" />
            </View>
          }
        /> */}
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={(item: any) => item.id.toString()}
          ref={flatListRef}
          refreshControl={
            <RefreshControl
              refreshing={refresh}
              onRefresh={handleRefresh}
              colors={[COLORS.DARK_BLUE]}
            />
          }
          onEndReached={() => {
            if (!refresh && !lastPage && keyword === '') {
              getUserData(); // use default page and keyword
            }
          }}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            !lastPage && keyword === '' ? (
              <View >
                <ActivityLoaderSVG  text="Data ophalen" />
              </View>
            ) : null
          }
        />
      </View>
      <TouchableOpacity style={styles.filter} onPress={() => setVisible(true)}>
        <Search />
      </TouchableOpacity>
      {firstIndexx != -1 && currentIndexx != indexArrays[0] && (
        <TouchableOpacity
          style={[styles.filter2, { bottom: 180, backgroundColor: '#2E67B1' }]}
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
          }}
        >
          <Animated.Text
            style={{
              color: COLORS.WHITE,
              fontSize: 20,
              fontWeight: 'bold',
              transform: [{ rotate: '90deg' }],
            }}
          >
            {'<'}
          </Animated.Text>
        </TouchableOpacity>
      )}
      {firstIndexx != -1 &&
        currentIndexx != indexArrays[indexArrays.length - 1] && (
          <TouchableOpacity
            style={[
              styles.filter2,
              { bottom: 120, backgroundColor: '#2E67B1' },
            ]}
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
            }}
          >
            <Animated.Text
              style={{
                color: COLORS.WHITE,
                fontSize: 20,
                fontWeight: 'bold',
                transform: [{ rotate: '90deg' }],
              }}
            >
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
          }}
        >
          <Text
            style={{ color: COLORS.WHITE, fontSize: 20, fontWeight: 'bold' }}
          >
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
  row: { width: '100%', flexDirection: 'row', alignItems: 'center' },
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
    marginTop: 5,
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 12,
    fontWeight: '400',
    letterSpacing: 0.1,
    lineHeight: 24,
    // margin: 5,
    color: COLORS.BLACK,
  },
});
