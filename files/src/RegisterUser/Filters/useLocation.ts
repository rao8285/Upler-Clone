import {
  check,
  checkMultiple,
  openSettings,
  PERMISSIONS,
  request,
  requestMultiple,
  RESULTS,
} from 'react-native-permissions';
import {PLATFORM_IOS} from '../../../constants/DIMENSIONS';
import {useEffect, useRef, useState} from 'react';
import {AppState} from 'react-native';
import getCurrentRoute from '../../../components/getCurrentRoute';

const methods = {
  android: [
    PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION,
    PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
  ],
  ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
};
export const useLocation = () => {
  const [hasLocation, setHasLocation] = useState(false);
  const appState = useRef(AppState.currentState);

  useEffect(() => {
    locationPermission();
    const currentScreen = getCurrentRoute('Filters');
    const subscription = AppState.addEventListener('change', nextAppState => {
      if (
        appState?.current?.match(/inactive|background/) &&
        nextAppState === 'active' &&
        currentScreen
      ) {
        locationPermission();
      }
      appState.current = nextAppState;
    });
    return () => {
      subscription.remove();
    };
  }, [hasLocation]);

  const locationPermission = async () => {
    const permission = await checkLocationPermission();
    if (permission == 'granted') {
      setHasLocation(true);
    } else {
      const permission = await askLocationPermission();
      if (permission == 'granted') {
        setHasLocation(true);
      } else if (permission == 'denied') openSettings();
    }
  };
  //check
  const checkLocationPermission = async () => {
    const result = PLATFORM_IOS
      ? await check(methods.ios)
      : await checkMultiple(methods.android);
      console.log("PERM",result)
    return Result(result);
  };
  //ask
  const askLocationPermission = async () => {
    const result = PLATFORM_IOS
      ? await request(methods.ios)
      : await requestMultiple(methods.android);
    return Result(result);
  };

  const Result = (permissionResult: Object) => {
    let allGranted = true;
    let allDenied = true;

    Object.entries(
      PLATFORM_IOS ? [permissionResult] : permissionResult,
    ).forEach(([key, value]) => {
      if (value !== RESULTS.GRANTED) {
        allGranted = false;
      }
      if (value === RESULTS.GRANTED) {
        allDenied = false;
      }
    });
    console.log(allDenied,allGranted,RESULTS,"check")
    if (allGranted) {
      return 'granted';
    } else if (allDenied) {
      return 'denied';
    } else {
      return 'requires-action';
    }
  };

  return {hasLocation};
};
