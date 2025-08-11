import {StyleSheet, Text, View, FlatList} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';

const FilterFAQ = () => {
  const data = [
    {
      id: 1,
      value: 'Geef de postcode op waar u gevestigd bent.',
    },
    {
      id: 2,
      value: 'Vervolgens kan u een straal opgeven (rondom uw postcode) waar u actief bent en dus uit welke regio u opdrachten wilt ontvangen.',
    },
    {
      id: 3,
      value: 'Mocht een deel van uw gebied in het buitenland vallen, dan kan dit geen kwaad.',
    },
    {
      id: 4,
      value: 'Kies ook de categorie waarvoor u opdrachten wilt ontvangen. U kan meerdere categorieën selecteren. Hier staat geen limiet op.',
    },
    {
      id: 5,
      value: 'U krijgt nu enkel opdrachten te zien voor de categorie(ën) en regio die u geselecteerd heeft.',
    },
    {
      id: 6,
      value: 'Telkens er een nieuwe opdracht binnenkomt die matcht met uw filter, krijgt u een bericht om u op de hoogte te brengen.',
    },
    {
      id: 7,
      value: 'Vergeet niet op update te klikken.',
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

export default FilterFAQ;

const styles = StyleSheet.create({});
