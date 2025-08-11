import axios from 'axios';
import {API} from './api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Config from 'react-native-config';
let isShowingAlert = false;

interface Ioptions {
  formData?: boolean;
  lang?: string;
}

const isEmpty = (obj: any) =>
  Object.keys(obj).length === 0 && obj.constructor === Object;

const handleResponse = (response: any, jsonResponse: any) => {
  const jsonRes = isEmpty(jsonResponse) ? {} : jsonResponse;
  const {status} = response;
  const {errors = {}} = Object.assign({}, jsonRes); 
  return {status, data: jsonResponse, errors};
};
const handleError = (response: any, jsonResponse: any) => {
  console.log("ERRR REQUEST",jsonResponse)
  const jsonRes = isEmpty(jsonResponse) ? {} : jsonResponse;
  const {status} = response;
  const {errors = {}} = Object.assign({}, jsonRes);
  return {status,  ...jsonRes};
};

const RequestAPI = {
  getHeaders(accessToken: any) {
    return {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken || ''}`,
      'Accept-Language': 'en',
      'Cache-Control': 'no-cache',
      //   'x-api-key': Config.REACT_APP_API_KEY,
        // "App-Version": getVersion(),
    };
  },

  async makeRequest(
    url: string,
    key: string,
    reqData: any,
    callBack: Function,
  ) {
    axios.defaults.params = {
      key: Config.REACT_APP_API_KEY,
    };
    // console.log("url",url)
    const headers = this.getHeaders(key);
    const init = Object.assign({}, reqData, {headers});
    try {
      await axios({
        url,
        ...init,
        timeout: 30000,
        withCredentials: true,
      })
        .then(response => {
          callBack(handleResponse(response, response.data));
        })
        .catch(error => {
          callBack(handleError(error, error.data));
          // var res = JSON.parse(Utility.decrypt(error.response.data.response_data))
          // console.log('error', res)
          //console.log('error', response)
          // if(error.code == 'ECONNABORTED'){
          //     return Promise.reject(error);
          //  }
          //   if (error.response !== undefined) {
          //     const { status, data } = error.response;
          //     let response = JSON.parse(Utility.decrypt(data.response_data));
          //     if (singleDispatch && status == 422 && response.code === 30068) {
          //       singleDispatch.setForceUpdate(true);
          //       return;
          //     }
          //     if (
          //       status == 401 &&
          //       (response.message === "Wrong number of segments" ||
          //         response.code === 30029 ||
          //         response.code === 30028 ||
          //         response.code === 30027 ||
          //         response.code === 30040 ||
          //         response.code === 30039 ||
          //         response.code === 30069)
          //     ) {
          //       if (singleDispatch && t && !isShowingAlert) {
          //         Utility.resetUser(singleDispatch);
          //         isShowingAlert = true;
          //         if (
          //           !(
          //             response.code === 30027 ||
          //             response.code === 30029 ||
          //             response.code === 30028
          //           )
          //         ) {
          //           Alert.alert(
          //             t("Error"),
          //             t(response.message || ""),
          //             [
          //               {
          //                 text: t("Ok"),
          //                 onPress: () => {
          //                   isShowingAlert = false;
          //                   return null;
          //                 },
          //               },
          //             ],
          //             { cancelable: false }
          //           );
          //         }
          //       }
          //       return;
          //     }

          //     if (
          //       (status == 401 && response.code === 30027) ||
          //       response.code === 30029 ||
          //       response.code === 30028
          //     ) {
          //       this.refreshToken(
          //         url,
          //         key,
          //         reqData,
          //         (options = { lang: "en" }),
          //         callBack,
          //         t
          //       );
          //       return;
          //     }
          //     callBack(handleResponse(error.response, error.response.data));
          //   } else {
          //     //make customize response for network failure connection...
          //     const errorResponse = { status: Utility.NetworkErrorCode };
          //     const errorData = Utility.encrypt(
          //       JSON.stringify({
          //         code: 30024,
          //         message: "Network is not reachable.",
          //         status_code: Utility.NetworkErrorCode,
          //       })
          //     );
          //     callBack(
          //       handleResponse(errorResponse, { response_data: errorData })
          //     );
          //   }
          console.log('RORRE', error);
        });
    } catch (unnoneError) {}
  },
  getParams(
    queryParams = {
      // key: Config.REACT_APP_API_KEY,
    },
  ) {
    return queryParams;
  },
  /**
   * GET REQUEST
   */
  getRequest(
    path: string,
    key: string,
    queryParams: any,
    options: Ioptions,
    callBack: Function,
  ) {
    const getData: any = {
      method: 'GET',
    };

    if (queryParams && Object.keys(queryParams).length) {
      getData.params = this.getParams(queryParams);
    }

    const getToken = async () => {
      let userToken: any = await AsyncStorage.getItem('user_session');
      if (userToken) {
        const userData = JSON.parse(userToken);
        this.makeRequest(path, userData.token, getData, callBack);
      } else {
        this.makeRequest(path, key, getData, callBack);
      }
    };
    getToken();
  },
  /**
   * POST REQUEST
   **/
  postRequest(path: string, key: string, body: any, callBack: Function) {
    let data = new FormData();
    let getBodyLen = 0;
    getBodyLen = Object.keys(body).length;
    if (getBodyLen) {
      for (const property in body) {
        data.append(property, body[property]);
      }
    }

    const postData = {
      method: 'POST',
      data: getBodyLen ? data : body,
    };

    const getToken = async () => {
      let userToken: any = await AsyncStorage.getItem('user_session');
      if (userToken) {
        const userData = JSON.parse(userToken);
        this.makeRequest(path, userData.token, postData, callBack);
      } else {
        this.makeRequest(path, key, postData, callBack);
      }
    };
    getToken();
  },
  //   refreshToken(
  //     path: string,
  //     key: string,
  //     body: any,
  //     options: Ioptions,
  //     callBack: Function,
  //     t?: any
  //   ) {
  //     const postData = {
  //       method: "POST",
  //       data: {},
  //     };

  //     const getToken = async () => {
  //       let userToken: any = await AsyncStorage.getItem("user_session");
  //       if (userToken) {
  //         const userData = JSON.parse(userToken);
  //         this.makeRequest(
  //           Api.REFRESH_TOKEN,
  //           userData.token,
  //           postData,
  //           {},
  //           async (res: any) => {
  //             if (res.status == 200) {
  //               let tokenRefresh =
  //                 (res.body && res.body.data && res.body.data.token) || "";
  //               userData.token = tokenRefresh;
  //               try {
  //                 await AsyncStorage.setItem(
  //                   "user_session",
  //                   JSON.stringify(userData)
  //                 );
  //               } catch (error) {}
  //               this.makeRequest(path, tokenRefresh, body, options, callBack, t);
  //             }
  //           },
  //           t
  //         );
  //       } else {
  //         this.makeRequest(
  //           Api.REFRESH_TOKEN,
  //           "",
  //           postData,
  //           {},
  //           (res: any) => {},
  //           t
  //         );
  //       }
  //     };
  //     getToken();
  //   },
};

export default RequestAPI;
