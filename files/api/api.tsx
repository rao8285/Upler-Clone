import axios from 'axios';
import Config from 'react-native-config';

// const BASE_URL = 'https://testcrm.vakmangids.be/'; //TESTING CURRENTLY WORKING
// const BASE_URL = 'https://testcrm.vakmangids.be/new_test/'; //TESTING URL WITH LIVE ENVIRONMENT
const BASE_URL = 'https://leads.vakmangids.com/' //PRODUCTION
const Api = 'api/';
const Aplicant = 'applicant/';
const Admin = 'admin/';

axios.defaults.params = {
  key: Config.REACT_APP_API_KEY,
};
export const API = {
  SEND_EMAIL_OTP: BASE_URL + Api + 'test-mail?email=',
  VERIFY_OTP: BASE_URL + Api + 'otp-verify',
  BELGIUM_POSTCODES: BASE_URL + Api + 'belgium_postcodes',
  SELECT_BELGIUM_POSTCODE: BASE_URL + Api + 'populate_city',
  SELECT_NETHERLAND_POSTCODE: BASE_URL + Api + 'populate_city_netherland',
  REGISTER: BASE_URL + Api + 'register',
  GET_SERVICES: BASE_URL + Api + 'categories',
  GET_LEADS: BASE_URL + Api + 'leads',
  // GET_LEADS: BASE_URL + Api + 'testLeads', //For Shubham
  LOGIN: BASE_URL + Api + 'login',
  GET_WALLET_BALANCE: BASE_URL + Api + 'my-payments',
  FILTERS: BASE_URL + Api + 'my-filters',
  PROFILE: BASE_URL + Api + 'profile',
  RESET_PASSWORD: BASE_URL + Api + 'reset-password',
  FORGOT_PASSWORD: BASE_URL + Api + 'forgot-password',
  GET_INVOICES: BASE_URL + Api + 'my-invoices',
  MY_LEADS: BASE_URL + Api + 'my-leads',
  // MY_LEADS: BASE_URL + Api + 'test-my-leads', //For Shubham
  ADD_MONEY: BASE_URL + Api + 'add-payment',
  GET_WHATSAPP: BASE_URL + Api + 'whatsappsetting',
  ENABLE_WHATSAPP: BASE_URL + Api + 'whatsapp-enable',
  PURCHASE_LEAD: BASE_URL + Api + 'lead-purchase',
  SEND_REVIEW_MAIL: BASE_URL + Api + 'sent_review_mail',
  GET_REVIEW: BASE_URL + Api + 'ratings',
  REVIEW_UPDATE: BASE_URL + Api + 'comment/update_status',
  CONTACT_US: BASE_URL + Api + 'contact',
  REVIEW_HISTORY: BASE_URL + Api + 'get-user-review/',
  DISABLE_ACCOUNT: BASE_URL + Api + 'disable-profile',
  ENABLE_ACCOUNT: BASE_URL + Api + 'enable-profile',
  DIRECT_LEADS: BASE_URL + Api + 'direct-leads',
  PURCHASE_FREE_LEADS: BASE_URL + Api + 'shared',
  SEND_REFUND: BASE_URL + Api + 'refund-submit',
  EMAIL_SUBSCRIBE: BASE_URL + Api + 'subscribed/',
  CHECK_EMAIL_SUBSCRIBE: BASE_URL + Api + 'check-subscribe/',
  EMAIL_UN_SUBSCRIBE: BASE_URL + Api + 'unsubscribed/',
  GET_FREE_CREDITS: BASE_URL + Api + 'affliates/',
  GET_PLANS: BASE_URL + Api + 'subscription-plan',
  PURCHASE_SUBSCRIPTION: BASE_URL + Api + 'subscription-purchase',
  PURCHASE_SUBSCRIPTION_IOS: BASE_URL + Api + 'apple-subscription-purchase',
  DELETE_SUBSCRIPTION_PLAN: BASE_URL + Api + 'subscription-cancel',
  DELETE_SUBSCRIPTION_PLAN_IOS: BASE_URL + Api + 'apple-subscription-cancel',
  GET_WHATSAPP_OTP: BASE_URL + Api + 'whatsapp_otp_send',
  VERIFY_WHATSAPP_OTP: BASE_URL + Api + 'whatsapp_otp_verify',
  BELGIUM_VAT: BASE_URL + Api + 'belgium_vat_number',
  NETHERLANDS_VAT: BASE_URL + Api + 'netherland_vat_number',
  S_KEY: BASE_URL + Api + 'app-store-secret-key',
  APPLE_JWT_TOKEN: BASE_URL + Api + 'apple-jwt-token',
  GET_SINGLE_LEAD: BASE_URL + Api + 'single-lead',
  GET_PUSH_NOTIFICATION: BASE_URL + Api + 'appNotification',
  POST_PUSH_NOTIFICATION: BASE_URL + Api + 'appNotificationSetting',
  NOTIFICATION_LIST: BASE_URL + Api + 'applicationNotifications',
  MARK_ALL_READ_NOTIFICATIONS: BASE_URL + Api + 'appNotificationsMarkAllRead',
  BEFORE_SUBSCRIPTION_PURCHASE: BASE_URL + Api + 'subscription-amount-vat',
  GET_GOOGLE_MAPS_KEY: BASE_URL + Api + 'google-map-key',
  GET_COORDINATES: BASE_URL + Api + 'getLatLongPostcode',
  LOGOUT: BASE_URL + Api + 'logout',
  FREE_LEAD:BASE_URL + Api + 'subfreeleads',
};

export const APPLICANT_API = {
  REGISTER: BASE_URL + Api + Aplicant + 'register',
  GET_MAIN_CATEGORIES: BASE_URL + Api + Aplicant + 'main-category-list',
  GET_SUB_CATEGORIES: BASE_URL + Api + Aplicant + 'sub-category-list',
  APPLICANT_PROFILE: BASE_URL + Api + Aplicant + 'profile',
  APPLICANT_RESET_PASSWORD: BASE_URL + Api + Aplicant + 'reset-password',
  MY_LEADS: BASE_URL + Api + Aplicant + 'leads',
  UPDATE_LEAD: BASE_URL + Api + Aplicant + 'update-lead',
  BUYER_LIST: BASE_URL + Api + Aplicant + 'lead-buyer',
  SEND_MESSAGE_TO_BUYER: BASE_URL + Api + Aplicant + 'send-email-buyer',
  SHOW_FILTERS: BASE_URL + Api + Aplicant + 'category-list/',
  SHOW_COMPANIES: BASE_URL + Api + Aplicant + 'company-list',
  SET_FILTERS: BASE_URL + Api + Aplicant + 'company-list-filter',
  COMPANY_DETAILS: BASE_URL + Api + Aplicant + 'contractor-profile',
  CREATE_NEW_LEAD: BASE_URL + Api + Aplicant + 'upload-lead',
  DELETE_LEAD: BASE_URL + Api + Aplicant + 'delete-lead',
  BOTH_POSTCODE: BASE_URL + Api + 'populate_city_both',
  DELETE_APPLICANT: BASE_URL + Api + 'delete-applicant-user',
};

export const ADMIN_API = {
  REGISTER_USER_LIST: BASE_URL + Api + Admin + 'register-users',
  APPLICANT_USER_LIST: BASE_URL + Api + Admin + 'applicant-users',
  NORMAL_REFUND: BASE_URL + Api + Admin + 'normal-refund-leads',
  SUBSCRIPTION_REFUND: BASE_URL + Api + Admin + 'sub-refund-leads',
  REFUND_INITIATED: BASE_URL + Api + Admin + 'lead-refund',
  REFUND_REJECTED: BASE_URL + Api + Admin + 'lead-refund-reject',
  SPAM_LIST: BASE_URL + Api + Admin + 'spam-leads',
  VIEW_SPAM_LEAD: BASE_URL + Api + Admin + 'view-spam-lead',
  UPDATE_SPAM_LEAD: BASE_URL + Api + Admin + 'update-spam-lead',
  DELETE_SPAM_LEAD: BASE_URL + Api + Admin + 'delete-spam-lead',
  DUPLICATE_LIST: BASE_URL + Api + Admin + 'all-duplicate-leads',
  VIEW_DUPLICATE_LEAD: BASE_URL + Api + Admin + 'view-duplicate-lead',
  KEEP_DUPLICATE_LEAD: BASE_URL + Api + Admin + 'keep-duplicate-lead',
  DELETE_DUPLICATE_LEAD: BASE_URL + Api + Admin + 'delete-duplicate-lead',
  REPLACE_DUPLICATE_LEAD: BASE_URL + Api + Admin + 'replace-duplicate-lead',
};
