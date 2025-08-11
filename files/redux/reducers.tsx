import types from './constants';

export const initialState = {
  userLoginData: [],
  isAuthorized: false,
  belgiumPostCodes: [],
  services: [],
  userID: '',
  walletBalance: [],
  filters: [],
  profileDetails: [],
  invoicesData: [],
  transactionsData: [],
  refundsData: [],
  myLeads: [],
  leadsData: [],
  forgotpassword: '',
  resetpassword: '',
  setreviewmail: [],
  mailHistory: [],
  websiteLink: '',
  logout: null,
  country: '',
  directLeads: [],
  freeCredits: [],
  refundsLeads: [],
  allPlans: [],
  currentPlan: [],
  downgradePlan: [],
  accountEnabled: true,
  emailSubscribe: true,
  subscriptionError: '',
  getEmail: '',
  showCodePush: false,
  googleMapsKey: '',
  getSelectedLanguage: '',
  getSelectedLanguageContext: {},

  ///--------------------------------------------- For Applicant --------------------------------------------------///
  
  userType: '',         // 'APPLICANT' OR 'REG_USER' OR 'ADMIN'
  mainCategories: [],
  openDrawer: false,
  applicantProfileDetails: [],
  applicantLeads: [],
  companyList: [],
  categoriesList: [],
  applicantEmail: '',

  ///--------------------------------------------- For Admin --------------------------------------------------///

  getDuplicateLeads: [],
  spamLeads: []
};
const rootReducer = (
  state = initialState,
  action: {type: string; payload: any},
) => {
  switch (action.type) {
    case types.SET_USER_LOGIN_DATA:
      return {...state, userLoginData: action.payload};
    case types.IS_AUTHORIZED:
      return {...state, isAuthorized: action.payload};
    case types.SET_BELGIUM_POSTCODE_DATA:
      return {...state, belgiumPostCodes: action.payload};
    case types.SET_SERVICES:
      return {...state, services: action.payload};
    case types.SET_USER_ID:
      return {...state, userID: action.payload};
    case types.SET_WALLET_BALANCE:
      return {...state, walletBalance: action.payload};
    case types.SET_FILTERS:
      return {...state, filters: action.payload};
    case types.SET_PROFILE_DETAILS:
      return {...state, profileDetails: action.payload};
    case types.SET_INVOICES_DATA:
      return {...state, invoicesData: action.payload};
    case types.SET_TRANSACTIONS_DATA:
      return {...state, transactionsData: action.payload};
    case types.SET_REFUNDS_DATA:
      return {...state, refundsData: action.payload};
    case types.SET_MY_LEADS:
      return {...state, myLeads: action.payload};
    case types.SET_REFUNDS_LEADS:
      return {...state, refundsLeads: action.payload};
    case types.ADD_MONEY:
      return {...state, walletBalance: action.payload};
    case types.SET_LEADS:
      return {...state, leadsData: action.payload};
    case types.FORGOT_PASSWORD:
      return {...state, forgotpassword: action.payload};
    case types.RESET_PASSWORD:
      return {...state, resetpassword: action.payload};
    case types.SEND_REVIEW_MAIL:
      return {...state, setreviewmail: action.payload};
    case types.GET_REVIEW:
      return {...state, userID: action.payload};
    case types.MAIL_HISTORY:
      return {...state, mailHistory: action.payload};
    case types.SET_COUNTRY:
      return {...state, country: action.payload};
    case types.SET_LEADS:
      return {...state, leadsData: action.payload};
    case types.ADD_MONEY:
      return {...state, walletBalance: action.payload};
    case types.SET_COUNTRY:
      return {...state, country: action.payload};
    case types.WEBSITE_LINK:
      return {...state, websiteLink: action.payload};
    case types.ACCOUNT_ENABLED:
      return {...state, accountEnabled: action.payload};
    case types.DIRECT_LEADS:
      return {...state, directLeads: action.payload};
    case types.EMAIL_SUBSCRIBE:
      return {...state, emailSubscribe: action.payload};
    case types.GET_FREE_CREDITS:
      return {...state, freeCredits: action.payload};
    case types.SUBSCRIPTION_PLANS:
      return {...state, allPlans: action.payload};
    case types.CURRENT_SUBSCRIPTION:
      return {...state, currentPlan: action.payload};
    case types.DOWNGRADE_SUBSCRIPTION:
      return {...state, downgradePlan: action.payload};
    case types.SUBSCRIPTION_ERROR:
      return {...state, subscriptionError: action.payload};
    case types.EMAIL:
      return {...state, getEmail: action.payload};
    case types.GOOGLE_MAPS_KEY:
      return {...state, googleMapsKey: action.payload};
      case types.CODEPUSH:
        return {...state, showCodePush: action.payload};
        case types.SELECTED_LANGUAGE:
          return {...state, getSelectedLanguage: action.payload};
        case types.SELECTED_LANGUAGE_CONTEXT:
          return {...state, getSelectedLanguageContext: action.payload};
    case types.LOG_OUT:
     return {
        ...initialState,
        isAuthorized: false,
      };


    ///--------------------------------------------- For Applicant --------------------------------------------------///

    case types.SET_USER_TYPE:
      return {...state, userType: action.payload};
    case types.SET_MAIN_CATEGORIES:
      return {...state, mainCategories: action.payload};
    case types.OPEN_DRAWER:
      return {...state, openDrawer: action.payload};
    case types.APPLICANT_PROFILE_DETAILS:
      return {...state, applicantProfileDetails: action.payload};
    case types.APPLICANT_LEADS:
      return {...state, applicantLeads: action.payload};
    case types.COMPANY_LIST:
      return {...state, companyList: action.payload};
    case types.CATEGORIES_LIST:
      return {...state, categoriesList: action.payload};
    case types.APPLICANT_EMAIL:
      return {...state, applicantEmail: action.payload};


  ///--------------------------------------------- For Admin --------------------------------------------------///

  case types.DUPLICATE_LEADS:
    return {...state, getDuplicateLeads: action.payload};
  case types.SPAM_LEADS:
    return {...state, spamLeads: action.payload};

    default:
      return state;
  }
};

export default rootReducer;
