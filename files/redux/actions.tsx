/* eslint-disable prettier/prettier */
import types from './constants';

export const setUserLoginDATA = (data: Array<any>) => {
  return {type: types.SET_USER_LOGIN_DATA, payload: data};
};
export const setIsAuthorized = (data: boolean) => {
  return {type: types.IS_AUTHORIZED, payload: data};
};
export const setBelgiumPosCode = (data: Array<any>) => {
  return {type: types.SET_BELGIUM_POSTCODE_DATA, payload: data};
};
export const setServices = (data: Array<any>) => {
  return {type: types.SET_SERVICES, payload: data};
};
export const setUserID = (data: Array<any>) => {
  return {type: types.SET_USER_ID, payload: data};
};
export const setWalletBalance = (data: number) => {
  return {type: types.SET_WALLET_BALANCE, payload: data};
};
export const setFilters = (data: Array<any>) => {
  return {type: types.SET_FILTERS, payload: data};
};
export const setProfileDetails = (data: Array<any>) => {
  return {type: types.SET_PROFILE_DETAILS, payload: data};
};
export const setInvoicesData = (data: Array<any>) => {
  return {type: types.SET_INVOICES_DATA, payload: data};
};
export const setTransactionsData = (data: Array<any>) => {
  return {type: types.SET_TRANSACTIONS_DATA, payload: data};
};
export const setRefundsData = (data: Array<any>) => {
  return {type: types.SET_REFUNDS_DATA, payload: data};
};
export const setMyLeads = (data: Array<any>) => {
  return {type: types.SET_MY_LEADS, payload: data};
};
export const setRefundsLeads = (data: Array<any>) => {
  return {type: types.SET_REFUNDS_LEADS, payload: data};
};
export const setLeadsData = (data: Array<any>) => {
  return {type: types.SET_LEADS, payload: data};
}
export const forgotpassword=(data:Array<any>)=>{
  return {type: types.FORGOT_PASSWORD, payload:data}
 };
export const resetpassword=(data: string)=>{
  return {type: types.RESET_PASSWORD, payload:data}
 };
 export const setCountry=(data: string)=>{
  return {type: types.SET_COUNTRY, payload:data}
 };
export const sendreviewmail = (data: Array<any>) => {
  return {type: types.SEND_REVIEW_MAIL , payload: data};
}
export const getreview = (data: number) => {
  return {type: types.GET_REVIEW , payload: data};
}
export const setMailHistory = (data: Array<any>) => {
  return {type: types.MAIL_HISTORY , payload: data};
}
export const setWebsiteLink = (data: string) => {
  return {type: types.WEBSITE_LINK , payload: data};
}
export const addmoney = (data: string) => {
  return {type: types.ADD_MONEY, payload: data};
};
export const setAccountEnable = (data: boolean) => {
  return {type: types.ACCOUNT_ENABLED, payload: data};
};
export const setDirectLeads = (data: Array<any>) => {
  return {type: types.DIRECT_LEADS, payload: data};
};
export const setFreeCredits = (data: Array<any>) => {
  return {type: types.GET_FREE_CREDITS, payload: data};
};
export const setEmailSubscribe = (data: boolean) => {
  return {type: types.EMAIL_SUBSCRIBE, payload: data};
};
export const setSubscriptionPlans = (data: Array<any>) => {
  return {type: types.SUBSCRIPTION_PLANS, payload: data};
};
export const setCurrentSubscription = (data: Array<any>) => {
  return {type: types.CURRENT_SUBSCRIPTION, payload: data};
};
export const setDowngradeSubscription = (data: Array<any>) => {
  return {type: types.DOWNGRADE_SUBSCRIPTION, payload: data};
};
export const setSubscriptionError = (data: string) => {
  return {type: types.SUBSCRIPTION_ERROR, payload: data};
};
export const setEmail = (data: string) => {
  return {type: types.EMAIL, payload: data};
};
export const setShowCodePush = (data: boolean) => {
  return {type: types.CODEPUSH, payload: data};
};
export const setGoogleMapsKey = (data: string) => {
  return {type: types.GOOGLE_MAPS_KEY, payload: data};
};
export const setSelectedLanguage = (data: string) => {
  return {type: types.SELECTED_LANGUAGE, payload: data};
};
export const setSelectedLanguageContext = (data: Object) => {
  return {type: types.SELECTED_LANGUAGE_CONTEXT, payload: data};
};
export const setLogout = () => {
  return {type: types.LOG_OUT};
};

///--------------------------------------------- For Applicant --------------------------------------------------///



export const setUserType = (data: string) => {
  return {type: types.SET_USER_TYPE, payload: data};
};
export const setMainCategories = (data: Array<any>) => {
  return {type: types.SET_MAIN_CATEGORIES, payload: data};
};
export const setOpenDrawer = (data: boolean) => {
  return {type: types.OPEN_DRAWER, payload: data};
};
export const setApplicantProfileDetails = (data: Array<any>) => {
  return {type: types.APPLICANT_PROFILE_DETAILS, payload: data};
};
export const setApplicantLeads = (data: Array<any>) => {
  return {type: types.APPLICANT_LEADS, payload: data};
};
export const setCompanyList = (data: Array<any>) => {
  return {type: types.COMPANY_LIST, payload: data};
};
export const setCategoriesList = (data: Array<any>) => {
  return {type: types.CATEGORIES_LIST, payload: data};
};
export const setApplicantEmail = (data: Array<any>) => {
  return {type: types.APPLICANT_EMAIL, payload: data};
};

///--------------------------------------------- For Admin --------------------------------------------------///

export const setDuplicateLeads = (data: Array<any>) => {
  return {type: types.DUPLICATE_LEADS, payload: data};
};
export const setSpamLeads = (data: Array<any>) => {
  return {type: types.SPAM_LEADS, payload: data};
};
