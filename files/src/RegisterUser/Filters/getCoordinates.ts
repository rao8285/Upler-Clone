import React, {useEffect, useState} from 'react';
import axios from 'axios';
import Config from 'react-native-config';
import {API} from '../../../api/api';
import {Dimensions} from 'react-native';
import {useSelector} from 'react-redux';

interface coords {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}
type Props = {
  radius: number;
  pincode: number;
};

export const defaultCoords = {
  latitude: 0,
  longitude: 0,
  latitudeDelta: 0,
  longitudeDelta: 0,
};

const calculateDelta = (radius: number, latitude: number) => {
  const radiusInMeters = radius / 1.25;
  const distancePerPixel = radiusInMeters / Dimensions.get('window').width;
  const latDelta =
    distancePerPixel / (111.32 * Math.cos(latitude * (Math.PI / 180)));
  const lonDelta = distancePerPixel / 110.574;

  return Math.max(latDelta, lonDelta);
};

const getCoordinates = ({pincode, radius}: Props) => {
  const [coords, setCoords] = useState(defaultCoords);
  const filters = useSelector((state: any) => state.filters);

  useEffect(() => {
    // getGoogleMapsKeyAPI()
    // getCoordinates();
  }, [filters]);

  //   const getGoogleMapsKeyAPI = async () => {
  //     try {
  //       axios.defaults.params = {
  //         key: Config.REACT_APP_API_KEY,
  //       };
  //       const res = await axios({
  //         url: 'https://testcrm.vakmangids.be/api/googleMapKey',
  //         // url: API.GET_GOOGLE_MAPS_KEY,
  //         method: 'GET',
  //       });
  //       if (res.data) {
  //         console.log(res.data);
  //         dispatch(
  //           setGoogleMapsKey(PLATFORM_IOS ? res.data?.ios : res.data?.android),
  //         );
  //       }
  //     } catch (error) {
  //       console.log('ERRRR GETTING', error);
  //     }
  //   };

  const getCoordinates = async () => {
    try {
      axios.defaults.params = {
        key: Config.REACT_APP_API_KEY,
      };
      const res = await axios({
        // url: 'https://testcrm.vakmangids.be/api/getLatLongPostcode/' + pincode,
        url: API.GET_COORDINATES + '/' + filters?.user_details?.zip_code,
        method: 'GET',
      });
      if (res.data) {
        const data = res.data?.data;
        console.log(res.data, 'data');
        const newCoords: coords = {
          latitude: parseInt(data.latitude),
          longitude: parseInt(data.longitude),
          latitudeDelta: calculateDelta(radius, data.latitude),
          longitudeDelta: calculateDelta(radius, data.longitude),
        };
        setCoords(newCoords);
      }
    } catch (error) {
      console.log('ERRRR GETTING Coordinates', error, pincode);
    }
  };

  return {coords};
};

export default getCoordinates;
