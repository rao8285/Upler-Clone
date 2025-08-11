import {
  AppState,
  Image,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {useLocation} from './useLocation';
import MapView, {Circle, Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import {COLORS, DIMENSIONS} from '../../../constants';
import getCoordinates from './getCoordinates';


type Props = {
  radius: number;
  pincode: number;
};

const Map = ({pincode, radius}: Props) => {
  const {hasLocation} = useLocation();
  const {coords} = getCoordinates({pincode, radius});
  const mapRef = useRef<MapView>(null);

    useEffect(() => {
      if (mapRef.current) {
        mapRef.current.animateToRegion(coords, 2000);
      }
    }, [coords]);

  return (
    <View
      style={{
        // width: DIMENSIONS.SCREEN_WIDTH,
        height: DIMENSIONS.SCREEN_WIDTH * 0.8,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      {hasLocation && coords != null ? (
        <MapView
          ref={mapRef}
          provider={PROVIDER_GOOGLE}
          style={[styles.map, StyleSheet.absoluteFill]}
          zoomControlEnabled={true}
          // maxZoomLevel={parseInt(values.radius)}
          region={coords}>
          {/* <Marker coordinate={coords} /> */}
          <Circle
            center={coords}
            // radius={5000}
            radius={radius}
            fillColor={'rgba(255, 0, 0, 0.2)'}
            strokeColor={'rgba(255, 0, 0, 0.5)'}
            strokeWidth={2}
          />
        </MapView>
      ) : (
        <View style={{justifyContent: 'center', alignItems: 'center'}}>
          <Image source={require('../../../assets/images/Map.png')} />
          <TouchableOpacity onPress={() => Linking.openSettings()}>
            <Text
              style={{
                color: COLORS.INACTIVE,
                fontSize: 14,
                fontWeight: '600',
                lineHeight: 24,
                letterSpacing: 0.5,
                textAlign: 'center',
              }}>
              Locatietoestemming Vereist
            </Text>
            <Text
              style={{
                color: COLORS.INACTIVE,
                fontSize: 14,
                fontWeight: '400',
                lineHeight: 24,
                letterSpacing: 0.5,
                textAlign: 'center',
                marginBottom: 5,
              }}>
              Geef toestemming voor locatietoegang aan de Vakmangids-app om
              leads in de buurt te vinden.
            </Text>
            <Text
              style={{
                color: COLORS.DARK_BLUE,
                fontSize: 14,
                fontWeight: '600',
                lineHeight: 24,
                letterSpacing: 0.5,
                textAlign: 'center',
              }}>
              Open instellingen
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default Map;

const styles = StyleSheet.create({
  map: {
    // flex: 1,
    width: '100%',
    height: '100%',
  },
});
