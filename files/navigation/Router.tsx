import React, {useEffect, useState} from 'react';
import {Linking, Modal, StyleSheet, View, Text} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createStackNavigator} from '@react-navigation/stack';
import Login from '../src/RegisterUser/Login/Login';
import Register1 from '../src/RegisterUser/Register/Register1';
import Register2 from '../src/RegisterUser/Register/Register2';
import Header from '../components/Header';
import Register3 from '../src/RegisterUser/Register/Register3';
import FAQ from '../src/RegisterUser/FAQ';
import Home from '../src/RegisterUser/Home';
import DirectRequests from '../src/RegisterUser/DirectRequests';
import MyRequests from '../src/RegisterUser/MyRequests';
import Menu from '../src/RegisterUser/Menu';
import Payments from '../src/RegisterUser/Payments';
import CustomBottomTabBar from './CustomTabBar';
import ContactUs from '../src/RegisterUser/ContactUs';
import MenuFAQ from '../src/RegisterUser/FAQ/MenuFAQ';
import CompanyDetails from '../src/RegisterUser/EditProfile/CompanyDetails';
import Accounts from '../src/RegisterUser/EditProfile/Accounts';
import ProfileTabs from '../src/RegisterUser/EditProfile/Tabs';
import InvoiceTabs from '../src/RegisterUser/Invoices/Tabs';
import InvoiceFAQ from '../src/RegisterUser/Invoices/FAQ';
import FreeCredits from '../src/RegisterUser/FreeCredits';
import PaymentFAQ from '../src/RegisterUser/Payments/FAQ';
import DirectRequestsFAQ from '../src/RegisterUser/DirectRequests/FAQ';
import MyRequestsFAQ from '../src/RegisterUser/MyRequests/FAQ';
import ReviewsFAQ from '../src/RegisterUser/Reviews/FAQ';
import Reviews from '../src/RegisterUser/Reviews';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {setIsAuthorized, setUserID} from '../redux/actions';
import FilterFAQ from '../src/RegisterUser/Filters/FAQ';
import Filter from '../src/RegisterUser/Filters';
import ForgotPassword from '../components/ForgotPassword';
import ResetPassword from '../components/ResetPassword';
import Refunds from '../components/Refunds';
import LEads from '../src/RegisterUser/Home/Leads';
import Subscription from '../src/RegisterUser/Subscription';
import Options from '../src/Applicant/Register/Options';
import ApplicantRegister1 from '../src/Applicant/Register/ApplicantRegister1';
import ApplicantRequests from '../src/Applicant/ApplicantRequests/ApplicantRequests';
import ApplicantProfile from '../src/Applicant/ApplicantProfile/ApplicantProfile';
import SearchRegisterUser from '../src/Applicant/SearchRegisterUser/SearchRegisterUser';
import ApplicantBottomTabBar from './ApplicantTabBar';
import ApplicantFilters from '../src/Applicant/ApplicantFilters';
import NewRequest from '../src/Applicant/NewRequest';
import EditRequestsTabs from '../src/Applicant/ViewRequest/Tabs';
import SendMessage from '../src/Applicant/ViewRequest/SendMessage';
import SubsFAQ from '../src/RegisterUser/Subscription/SubsFAQ';
import CompanyTabs from '../src/Applicant/CompanyProfile/CompanyTabs';
import LinkLeads from '../src/RegisterUser/LinkLeads';
import LinkLeadsFAQ from '../src/RegisterUser/LinkLeads/FAQ';
import Customer from '../src/Admin/Customer';
import TopTabs from '../src/RegisterUser/Home/TopTabs';
import {COLORS, FONTS} from '../constants';
import Button from '../components/Button';
import axios from 'axios';
import Config from 'react-native-config';
import Toast from 'react-native-toast-message';
import {API} from '../api/api';
import Unsubscribe from '../components/Unsubscibe';
import DuplicateLeads from '../src/Admin/DuplicateLeads';
import AdminRefunds from '../src/Admin/AdminRefunds';
import SpamLeads from '../src/Admin/SpamLeads';
import SpamLeadsTabs from '../src/Admin/SpamLeads/SpamLeadsTabs';
import DeviceInfo from 'react-native-device-info';
import DuplicateDetails from '../src/Admin/DuplicateLeads/DuplicateDetails';
import DuplicateFAQ from '../src/Admin/DuplicateLeads/FAQ';
import AdminTabBar from './AdminTabBar';
import NotificationsList from '../components/NotificationsList';
import NewFilters from '../src/RegisterUser/Filters/NewFilters';

const Stack = createStackNavigator();

const Tab = createBottomTabNavigator();
const BottomTabs = () => {
  return (
    <Tab.Navigator
      initialRouteName="HomeTabs"
      tabBar={props => <CustomBottomTabBar {...props} />}
      screenOptions={({route, navigation}) => ({
        headerShown: false,
     
      })}>
      <Tab.Screen
        name="HomeTabs"
        component={HomeTabs}
        options={{tabBarLabel: 'Leads'}}
      />
   
      <Tab.Screen
        name="MyRequests"
        component={MyRequests}
        options={{tabBarLabel: 'Mijn leads'}}
      />
      <Tab.Screen
        name="Payments"
        component={Payments}
        options={{tabBarLabel: 'Betalingen'}}
      />
      <Tab.Screen
        name="Subscription"
        component={Subscription}
        options={{tabBarLabel: 'Abonnement'}}
      />
    </Tab.Navigator>
  );
};

const ApplicantBottomTabs = () => {
  return (
    <Tab.Navigator
      // initialRouteName="HomeTabs"
      tabBar={props => <ApplicantBottomTabBar {...props} />}
      screenOptions={({route, navigation}) => ({
        headerShown: false,
        tabBarHideOnKeyboard: true,
      })}>
      <Tab.Screen
        name="ApplicantRequestsStack"
        component={ApplicantRequestsStack}
        options={{tabBarLabel: 'Mijn aanvragen'}}
      />
      <Tab.Screen
        name="SearchRegisterUserStack"
        component={SearchRegisterUserStack}
        options={{tabBarLabel: 'Zelf aannemer zoeken'}}
      />
      <Tab.Screen
        name="ApplicantProfile"
        component={ApplicantProfile}
        options={{tabBarLabel: 'Profiel'}}
      />
    </Tab.Navigator>
  );
};

const AdminBottomTabs = () => {
  return (
    <Tab.Navigator
      initialRouteName="Customer"
      tabBar={props => <AdminTabBar {...props} />}
      screenOptions={({route, navigation}) => ({
        headerShown: false,
        tabBarHideOnKeyboard: true,
      })}>
      <Tab.Screen
        name="Customer"
        component={Customer}
        options={{tabBarLabel: 'Klaten'}}
      />
      <Tab.Screen
        name="DuplicateLeads"
        component={DuplicateLeads}
        options={{tabBarLabel: 'Dubbele leads'}}
      />
      <Tab.Screen
        name="SpamLeads"
        component={SpamLeads}
        options={{tabBarLabel: 'Spam Leads'}}
      />
      <Tab.Screen
        name="AdminRefunds"
        component={AdminRefunds}
        options={{tabBarLabel: 'Terugbetaling'}}
      />
    </Tab.Navigator>
  );
};

const HomeTabs = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="HomeTopTabs" component={TopTabs} />
      <Stack.Screen name="FAQ" component={FAQ} />
    </Stack.Navigator>
  );
};
const ApplicantRequestsStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="ApplicantRequests" component={ApplicantRequests} />
      <Stack.Screen name="NewRequest" component={NewRequest} />
      <Stack.Screen name="EditRequestsTabs" component={EditRequestsTabs} />
    </Stack.Navigator>
  );
};
const SearchRegisterUserStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="SearchRegisterUser" component={SearchRegisterUser} />
      <Stack.Screen name="CompanyTabs" component={CompanyTabs} />
      <Stack.Screen name="ApplicantFilters" component={ApplicantFilters} />
      <Stack.Screen name="NewRequest" component={NewRequest} />
    </Stack.Navigator>
  );
};
const LoginStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Register1" component={Register1} />
      <Stack.Screen name="Register2" component={Register2} />
      <Stack.Screen name="Register3" component={Register3} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="ResetPassword" component={ResetPassword} />
      <Stack.Screen name="BottomTabs" component={BottomTabs} />
      <Stack.Screen
        name="ApplicantBottomTabs"
        component={ApplicantBottomTabs}
      />
      <Stack.Screen name="Options" component={Options} />
      <Stack.Screen name="ApplicantRegister1" component={ApplicantRegister1} />
      <Stack.Screen name="AdminRefunds" component={AdminRefunds} />
      <Stack.Screen name="AdminBottomTabs" component={AdminBottomTabs} />
    </Stack.Navigator>
  );
};
const ApplicantStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen
        name="ApplicantBottomTabs"
        component={ApplicantBottomTabs}
      />
      <Stack.Screen name="Options" component={Options} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="ApplicantRegister1" component={ApplicantRegister1} />
      <Stack.Screen name="Register1" component={Register1} />
      <Stack.Screen name="Register2" component={Register2} />
      <Stack.Screen name="Register3" component={Register3} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="ResetPassword" component={ResetPassword} />
      <Stack.Screen name="SearchRegisterUser" component={SearchRegisterUser} />
      <Stack.Screen name="CompanyTabs" component={CompanyTabs} />
      <Stack.Screen name="ApplicantFilters" component={ApplicantFilters} />
      <Stack.Screen name="NewRequest" component={NewRequest} />
      <Stack.Screen name="ApplicantRequests" component={ApplicantRequests} />
      <Stack.Screen name="EditRequestsTabs" component={EditRequestsTabs} />
      <Stack.Screen name="SendMessage" component={SendMessage} />
    </Stack.Navigator>
  );
};

const AdminStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="AdminBottomTabs" component={AdminBottomTabs} />
      <Stack.Screen name="Options" component={Options} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Customer" component={Customer} />
      <Stack.Screen name="DuplicateLeads" component={DuplicateLeads} />
      <Stack.Screen name="AdminRefunds" component={AdminRefunds} />
      <Stack.Screen name="SpamLeads" component={SpamLeads} />
      <Stack.Screen name="SpamLeadsTabs" component={SpamLeadsTabs} />
      <Stack.Screen name="DuplicateDetails" component={DuplicateDetails} />
      <Stack.Screen name="DuplicateFAQ" component={DuplicateFAQ} />
    </Stack.Navigator>
  );
};

const AuthStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="BottomTabs" component={BottomTabs} />
      <Stack.Screen name="NotificationsList" component={NotificationsList} />
      <Stack.Screen name="ContactUs" component={ContactUs} />
      <Stack.Screen name="MenuFAQ" component={MenuFAQ} />
      <Stack.Screen name="SubsFAQ" component={SubsFAQ} />
      <Stack.Screen name="CompanyDetails" component={CompanyDetails} />
      <Stack.Screen name="Accounts" component={Accounts} />
      <Stack.Screen name="ProfileTabs" component={ProfileTabs} />
      <Stack.Screen name="InvoiceTabs" component={InvoiceTabs} />
      <Stack.Screen name="InvoiceFAQ" component={InvoiceFAQ} />
      <Stack.Screen name="PaymentFAQ" component={PaymentFAQ} />
      <Stack.Screen name="DirectRequestsFAQ" component={DirectRequestsFAQ} />
      <Stack.Screen name="MyRequestsFAQ" component={MyRequestsFAQ} />
      <Stack.Screen name="ReviewsFAQ" component={ReviewsFAQ} />
      <Stack.Screen name="FilterFAQ" component={FilterFAQ} />
      <Stack.Screen name="Filter" component={NewFilters} />
      <Stack.Screen name="Reviews" component={Reviews} />
      <Stack.Screen name="FreeCredits" component={FreeCredits} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="ResetPassword" component={ResetPassword} />
      <Stack.Screen name="HomeTabs" component={HomeTabs} />
      <Stack.Screen name="DirectRequests" component={DirectRequests} />
      <Stack.Screen name="MyRequests" component={MyRequests} />
      <Stack.Screen name="Payments" component={Payments} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Register1" component={Register1} />
      <Stack.Screen name="Register2" component={Register2} />
      <Stack.Screen name="Register3" component={Register3} />
      <Stack.Screen name="RouterFAQ" component={FAQ} />
      <Stack.Screen name="Refunds" component={Refunds} />
      <Stack.Screen name="LinkLeads" component={LinkLeads} />
      <Stack.Screen name="LinkLeadsFAQ" component={LinkLeadsFAQ} />
    </Stack.Navigator>
  );
};
const Router = () => {
  const [newUpdate, setNewUpdate] = useState(false);
  const [storeVersion, setStoreVersion] = useState('');
  const [installedVersion, setInstalledVersion] = useState('');
  const [openUnsubscibe, setOpenUnsubscribe] = useState(false);
  const {isAuthorized, userType} = useSelector((state: any) => state);
  const dispatch = useDispatch();
  let login, id: any, whatsapp;
  const appVersion = DeviceInfo.getVersion();
  useEffect(() => {
    if (parseFloat(appVersion) < 1.3) {
      setNewUpdate(true);
    } else checkLogin();
    // const installedVersion = VersionNumber.appVersion.replace(/\./g, '');            After getting AppVersions
    // parseInt(installedVersion) < 123 ? setNewUpdate(true) : setNewUpdate(false);
  }, []);
  const checkLogin = async () => {
    login = await AsyncStorage.getItem('isAuthorized');
    id = await AsyncStorage.getItem('userID');
    whatsapp = await AsyncStorage.getItem('whatsapp');
    console.log('ROUTER LOGIN', login);
    console.log('ROUTER TYPE', userType);
    if (login != null) {
      dispatch(setIsAuthorized(true));
      dispatch(setUserID(id));
    }
    if (whatsapp != null) {
      handleWhatsappSettings();
    }
  };

  const handleWhatsappSettings = async () => {
    const id = await AsyncStorage.getItem('userID');
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: `${API.ENABLE_WHATSAPP}?user_id=${id}&whatsapp_enable=${0}`,
        data: '',
        method: 'POST',
      });
      if (res.data) {
        console.log('WHATSAPP', res.data);
        Toast.show({
          type: 'iPhone',
          text1: 'WhatsApp-instellingen bijgewerkt',
        });
        setOpenUnsubscribe(true);
      }
    } catch (error) {
      Toast.show({type: 'iPhone', text1: 'Probeer het later nogmaals'});
      // : ToastAndroid.show('Probeer het later nogmaals', ToastAndroid.SHORT);
      console.log('SEND ERROR', error);
      setOpenUnsubscribe(false);
    }
  };
  const ForceUpdate = React.memo((props: {isActive: boolean}) => {
    const {isActive} = props;
    return (
      <Modal visible={isActive} transparent={true} statusBarTranslucent>
        <View style={styles.modelContainer}>
          <View style={styles.popupContainer}>
            <Text style={styles.foureTitle}>Vakmangids Update</Text>
            <Text style={styles.foureMessage}>
              Update de app naar de nieuwe versie om door te gaan met uw werk.
            </Text>
            <View style={{width: '100%', paddingVertical: 5}}>
              <Button
                bgColor={COLORS.SUBS_RED}
                style={{marginHorizontal: 0}}
                text="UPDATE"
                onPress={() => {
                  Linking.canOpenURL(
                    `https://play.google.com/store/apps/details?id=com.leads.vakmangids`,
                  )
                    .then(() =>
                      Linking.openURL(
                        `https://play.google.com/store/apps/details?id=com.leads.vakmangids`,
                      ),
                    )
                    .catch((err: any) =>
                      Linking.openURL(
                        `https://play.google.com/store/apps/details?id=com.leads.vakmangids`,
                      ),
                    );
                }}
              />
            </View>
          </View>
        </View>
      </Modal>
    );
  });

  return (
    <>
      {/* <Unsubscribe
      openCancel={openUnsubscibe}
      setOpenCancel={setOpenUnsubscribe}
    /> */}
      <ForceUpdate isActive={false} />
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          header: ({navigation, route, back}) => (
            <Header
              headerName={route.name}
              onPress={() => back}
              showRightButton={false}
            />
          ),
        }}>
        {isAuthorized ? (
          userType == 'REG_USER' ? (
            <Stack.Screen name="AuthStack" component={AuthStack} />
          ) : userType == 'ADMIN' ? (
            <Stack.Screen name="AdminStack" component={AdminStack} />
          ) : (
            <Stack.Screen name="ApplicantStack" component={ApplicantStack} />
          )
        ) : (
          <>
            <Stack.Screen name="LoginStack" component={LoginStack} />
          </>
        )}
      </Stack.Navigator>
    </>
  );
};

const styles = StyleSheet.create({
  modelContainer: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,.7)',
    paddingHorizontal: 15,
  },
  popupContainer: {
    borderRadius: 10,
    backgroundColor: COLORS.WHITE,
    shadowColor: 'rgba(0, 0, 0, 0.15)',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowRadius: 14,
    shadowOpacity: 1,
    width: '100%',
    paddingTop: 20,
    paddingBottom: 10,
    paddingHorizontal: 25,
  },
  foureTitle: {
    fontSize: 20,
    color: COLORS.BLACK,
    fontFamily: FONTS.ROBOTO_BLACK,
    paddingBottom: 8,
  },
  foureMessage: {
    fontSize: 15,
    color: COLORS.BLACK,
    fontFamily: FONTS.ROBOTO_BLACK,
    paddingBottom: 20,
  },
});

export default Router;
