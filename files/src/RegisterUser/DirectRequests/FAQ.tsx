import {StyleSheet, Text, View, FlatList} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';

const DirectRequestsFAQ = () => {
  const data = [
    {
      id: 1,
      value: 'Klanten hebben de mogelijkheid om een aanvraag te plaatsen bij max. 3 bedrijven, maar kunnen ook specifiek uw bedrijf uitkiezen om een aanvraag bij te doen.',
    },
    {
      id: 2,
      value: 'Als u hier een aanvraag ziet staan, wil dit zeggen dat deze klant om u gevraagd heeft. Deze aanvraag is dus m.a.w. exclusief beschikbaar voor u en niemand anders kan hierop reageren.',
    },
    {
      id: 3,
      value: 'U bent echter niet verplicht om hierop in te gaan als u van mening dat deze aanvraag niets voor u is.',
    },
  ];
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <Header headerName="Hoe werkt het?" showRightButton={false} />
      <FlatList
        data={data}
        keyExtractor={(item: any) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={(item: any) => {
          return (
            <View
              style={{
                width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                margin: 10,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                alignSelf: 'center',
                marginTop: item.item.id == 1 ? 20: 10
              }}>
              <View
                style={{
                  backgroundColor: COLORS.BLACK,
                  height: 5,
                  width: 5,
                  borderRadius: 50,
                  marginTop: 10
                }}></View>
              <Text
                style={{
                  fontFamily: FONTS.ROBOTO_MEDIUM,
                  fontWeight: '400',
                  fontSize: 14,
                  lineHeight: 24,
                  letterSpacing: 0.5,
                  color: COLORS.BLACK,
                  textAlign: 'left',
                  marginRight: 10,
                  width: '90%',
                }}>
                {item.item.value}
              </Text>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
};

export default DirectRequestsFAQ;

const styles = StyleSheet.create({});
