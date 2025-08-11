import React, {Dispatch, SetStateAction, useEffect, useState} from 'react';
import axios from 'axios';
import Config from 'react-native-config';
import {API} from '../../../api/api';
import {useDispatch, useSelector} from 'react-redux';
import {setFilters} from '../../../redux/actions';
import Toast from 'react-native-toast-message';
import RequestAPI from '../../../api/RequestAPI';

type Props = {
  setRefresh: Dispatch<SetStateAction<boolean>>;
  setPostcode: Dispatch<SetStateAction<string>>;
  setRadius: Dispatch<SetStateAction<number>>;
  setPostcodeError: Dispatch<SetStateAction<string>>;
};

const filterAPIs = ({
  setRefresh,
  setPostcode,
  setPostcodeError,
  setRadius,
}: Props) => {
  const userID = useSelector((state: any) => state.userID);
  const country = useSelector((state: any) => state.country);
  const dispatch = useDispatch();

  const getFilters = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        url: API.FILTERS + `?user_id=${userID}`,
        method: 'GET',
      });
      if (res) {
        console.log(res.data?.user_details, 'RED');
        dispatch(setFilters(res.data));
        setPostcode(res.data?.user_details?.zip_code);
        setRadius(parseInt(res.data?.user_details?.radius));
        setRefresh(false);
      }
    } catch (error) {
      console.log('ERRRR GETTING', error);
      setRefresh(false);
    }
  };

  const setAllFilters = async (
    postcode: number,
    radius: number,
    selected?: number[],
  ) => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
        // key:'63S5k2adGPj1x9FQX9bQgLPMWgJWxJTJ'
      };
      const res = await axios({
        url:
          API.FILTERS +
          (selected && selected.length
            ? `?user_id=${userID}&zip_code=${postcode}&radius=${radius}&sub_category[]=${selected}`
            : `?user_id=${userID}&zip_code=${postcode}&radius=${radius}`),
        method: 'POST',
        data: {},
      });
      if (res) {
        Toast.show({text1: 'Filters bijgewerkt', type: 'iPhone'});
        getFilters();
      }
    } catch (error) {
      console.log('ERRRR', error);
    }
  };
  const setLocalAuthority = async (postcode: string) => {
    try {
      RequestAPI.getRequest(
        country == '1_bl' || country == null
          ? `${API.SELECT_BELGIUM_POSTCODE}?zipcode=${postcode}`
          : `${API.SELECT_NETHERLAND_POSTCODE}?nl_zipcode=${postcode}`,
        '',
        {},
        {},
        (res: any) => {
          if (!res.error) {
            if (res.data.message == 'Invalid Postcode') {
              setPostcodeError('Ongeldige postcode');
              // setLocal('');
              setPostcode('');
            } else {
              console.log('RESS', res.data);
              setPostcodeError('');
              setPostcode(postcode);
              // setLocal(res.data[0]);
            }
          } else {
            console.log('DATA', res.error);
            setPostcodeError('');
            // setLocal('');
            setPostcode('');
          }
        },
      );
    } catch (err) {
      console.log('ERR CITY', err);
    }
  };
  return {getFilters, setAllFilters, setLocalAuthority};
};

export default filterAPIs;
