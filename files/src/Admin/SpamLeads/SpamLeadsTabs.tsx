// import React, {FC, useEffect, useState} from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   SafeAreaView,
// } from 'react-native';
// import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
// import {navigationRef} from '../../../../App';
// import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
// import Header from '../../../components/Header';
// import ViewSpam from './ViewSpam';
// import EditSpam from './EditSpam';
// import SpamInterest from './Interest';
// import {EyeIcon} from '../../../assets/svgs/EyeIcon';
// import {EditSVG} from '../../../assets/svgs/EditSVG';
// import {Worker} from '../../../assets/svgs/Worker';
// import Keywords from './Keywords';
// import {View_spam} from '../../../assets/svgs/View_spam';
// import {Company} from '../../../assets/svgs/Company';
// import {Edit_spam} from '../../../assets/svgs/Edit_spam';
// import {Keyword} from '../../../assets/svgs/Keyword';
// import axios from 'axios';
// import {ADMIN_API} from '../../../api/api';
// import Config from 'react-native-config';
// import ActivityLoader from '../../../components/ActivityLoader';

// const Tab = createMaterialTopTabNavigator();

// const SpamLeadsTabs = ({navigation, route}: any) => {
//   const {datas} = route.params;

//   const [refresh, setRefresh] = useState<boolean>(false);
//   const [data, setData] = useState<any>([]);
//   const [categories, setCategories] = useState([]);
//   const [subCategories, setSubCategories] = useState([]);

//   useEffect(() => {
//     getUserData();
//   }, []);
//   const getUserData = async () => {
//     setRefresh(true);
//     try {
//       axios.defaults.params = {
//         key: Config.REACT_APP_API_KEY,
//       };
//       const res = await axios({
//         url: ADMIN_API.VIEW_SPAM_LEAD + '/' + datas?.lead_id,
//         method: 'GET',
//       });
//       if (res.data) {
//         console.log('HAS VIEW SPMA DATA', res.data?.data);
//         setData(res.data?.data);
//         const newData: any = res.data?.data?.cat_assigned
//           ? Object.entries(res.data?.data?.cat_assigned).map(([key, value]) => ({
//               label: key,
//               value: value,
//               selected: 'selected'
//             }))
//             : [];
//             setCategories(newData);
//             const newData2: any = res.data?.data?.sub_cat_assigned
//             ? Object.entries(res.data?.data?.sub_cat_assigned).map(([key, value]) => ({
//               label: key,
//               value: value,
//               selected: 'selected'
//             }))
//           : [];
//         setSubCategories(newData2);
//         setRefresh(false);
//       }
//     } catch (error) {
//       console.log('ERRRR REGSITER FILTERS', error);
//       setRefresh(false);
//     }
//   };

//   return (
//     <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
//       <Header showRightButton={false} headerName="Spam Leads" goToTabs/>
//       {refresh ? (
//         <ActivityLoader visible={refresh} />
//       ) : (
//         <Tab.Navigator
//           initialRouteName="ViewSpam"
//           screenOptions={({navigation, route}) => ({
//             tabBarIcon: ({focused, color}) => {
//               return route.name == 'ViewSpam' ? (
//                 <View_spam
//                   color={focused ? COLORS.DARK_BLUE : COLORS.INACTIVE}
//                 />
//               ) : route.name == 'SpamInterest' ? (
//                 <Company color={focused ? COLORS.DARK_BLUE : COLORS.INACTIVE} />
//               ) : route.name == 'Keywords' ? (
//                 <Keyword color={focused ? COLORS.DARK_BLUE : COLORS.INACTIVE} />
//               ) : (
//                 <Edit_spam
//                   color={focused ? COLORS.DARK_BLUE : COLORS.INACTIVE}
//                 />
//               );
//             },
//             tabBarShowIcon: true,
//             tabBarShowLabel: true,
//             tabBarLabelStyle: {
//               fontFamily: FONTS.ROBOTO_BOLD,
//               fontSize: 14,
//               fontWeight: '700',
//               lineHeight: 15,
//               letterSpacing: 0.1,
//               textTransform: 'none',
//             },
//             tabBarIndicatorStyle: {
//               height: 3,
//               // marginTop: 5,
//               borderTopLeftRadius: 10,
//               borderTopRightRadius: 10,
//               backgroundColor: COLORS.DARK_BLUE,
//               width: '15%',
//               marginHorizontal: 25,
//             },
//             tabBarStyle: {
//               backgroundColor: '#FFFBFE',
//               elevation: 3,
//               height: 85,
//             },
//           })}>
//           <Tab.Screen
//             name="ViewSpam"
//             component={ViewSpam}
//             options={{
//               tabBarLabel: 'View Spam',
//               tabBarActiveTintColor: COLORS.DARK_BLUE,
//               tabBarInactiveTintColor: COLORS.INACTIVE,
//             }}
//             initialParams={{
//               data: data,
//               lead_id: datas?.lead_id
//             }}
//           />
//           <Tab.Screen
//             name="EditSpam"
//             component={EditSpam}
//             options={{
//               tabBarLabel: 'Edit Spam',
//               tabBarActiveTintColor: COLORS.DARK_BLUE,
//               tabBarInactiveTintColor: COLORS.INACTIVE,
//             }}
//             initialParams={{
//               data: data,
//               lead_id: datas?.lead_id,
//               categoriesSelected: categories,
//               subCategoriesSelected: subCategories
//             }}
//           />
//           <Tab.Screen
//             name="Keywords"
//             component={Keywords}
//             options={{
//               tabBarLabel: 'Spam Keywords',
//               tabBarActiveTintColor: COLORS.DARK_BLUE,
//               tabBarInactiveTintColor: COLORS.INACTIVE,
//             }}
//             initialParams={{
//               data: data,
//             }}
//           />
//           <Tab.Screen
//             name="SpamInterest"
//             component={SpamInterest}
//             options={{
//               tabBarLabel: 'Interesse van bedrijven',
//               tabBarActiveTintColor: COLORS.DARK_BLUE,
//               tabBarInactiveTintColor: COLORS.INACTIVE,
//             }}
//             initialParams={{
//               data: data?.users,
//             }}
//           />
//         </Tab.Navigator>
//       )}
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: '#FFFBFE',
//     width: DIMENSIONS.SCREEN_WIDTH,
//     padding: 10,
//     paddingBottom: 0,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     elevation: 3,
//   },
//   text: {
//     fontFamily: FONTS.ROBOTO_BOLD,
//     fontSize: 14,
//     fontWeight: '500',
//     lineHeight: 20,
//   },
// });

// export default SpamLeadsTabs;
import React, {FC, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import {navigationRef} from '../../../../App';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import Header from '../../../components/Header';
import ViewSpam from './ViewSpam';
import EditSpam from './EditSpam';
import SpamInterest from './Interest';
import {EyeIcon} from '../../../assets/svgs/EyeIcon';
import {EditSVG} from '../../../assets/svgs/EditSVG';
import {Worker} from '../../../assets/svgs/Worker';
import Keywords from './Keywords';
import {View_spam} from '../../../assets/svgs/View_spam';
import {Company} from '../../../assets/svgs/Company';
import {Edit_spam} from '../../../assets/svgs/Edit_spam';
import {Keyword} from '../../../assets/svgs/Keyword';
import axios from 'axios';
import {ADMIN_API} from '../../../api/api';
import Config from 'react-native-config';
import ActivityLoader from '../../../components/ActivityLoader';

const Tab = createMaterialTopTabNavigator();

const SpamLeadsTabs = ({navigation, route}: any) => {
  const {datas} = route.params;

  const [refresh, setRefresh] = useState<boolean>(false);
  const [data, setData] = useState<any>([]);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);

  useEffect(() => {
    getUserData();
  }, []);
  const getUserData = async () => {
    setRefresh(true);
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: ADMIN_API.VIEW_SPAM_LEAD + '/' + datas?.lead_id,
        method: 'GET',
      });
      if (res.data) {
        console.log('HAS VIEW SPMA DATA', res.data?.data);
        setData(res.data?.data);
        const newData: any = res.data?.data?.cat_assigned
          ? Object.entries(res.data?.data?.cat_assigned).map(([key, value]) => ({
              label: key,
              value: value,
              selected: 'selected'
            }))
            : [];
            setCategories(newData);
            const newData2: any = res.data?.data?.sub_cat_assigned
            ? Object.entries(res.data?.data?.sub_cat_assigned).map(([key, value]) => ({
              label: key,
              value: value,
              selected: 'selected'
            }))
          : [];
        setSubCategories(newData2);
        setRefresh(false);
      }
    } catch (error) {
      console.log('ERRRR REGSITER FILTERS', error);
      setRefresh(false);
    }
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <Header showRightButton={false} headerName="Spam Leads" goToTabs/>
      {refresh ? (
        <ActivityLoader visible={refresh} />
      ) : (
        <Tab.Navigator
          initialRouteName="ViewSpam"
          screenOptions={({navigation, route}) => ({
            tabBarIcon: ({focused, color}) => {
              return route.name == 'ViewSpam' ? (
                <View_spam
                  color={focused ? COLORS.DARK_BLUE : COLORS.INACTIVE}
                />
              ) : route.name == 'SpamInterest' ? (
                <Company color={focused ? COLORS.DARK_BLUE : COLORS.INACTIVE} />
              ) : route.name == 'Keywords' ? (
                <Keyword color={focused ? COLORS.DARK_BLUE : COLORS.INACTIVE} />
              ) : (
                <Edit_spam
                  color={focused ? COLORS.DARK_BLUE : COLORS.INACTIVE}
                />
              );
            },
            tabBarShowIcon: true,
            tabBarShowLabel: true,
            tabBarLabelStyle: {
              fontFamily: FONTS.ROBOTO_BOLD,
              fontSize: 14,
              fontWeight: '700',
              lineHeight: 15,
              letterSpacing: 0.1,
              textTransform: 'none',
            },
            tabBarIndicatorStyle: {
              height: 3,
              // marginTop: 5,
              borderTopLeftRadius: 10,
              borderTopRightRadius: 10,
              backgroundColor: COLORS.DARK_BLUE,
              width: '15%',
              marginHorizontal: 25,
            },
            tabBarStyle: {
              backgroundColor: '#FFFBFE',
              elevation: 3,
              height: 85,
            },
          })}>
          <Tab.Screen
            name="ViewSpam"
            component={ViewSpam}
            options={{
              tabBarLabel: 'View Spam',
              tabBarActiveTintColor: COLORS.DARK_BLUE,
              tabBarInactiveTintColor: COLORS.INACTIVE,
            }}
            initialParams={{
              data: data,
              lead_id: datas?.lead_id
            }}
          />
          <Tab.Screen
            name="EditSpam"
            component={EditSpam}
            options={{
              tabBarLabel: 'Edit Spam',
              tabBarActiveTintColor: COLORS.DARK_BLUE,
              tabBarInactiveTintColor: COLORS.INACTIVE,
            }}
            initialParams={{
              data: data,
              lead_id: datas?.lead_id,
              categoriesSelected: categories,
              subCategoriesSelected: subCategories
            }}
          />
          <Tab.Screen
            name="Keywords"
            component={Keywords}
            options={{
              tabBarLabel: 'Spam Keywords',
              tabBarActiveTintColor: COLORS.DARK_BLUE,
              tabBarInactiveTintColor: COLORS.INACTIVE,
            }}
            initialParams={{
              data: data,
            }}
          />
          <Tab.Screen
            name="SpamInterest"
            component={SpamInterest}
            options={{
              tabBarLabel: 'Interesse van bedrijven',
              tabBarActiveTintColor: COLORS.DARK_BLUE,
              tabBarInactiveTintColor: COLORS.INACTIVE,
            }}
            initialParams={{
              data: data?.users,
            }}
          />
        </Tab.Navigator>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFBFE',
    width: DIMENSIONS.SCREEN_WIDTH,
    padding: 10,
    paddingBottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    elevation: 3,
  },
  text: {
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
  },
});

export default SpamLeadsTabs;